const mongoose = require("mongoose");

/**
 * Optional MongoDB persistence for Smart-Agent (replay protection, chat
 * conversations, upload metadata and files).
 *
 * Feature flag: set `SMART_AGENT_MONGODB_URI`. When it is unset every caller
 * falls back to the previous file-based behaviour, so deploying this code
 * changes nothing until the variable is added.
 *
 * Serverless notes: one cached connection per function instance, a small pool,
 * short selection timeout, and no command buffering so a missing database
 * fails fast instead of hanging the request.
 */

const getMongoUri = () => String(process.env.SMART_AGENT_MONGODB_URI || "").trim();
const isMongoEnabled = () => Boolean(getMongoUri());

const state = { connection: null, promise: null, models: null };

const connectMongo = async () => {
	if (!isMongoEnabled()) throw new Error("MongoDB is not configured");
	if (state.connection && state.connection.readyState === 1) return state.connection;
	if (!state.promise) {
		const connection = mongoose.createConnection(getMongoUri(), {
			dbName: process.env.SMART_AGENT_MONGODB_DB || "smart_agent",
			maxPoolSize: Number.parseInt(process.env.SMART_AGENT_MONGODB_POOL || "5", 10) || 5,
			serverSelectionTimeoutMS: 5000,
			socketTimeoutMS: 20000,
			bufferCommands: false,
			appName: "smart-agent",
		});
		state.promise = connection
			.asPromise()
			.then((ready) => {
				state.connection = ready;
				return ready;
			})
			.catch((error) => {
				state.promise = null;
				state.connection = null;
				throw error;
			});
	}
	return state.promise;
};

/**
 * Connected models plus the GridFS bucket for uploads. Indexes are created
 * once per instance (`autoIndex` can be turned off after the first deploy).
 */
const getModels = async () => {
	if (state.models) return state.models;
	const connection = await connectMongo();
	const { registerModels } = require("./models");
	const models = registerModels(connection);
	if (process.env.SMART_AGENT_MONGODB_AUTO_INDEX !== "false") {
		await Promise.all(Object.values(models.byName).map((model) => model.createIndexes()));
	}
	state.models = models;
	return models;
};

const disconnectMongo = async () => {
	const connection = state.connection;
	state.connection = null;
	state.promise = null;
	state.models = null;
	if (connection) await connection.close();
};

module.exports = { isMongoEnabled, getMongoUri, connectMongo, getModels, disconnectMongo };
