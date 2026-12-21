import { environment } from 'environments/environment';

export interface ConnectHandoffMintResult {
    code: string;
    expiresIn: number;
}

const handoffBase = (): string => {
    const base = `${environment.smartAgentUrl || environment.thisUrl || ''}`.replace(/\/+$/, '');
    return `${base}/api/agent/connect-handoff`;
};

export async function mintConnectHandoff(params: {
    token: string;
    audience: 'docs' | 'mcp';
    origin: string;
    state: string;
}): Promise<ConnectHandoffMintResult> {
    const response = await fetch(handoffBase(), {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${params.token}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
        body: JSON.stringify({
            audience: params.audience,
            origin: params.origin,
            state: params.state,
        }),
    });
    if (!response.ok) {
        throw new Error(`handoff_mint_failed_${response.status}`);
    }
    const body = (await response.json()) as { data?: { code?: string; expiresIn?: number } };
    const code = body?.data?.code;
    if (!code || typeof code !== 'string') {
        throw new Error('handoff_mint_missing_code');
    }
    return { code, expiresIn: Number(body.data?.expiresIn) || 60 };
}
