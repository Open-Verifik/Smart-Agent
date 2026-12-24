import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { SessionService } from 'app/core/services/session.service';
import { WalletEncryptionService } from 'app/core/services/wallet-encryption.service';
import { ChainInfo, DEFAULT_CHAIN_ID, getChain } from 'app/shared/blockchain/chains';
import { ethers } from 'ethers';
import { BehaviorSubject, firstValueFrom } from 'rxjs';

import { environment } from 'environments/environment';

interface WalletBalancesResponse {
    walletAddress: string;
    nativeBalance: string;
    tokenAddress: string;
    tokenBalance: string;
}

/**
 * Service for managing wallet operations including MetaMask and encrypted agent wallets.
 * Handles blockchain transactions, token transfers, and balance queries on Avalanche C-Chain.
 */
@Injectable({
    providedIn: 'root',
})
export class AgentWalletService {
    private provider: ethers.JsonRpcProvider;

    private balanceSubject = new BehaviorSubject<string>('0.00');
    /** Observable stream of the current AVAX balance */
    public balance$ = this.balanceSubject.asObservable();

    private tokenBalanceSubject = new BehaviorSubject<string>('0.00');
    /** Observable stream of the current VKA token balance */
    public tokenBalance$ = this.tokenBalanceSubject.asObservable();

    private readonly RPC_URL = environment.rpcUrl || 'https://api.avax.network/ext/bc/C/rpc';
    /** Smart Agent backend (proxies balance reads via server RPC) */
    private readonly smartAgentBaseUrl = environment.smartAgentUrl || '';

    /**
     * Active chain the wallet should use for the next signing operation.
     * Defaults to Avalanche; can be overridden per-call via `setActiveChain`
     * (e.g. when a 402 response asks the user to pay on Base or X Layer).
     */
    private activeChainId: number = DEFAULT_CHAIN_ID;

    /** The VKA token contract address on Avalanche */
    public readonly VKA_CONTRACT_ADDRESS = environment.vkaContractAddress;

    private _sessionService = inject(SessionService);
    private _http = inject(HttpClient);

    /** Dedup parallel getBalance + getTokenBalance within the same refresh */
    private inflightBackendBalances = new Map<string, Promise<WalletBalancesResponse>>();

    constructor(private _encryptionService: WalletEncryptionService) {
        this.provider = new ethers.JsonRpcProvider(this.RPC_URL);
        this.provider.pollingInterval = 3600000; // Idle: 1 hour

        // Listen for MetaMask account changes and sync local state
        if ((window as any).ethereum) {
            (window as any).ethereum.on('accountsChanged', (accounts: string[]) => {
                if (localStorage.getItem('x402_wallet_type') === 'metamask') {
                    if (accounts.length > 0) {
                        localStorage.setItem('x402_agent_address', accounts[0]);
                    }
                    this._sessionService.safeReload();
                }
            });
        }
    }

    // ─────────────────────────────────────────────────────────────────────────────
    // Polling Control
    // ─────────────────────────────────────────────────────────────────────────────

    /**
     * Starts active polling (1.5s interval) for faster transaction confirmations.
     * Use when waiting for a transaction to be mined.
     */
    startActivePolling(): void {
        this.provider.pollingInterval = 1500;
    }

    /**
     * Pauses polling (1 hour interval) to reduce RPC calls when idle.
     * Call this after transaction confirmation or when not actively waiting.
     */
    pausePolling(): void {
        this.provider.pollingInterval = 3600000;
    }

    // ─────────────────────────────────────────────────────────────────────────────
    // Wallet State
    // ─────────────────────────────────────────────────────────────────────────────

    /**
     * Gets the current wallet address from local storage.
     * @returns The wallet address or empty string if not connected
     */
    getAddress(): string {
        return localStorage.getItem('x402_agent_address') || '';
    }

    /**
     * Aligns stored address with the extension's selected account (no account picker prompt).
     */
    private async syncExtensionWalletAddressSilently(): Promise<void> {
        if (!this.isMetaMaskAccount()) return;
        const eth = (window as any).ethereum;
        if (!eth) return;
        try {
            const accounts: string[] = await eth.request({ method: 'eth_accounts' });
            const next = accounts?.[0];
            if (next && typeof next === 'string') {
                localStorage.setItem('x402_agent_address', next);
            }
        } catch {
            // ignore
        }
    }

    private async getAddressForBalanceRead(): Promise<string> {
        await this.syncExtensionWalletAddressSilently();
        return this.getAddress();
    }

    private async loadBalancesFromBackend(
        walletAddress: string,
        tokenAddress: string
    ): Promise<WalletBalancesResponse> {
        const wallet = ethers.getAddress(walletAddress);
        const token = ethers.getAddress(tokenAddress);
        const key = `${wallet.toLowerCase()}:${token.toLowerCase()}`;
        let inflight = this.inflightBackendBalances.get(key);
        if (!inflight) {
            const url = `${this.smartAgentBaseUrl}/api/agent/wallet-balances`;
            inflight = firstValueFrom(
                this._http.get<WalletBalancesResponse>(url, {
                    params: {
                        walletAddress: wallet,
                        tokenAddress: token,
                    },
                })
            ).finally(() => {
                this.inflightBackendBalances.delete(key);
            });
            this.inflightBackendBalances.set(key, inflight);
        }
        return inflight;
    }

    /**
     * Fetches the native AVAX balance for the connected wallet.
     * @returns The balance formatted in AVAX (e.g., "1.5")
     */
    async getBalance(): Promise<string> {
        try {
            const address = await this.getAddressForBalanceRead();
            if (!address) return '0.00';
            const data = await this.loadBalancesFromBackend(address, this.VKA_CONTRACT_ADDRESS);
            return data.nativeBalance ?? '0.00';
        } catch (err) {
            console.warn('[AgentWallet] getBalance proxy failed', err);
            return '0.00';
        }
    }

    /**
     * Fetches the ERC-20 token balance for the connected wallet.
     * @param tokenAddress - The token contract address (defaults to VKA)
     * @returns The token balance formatted with proper decimals
     */
    async getTokenBalance(tokenAddress: string = this.VKA_CONTRACT_ADDRESS): Promise<string> {
        try {
            const address = await this.getAddressForBalanceRead();
            if (!address) return '0.00';
            const normalized = ethers.getAddress(tokenAddress);
            const data = await this.loadBalancesFromBackend(address, normalized);
            return data.tokenBalance ?? '0.00';
        } catch (err) {
            console.warn('[AgentWallet] getTokenBalance proxy failed', tokenAddress, err);
            return '0.00';
        }
    }

    /**
     * Refreshes both AVAX and VKA token balances and updates the observable streams.
     * Call this after transactions to update the UI.
     */
    async refreshBalance(): Promise<void> {
        try {
            this.balanceSubject.next(await this.getBalance());
            this.tokenBalanceSubject.next(await this.getTokenBalance());
        } catch {
            // Silent fail
        }
    }

    /**
     * Resets the wallet by clearing all encryption data and local storage.
     * Triggers a page reload to reset the application state.
     */
    resetWallet(): void {
        this._encryptionService.clearEncryptionData();
        localStorage.removeItem('x402_agent_address');
        localStorage.removeItem('x402_wallet_type');
        this._sessionService.safeReload();
    }

    // ─────────────────────────────────────────────────────────────────────────────
    // Signer Management
    // ─────────────────────────────────────────────────────────────────────────────

    /**
     * Gets the appropriate signer based on wallet type.
     * Supports encrypted agent wallets (passkey/PIN) and MetaMask.
     * @returns An ethers Signer instance for signing transactions
     * @throws Error if no valid wallet is connected or unlock fails
     */
    private async getSigner(): Promise<ethers.Signer> {
        const walletType = localStorage.getItem('x402_wallet_type');
        let encryptionMethod = this._encryptionService.getEncryptionMethod();

        // Auto-detect encryption method from stored credentials
        if (!encryptionMethod && this._encryptionService.isWalletEncrypted()) {
            encryptionMethod = localStorage.getItem('x402_credential_id')
                ? 'passkey'
                : localStorage.getItem('x402_encryption_salt')
                  ? 'pin'
                  : null;
        }

        // Encrypted Agent Wallet (passkey or PIN)
        if (encryptionMethod) {
            let privateKey: string | null = null;

            if (encryptionMethod === 'passkey') {
                privateKey = await this._encryptionService.decryptWithPasskeys();
            } else if (encryptionMethod === 'pin') {
                const remainingMs = this._encryptionService.getPinLockRemainingMs();
                if (remainingMs > 0) {
                    throw new Error(
                        `Too many PIN attempts. Try again in ${Math.ceil(remainingMs / 1000)} seconds.`,
                    );
                }
                const pin = prompt('Please enter your 6-digit PIN to sign the transaction:');
                if (pin) privateKey = await this._encryptionService.decryptWithPIN(pin);
            }

            if (privateKey) return new ethers.Wallet(privateKey, this.provider);
            throw new Error('Failed to unlock wallet');
        }

        // MetaMask external wallet
        if (walletType === 'metamask' && (window as any).ethereum) {
            await this.switchToChain();
            const provider = new ethers.BrowserProvider((window as any).ethereum);
            await provider.send('eth_requestAccounts', []);
            return await provider.getSigner(); // await needed as it returns Promise<JsonRpcSigner>
        }

        throw new Error(
            'No valid wallet connected. Please sign in with your Agent Wallet or MetaMask.'
        );
    }

    /**
     * Checks if the current wallet type is MetaMask.
     * @returns True if using MetaMask, false otherwise
     */
    private isMetaMaskAccount(): boolean {
        const type = localStorage.getItem('x402_wallet_type');
        return !!type && type.trim().toLowerCase() === 'metamask';
    }

    // ─────────────────────────────────────────────────────────────────────────────
    // Network Management
    // ─────────────────────────────────────────────────────────────────────────────

    /**
     * Sets the chain that subsequent signing operations should target.
     * Use when a 402 response asks the user to pay on a non-default chain.
     * @param chainId Decimal chain id present in the chain registry.
     * @throws Error when the chain id is not in the registry.
     */
    setActiveChain(chainId: number): void {
        if (!getChain(chainId)) {
            throw new Error(`Unsupported chain id: ${chainId}`);
        }
        this.activeChainId = chainId;
    }

    /** Returns the currently selected EVM chain. */
    getActiveChain(): ChainInfo {
        return getChain(this.activeChainId) || (getChain(DEFAULT_CHAIN_ID) as ChainInfo);
    }

    /**
     * USDC contract address for the active chain, or null when USDC is not
     * configured on that chain. USDC is the same asset Sponge Gateway settles
     * with under `payment_scheme: "exact"`, so this is the recommended way to
     * pay across chains.
     */
    getActiveChainUsdc(): { address: string; decimals: number } | null {
        const chain = this.getActiveChain();
        if (!chain.usdcAddress) return null;
        return { address: chain.usdcAddress, decimals: chain.usdcDecimals };
    }

    /**
     * Convenience wrapper around `payForServiceWithToken` that targets the
     * active chain's USDC contract. The amount is the USD list price (1:1
     * with USDC) — the underlying ERC-20 transfer reads decimals from the
     * contract, so this works for any 6-decimal USDC implementation.
     *
     * @param recipientAddress Address that should receive the USDC.
     * @param amountUsd USD amount to pay (e.g. "0.20").
     * @returns Tx response and signer address.
     * @throws Error when USDC is not configured for the active chain.
     */
    async payForServiceWithUsdc(
        recipientAddress: string,
        amountUsd: string,
    ): Promise<{ tx: ethers.TransactionResponse; signerAddress: string }> {
        const usdc = this.getActiveChainUsdc();
        if (!usdc) {
            const chain = this.getActiveChain();
            throw new Error(`USDC is not configured on ${chain.name}.`);
        }
        return this.payForServiceWithToken(recipientAddress, usdc.address, amountUsd);
    }

    /**
     * Switches MetaMask to the given EVM chain. If MetaMask doesn't know the
     * chain yet (`error.code === 4902`), it is added using registry metadata.
     * @param chainId Decimal chain id (defaults to the active chain).
     * @throws Error when the user rejects, or the chain is not registered.
     */
    private async switchToChain(chainId: number = this.activeChainId): Promise<void> {
        const ethereum = (window as any).ethereum;
        if (!ethereum) return;

        const chain = getChain(chainId);
        if (!chain) throw new Error(`Unsupported chain id: ${chainId}`);

        try {
            const currentChainId = await ethereum.request({ method: 'eth_chainId' });
            if (typeof currentChainId === 'string' && currentChainId.toLowerCase() === chain.hex.toLowerCase()) {
                return;
            }

            await ethereum.request({
                method: 'wallet_switchEthereumChain',
                params: [{ chainId: chain.hex }],
            });
        } catch (error: any) {
            if (error.code === 4902) {
                await ethereum.request({
                    method: 'wallet_addEthereumChain',
                    params: [
                        {
                            chainId: chain.hex,
                            chainName: chain.name,
                            nativeCurrency: {
                                name: chain.nativeName,
                                symbol: chain.nativeSymbol,
                                decimals: chain.nativeDecimals,
                            },
                            rpcUrls: chain.rpcUrls,
                            blockExplorerUrls: [chain.blockExplorerUrl],
                        },
                    ],
                });
            } else if (error.code === 4001) {
                throw new Error('User rejected the network switch request');
            } else {
                throw error;
            }
        }
    }

    /**
     * Backwards-compatible alias used by older call-sites.
     * Prefer `switchToChain(chainId)`.
     */
    private switchToAvalancheMainnet(): Promise<void> {
        return this.switchToChain(43114);
    }

    // ─────────────────────────────────────────────────────────────────────────────
    // Token Registration
    // ─────────────────────────────────────────────────────────────────────────────

    /**
     * Manually triggers VKA token registration in MetaMask.
     * @param tokenAddress - Optional custom token address (defaults to VKA)
     */
    async registerVkaToken(tokenAddress?: string): Promise<void> {
        await this.ensureVkaTokenMetadata(tokenAddress);
    }

    /**
     * Ensures the VKA token is registered in MetaMask for proper display.
     * Fetches token metadata from the contract and prompts MetaMask to add it.
     * Registration is cached to avoid repeated prompts.
     * @param tokenAddress - The token contract address (defaults to VKA)
     */
    async ensureVkaTokenMetadata(tokenAddress: string = this.VKA_CONTRACT_ADDRESS): Promise<void> {
        if (!this.isMetaMaskAccount()) return;

        const address = tokenAddress || this.VKA_CONTRACT_ADDRESS;
        const flagKey = `vka_reg_${address.toLowerCase()}`;

        // Already registered
        if (localStorage.getItem(flagKey) === 'true') return;

        try {
            // Fetch token metadata from contract
            let symbol = environment.tokenTicker || 'VKA';
            let decimals = 18;

            try {
                const abi = [
                    'function symbol() view returns (string)',
                    'function decimals() view returns (uint8)',
                ];
                const contract = new ethers.Contract(address, abi, this.provider);
                [symbol, decimals] = await Promise.all([
                    contract['symbol'](),
                    contract['decimals'](),
                ]);
            } catch {
                // Use defaults if contract call fails
            }

            // Prompt MetaMask to add the token
            const wasAdded = await (window as any).ethereum.request({
                method: 'wallet_watchAsset',
                params: {
                    type: 'ERC20',
                    options: {
                        address,
                        symbol,
                        decimals,
                        image: 'https://ai.verifik.co/images/logo/logo.svg',
                    },
                },
            });

            if (wasAdded) localStorage.setItem(flagKey, 'true');
        } catch {
            // Silent fail - user may have declined
        }
    }

    // ─────────────────────────────────────────────────────────────────────────────
    // Transactions
    // ─────────────────────────────────────────────────────────────────────────────

    /**
     * Sends a simple ETH/AVAX transaction.
     * @param to - Recipient address
     * @param amountEther - Amount in AVAX (e.g., "0.1")
     * @param data - Optional calldata (defaults to "0x")
     * @returns The transaction response
     */
    async sendTransaction(
        to: string,
        amountEther: string,
        data: string = '0x'
    ): Promise<ethers.TransactionResponse> {
        const signer = await this.getSigner();
        return signer.sendTransaction({ to, value: ethers.parseEther(amountEther), data });
    }

    /**
     * Pays for a service using native AVAX via the x402 payment contract.
     * @param contractAddress - The payment contract address
     * @param serviceId - Identifier for the service being paid for
     * @param requestId - Unique request identifier for tracking
     * @param amountEther - Payment amount in AVAX
     * @returns Transaction response and signer address
     */
    async payForService(
        contractAddress: string,
        serviceId: string,
        requestId: string,
        amountEther: string
    ): Promise<{ tx: ethers.TransactionResponse; signerAddress: string }> {
        const signer = await this.getSigner();
        const signerAddress = await signer.getAddress();

        // Fallback to default contract if target is not a contract
        const code = await this.provider.getCode(contractAddress);
        if (code === '0x') contractAddress = environment.x402PaymentContract;

        const abi = ['function payForService(string serviceId, string requestId) public payable'];
        const contract = new ethers.Contract(contractAddress, abi, signer);
        const args = [serviceId, requestId];
        const overrides = { value: ethers.parseEther(amountEther) };

        const tx = this.isMetaMaskAccount()
            ? await this._executeMetaMaskTransaction(contract, 'payForService', args, overrides)
            : await this._executeInternalTransaction(
                  contract,
                  'payForService',
                  args,
                  overrides,
                  signerAddress
              );

        return { tx, signerAddress };
    }

    /**
     * Pays for a service using VKA tokens (ERC-20 transfer).
     * Ensures token is registered in MetaMask before transaction for proper display.
     * @param recipientAddress - Address to receive the tokens
     * @param tokenAddress - The token contract address
     * @param amountUnits - Amount in token units (e.g., "0.2" for 0.2 VKA)
     * @returns Transaction response and signer address
     */
    async payForServiceWithToken(
        recipientAddress: string,
        tokenAddress: string,
        amountUnits: string
    ): Promise<{ tx: ethers.TransactionResponse; signerAddress: string }> {
        const signer = await this.getSigner();
        const signerAddress = await signer.getAddress();

        const abi = [
            'function transfer(address to, uint256 amount) public returns (bool)',
            'function decimals() view returns (uint8)',
        ];
        const contract = new ethers.Contract(tokenAddress, abi, this.provider);

        const decimals = await contract.decimals();
        const amount = ethers.parseUnits(amountUnits, decimals);
        const data = contract.interface.encodeFunctionData('transfer', [recipientAddress, amount]);

        let tx: ethers.TransactionResponse;

        if (this.isMetaMaskAccount()) {
            // Register token first so MetaMask shows "VKA" instead of "Unknown"
            await this.ensureVkaTokenMetadata(tokenAddress);
            tx = await this._executeMetaMaskRaw(tokenAddress, data, 0n);
        } else {
            const signerContract = new ethers.Contract(tokenAddress, abi, signer);
            tx = await this._executeInternalTransaction(
                signerContract,
                'transfer',
                [recipientAddress, amount],
                {},
                signerAddress
            );
        }

        return { tx, signerAddress };
    }

    /**
     * Submits feedback for an AI agent to the reputation registry contract.
     * @param agentTokenId - The agent's NFT token ID
     * @param rating - Rating from 1-5
     * @param tags - Optional array of feedback tags
     * @param comment - Optional feedback comment
     * @param paymentTxHash - Optional payment transaction hash as proof
     * @returns The transaction response
     * @throws Error if rating is not between 1-5
     */
    async submitFeedback(
        agentTokenId: number,
        rating: number,
        tags: string[] = [],
        comment: string = '',
        paymentTxHash: string | null = null
    ): Promise<ethers.TransactionResponse> {
        const signer = await this.getSigner();
        if (rating < 1 || rating > 5) throw new Error('Rating must be between 1 and 5');

        const abi = [
            'function submitFeedback(uint256 agentTokenId, uint8 rating, string[] memory tags, string memory comment, bytes32 paymentProof) external returns (uint256)',
        ];
        const contract = new ethers.Contract(environment.reputationRegistryContract, abi, signer);
        const paymentProof =
            paymentTxHash && ethers.isHexString(paymentTxHash) ? paymentTxHash : ethers.ZeroHash;
        const args = [agentTokenId, rating, tags, comment, paymentProof];

        return this.isMetaMaskAccount()
            ? await this._executeMetaMaskTransaction(contract, 'submitFeedback', args)
            : await this._executeInternalTransaction(
                  contract,
                  'submitFeedback',
                  args,
                  {},
                  await signer.getAddress()
              );
    }

    // ─────────────────────────────────────────────────────────────────────────────
    // MetaMask Transaction Execution
    // ─────────────────────────────────────────────────────────────────────────────

    /**
     * Executes a raw transaction via MetaMask using direct RPC calls.
     * Bypasses ethers.js transaction management to ensure the 'from' address
     * exactly matches MetaMask's active account (fixes "invalid sender" errors).
     * @param to - Target contract or recipient address
     * @param data - Encoded transaction data
     * @param value - Native currency value to send (0 for token transfers)
     * @returns The transaction response
     */
    private async _executeMetaMaskRaw(
        to: string,
        data: string,
        value: bigint = 0n
    ): Promise<ethers.TransactionResponse> {
        const ethereum = (window as any).ethereum;
        if (!ethereum) throw new Error('MetaMask not found');

        const targetChain = this.getActiveChain();

        try {
            // Ensure correct network before transaction
            await this.switchToChain(targetChain.chainId);
            await this._delay(100);

            const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
            const activeAccount = accounts[0];
            if (!activeAccount) throw new Error('No active account in MetaMask');

            const chainId = await ethereum.request({ method: 'eth_chainId' });
            if (
                typeof chainId !== 'string' ||
                chainId.toLowerCase() !== targetChain.hex.toLowerCase()
            ) {
                await this.switchToChain(targetChain.chainId);
                await this._delay(200);
            }

            // Sync local state if account changed externally
            const storedAddress = this.getAddress();
            if (activeAccount.toLowerCase() !== storedAddress.toLowerCase()) {
                localStorage.setItem('x402_agent_address', activeAccount);
            }

            // Build minimal transaction params
            const txParams: any = { from: activeAccount, to, data };
            if (value > 0n) txParams.value = ethers.toBeHex(value);

            // Send via raw RPC
            const txHash = await ethereum.request({
                method: 'eth_sendTransaction',
                params: [txParams],
            });

            // Wait briefly for transaction to propagate
            await this._delay(500);
            const txResponse = await this.provider.getTransaction(txHash);

            return (
                txResponse ||
                ({
                    hash: txHash,
                    wait: async () => this.provider.waitForTransaction(txHash),
                } as any)
            );
        } catch (error: any) {
            // Provide user-friendly error messages
            if (error.code === 4001) throw new Error('Transaction was rejected by user');
            if (error.message?.includes('invalid sender')) {
                throw new Error(
                    `Invalid sender: please ensure MetaMask is connected to ${targetChain.name}. Try reconnecting your wallet.`,
                );
            }
            if (error.message?.includes('insufficient funds')) {
                throw new Error(
                    `Insufficient funds on ${targetChain.name}: make sure you have enough ${targetChain.nativeSymbol} for gas (and tokens if paying with an ERC-20).`,
                );
            }
            throw error;
        }
    }

    /**
     * Executes a contract method via MetaMask by encoding the call and using raw RPC.
     * @param contract - The ethers Contract instance
     * @param methodName - Name of the contract method to call
     * @param args - Arguments for the method
     * @param overrides - Optional transaction overrides (value, gas, etc.)
     * @returns The transaction response
     */
    private async _executeMetaMaskTransaction(
        contract: ethers.Contract,
        methodName: string,
        args: any[],
        overrides: any = {}
    ): Promise<ethers.TransactionResponse> {
        const data = contract.interface.encodeFunctionData(methodName, args);
        const value = overrides.value || 0n;
        return this._executeMetaMaskRaw(contract.target as string, data, value);
    }

    // ─────────────────────────────────────────────────────────────────────────────
    // Internal Wallet Transaction Execution
    // ─────────────────────────────────────────────────────────────────────────────

    /**
     * Executes a contract method using the internal encrypted wallet.
     * Includes gas optimization and priority fee configuration.
     * @param contract - The ethers Contract instance
     * @param methodName - Name of the contract method to call
     * @param args - Arguments for the method
     * @param overrides - Optional transaction overrides
     * @param signerAddress - The signer's address for gas estimation
     * @returns The transaction response
     */
    private async _executeInternalTransaction(
        contract: ethers.Contract,
        methodName: string,
        args: any[],
        overrides: any = {},
        signerAddress: string
    ): Promise<ethers.TransactionResponse> {
        const txOptions = await this._prepareGasOptimizedTransaction(
            contract,
            methodName,
            args,
            overrides,
            signerAddress
        );
        return await contract[methodName](...args, txOptions);
    }

    /**
     * Prepares transaction options with optimized gas settings.
     * @param contract - The contract instance
     * @param methodName - Method to call
     * @param args - Method arguments
     * @param baseOptions - Base transaction options
     * @param signerAddress - Signer address for estimation
     * @returns Complete transaction options with gas settings
     */
    private async _prepareGasOptimizedTransaction(
        contract: ethers.Contract,
        methodName: string,
        args: any[],
        baseOptions: any,
        signerAddress: string
    ): Promise<any> {
        const gasLimit = await this._estimateGasWithBuffer(
            contract,
            methodName,
            args,
            baseOptions,
            signerAddress
        );
        return this._prepareInternalWalletOptions({ ...baseOptions, gasLimit }, signerAddress);
    }

    /**
     * Estimates gas for a transaction with a 20% buffer for safety.
     * @param contract - The contract instance
     * @param methodName - Method to estimate
     * @param args - Method arguments
     * @param baseOptions - Base options for estimation
     * @param signerAddress - Address to estimate from
     * @returns Gas limit with 20% buffer, or default 300k on failure
     */
    private async _estimateGasWithBuffer(
        contract: ethers.Contract,
        methodName: string,
        args: any[],
        baseOptions: any,
        signerAddress: string
    ): Promise<bigint> {
        try {
            // v6: dynamic method access for estimateGas
            const method = contract[methodName];
            const estimated = await method.estimateGas(...args, {
                ...baseOptions,
                from: signerAddress,
            });
            return (estimated * 120n) / 100n;
        } catch {
            return 300000n;
        }
    }

    /**
     * Adds EIP-1559 priority fees to transaction options for faster inclusion.
     * @param txOptions - Transaction options to enhance
     * @param signerAddress - The signer's address
     * @returns Enhanced transaction options with fee configuration
     */
    private async _prepareInternalWalletOptions(
        txOptions: any,
        signerAddress: string
    ): Promise<any> {
        txOptions.from = signerAddress;
        const feeData = await this.provider.getFeeData();
        const tip = ethers.parseUnits(environment.priorityFeeTipGwei || '5', 'gwei');

        if (feeData.maxFeePerGas && feeData.maxPriorityFeePerGas) {
            txOptions.maxPriorityFeePerGas = feeData.maxPriorityFeePerGas + tip;
            txOptions.maxFeePerGas = (feeData.maxFeePerGas * 125n) / 100n + tip;
        } else if (feeData.gasPrice) {
            txOptions.gasPrice = (feeData.gasPrice * 135n) / 100n;
        }

        return txOptions;
    }

    // ─────────────────────────────────────────────────────────────────────────────
    // Query Methods
    // ─────────────────────────────────────────────────────────────────────────────

    /**
     * Fetches payment history from the x402 payment contract.
     * Queries PaymentReceived events for the current wallet.
     * @param contractAddress - The payment contract to query (defaults to x402)
     * @returns Array of payment records sorted newest first
     */
    async getPaymentHistory(
        contractAddress: string = environment.x402PaymentContract
    ): Promise<any[]> {
        const walletAddress = this.getAddress();
        if (!walletAddress) return [];

        const abi = [
            'event PaymentReceived(address indexed payer, string serviceId, string requestId, uint256 amount)',
        ];
        const contract = new ethers.Contract(contractAddress, abi, this.provider);
        const filter = contract.filters.PaymentReceived(walletAddress);

        // Look back ~46 days (2M blocks at 2s/block)
        const currentBlock = await this.provider.getBlockNumber();
        const fromBlock = Math.max(0, currentBlock - 2000000);
        const logs = await contract.queryFilter(filter, fromBlock);

        return Promise.all(
            logs
                .slice()
                .reverse()
                .map(async (log) => {
                    if ('args' in log) {
                        // Check if it's an EventLog
                        // EventLog has typed args
                        const block = await log.getBlock();
                        return {
                            transactionHash: log.transactionHash,
                            blockNumber: log.blockNumber,
                            timestamp: (block?.timestamp || 0) * 1000,
                            serviceId: log.args[1], // serviceId
                            requestId: log.args[2], // requestId
                            amount: ethers.formatEther(log.args[3]), // amount
                        };
                    }
                    // Fallback for Log, though queryFilter on typed contract usually returns EventLog
                    return null;
                })
        ).then((results) => results.filter((r) => r !== null));
    }

    /**
     * Fetches detailed information about a specific transaction.
     * @param txHash - The transaction hash to query
     * @returns Transaction details or null if not found
     */
    async getTransactionDetails(txHash: string): Promise<any | null> {
        try {
            const tx = await this.provider.getTransaction(txHash);
            if (!tx) return null;

            const [receipt, block] = await Promise.all([
                this.provider.getTransactionReceipt(txHash),
                this.provider.getBlock(tx.blockNumber!),
            ]);

            if (!receipt || !block) return null;

            return {
                hash: tx.hash,
                from: tx.from,
                to: tx.to,
                value: ethers.formatEther(tx.value),
                gasUsed: receipt.gasUsed.toString(),
                status: receipt.status === 1 ? 'Success' : 'Failed',
                timestamp: block.timestamp * 1000,
                blockNumber: tx.blockNumber,
            };
        } catch {
            return null;
        }
    }

    // ─────────────────────────────────────────────────────────────────────────────
    // Utilities
    // ─────────────────────────────────────────────────────────────────────────────

    /**
     * Simple promise-based delay utility.
     * @param ms - Milliseconds to wait
     */
    private _delay(ms: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}
