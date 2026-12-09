const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const Repo = require("../src/repositories/conversation.repository");

describe("file conversation repository ids", () => {
	it("accepts UUIDs only", () => {
		assert.equal(Repo.isValidConversationId("3f2b8c1e-9d4a-4c1b-8a77-0e5d6f1a2b3c"), true);
		for (const bad of ["../../etc/passwd", "a/b", "", "x".repeat(40), null, undefined, 42]) {
			assert.equal(Repo.isValidConversationId(bad), false);
		}
	});

	it("never reads or deletes outside the data dir", () => {
		assert.equal(Repo.get("../package"), null);
		assert.doesNotThrow(() => Repo.delete("../package"));
	});
});
