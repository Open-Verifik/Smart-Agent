const {
	setSessionVerifierForTests,
	resetSessionVerifierForTests,
} = require("../../src/utils/session-auth.util");
const {
	setApiKeyVerifierForTests,
	resetApiKeyVerifierForTests,
} = require("../../src/utils/client-credential.util");

const acceptClientTokens = () => {
	setSessionVerifierForTests(async (token) => {
		const value = String(token || "");
		if (/^client/i.test(value) || value === "valid-client-token-123") {
			return { authenticated: true, ownerId: "owner-test-1" };
		}
		return { authenticated: false, ownerId: null };
	});
	setApiKeyVerifierForTests(async (token) => {
		const value = String(token || "");
		if (/^client/i.test(value) || /api-key/i.test(value)) {
			return { authenticated: true, ownerId: "owner-test-1" };
		}
		return { authenticated: false, ownerId: null };
	});
};

const resetClientTokenVerifiers = () => {
	resetSessionVerifierForTests();
	resetApiKeyVerifierForTests();
};

module.exports = {
	acceptClientTokens,
	resetClientTokenVerifiers,
};
