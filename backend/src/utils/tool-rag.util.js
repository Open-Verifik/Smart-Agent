/**
 * In-memory Mini-RAG retriever over the Verifik tools manifest.
 * Reduces per-turn LLM prompt payload from ~193 KB (all 193 tools) down to ~4-6 KB
 * by indexing endpoints with field-weighted BM25 + EN/ES/PT synonyms + entity/country/regex priors.
 */

const STOP_WORDS = new Set([
	"a", "an", "the", "and", "or", "for", "of", "to", "in", "on", "with", "by", "from", "is", "are",
	"can", "you", "me", "my", "this", "that", "please", "check", "verify", "lookup", "find", "get",
	"el", "la", "los", "las", "un", "una", "unos", "unas", "de", "del", "y", "o", "en", "con", "por",
	"para", "que", "es", "son", "mi", "tu", "su", "favor", "puedes", "quiero", "necesito", "buscar",
	"consultar", "verificar", "hacer", "como", "sobre", "o", "a", "as", "os", "um", "uma", "do", "da",
	"no", "na", "para", "com", "sobre", "qual", "quais", "este", "esta",
]);

const COUNTRY_PATTERNS = [
	{ country: "Colombia", patterns: ["colombia", "colombian", "colombiano", "colombiana", "bogota", "medellin", "cali", "barranquilla", "registraduria", "procuraduria", "contraloria", "rues", "runt", "simit", "soat", "sisben", "adres", "copnia", "inpec", "dian", "sisconmp", "rethus", "secop", "fasecolda", "sibga", "bdme", "rnmc"] },
	{ country: "Mexico", patterns: ["mexico", "mexican", "mexicano", "mexicana", "curp", "rfc", "ine", "ife", "imss", "infonavit", "repuve", "sat", "buro", "sep"] },
	{ country: "Brazil", patterns: ["brazil", "brasil", "brazilian", "brasileiro", "brasileira", "cpf", "cnpj", "receita federal", "detran", "cnj"] },
	{ country: "Chile", patterns: ["chile", "chilean", "chileno", "chilena", "rut", "run", "sii", "soap", "carabineros"] },
	{ country: "Argentina", patterns: ["argentina", "argentine", "argentino", "dniar", "cuit", "cuil", "afip", "dnrec", "rto", "buenos aires"] },
	{ country: "Peru", patterns: ["peru", "peruvian", "peruano", "peruana", "reniec", "sunat", "ruc", "brevete", "essalud"] },
	{ country: "Ecuador", patterns: ["ecuador", "ecuadorian", "ecuatoriano", "ccec", "rucec", "senescyt", "sri"] },
	{ country: "United States", patterns: ["united states", "usa", "us citizen", "epa", "ofac", "fbi", "dea", "faa"] },
	{ country: "Canada", patterns: ["canada", "canadian", "ontario", "quebec"] },
	{ country: "Spain", patterns: ["spain", "espana", "spanish", "espanol", "nif", "nie"] },
	{ country: "Venezuela", patterns: ["venezuela", "venezuelan", "venezolano", "ccve", "saime"] },
	{ country: "Costa Rica", patterns: ["costa rica", "costarican", "cccr", "tse"] },
	{ country: "Bolivia", patterns: ["bolivia", "bolivian", "boliviano", "segip"] },
	{ country: "Panama", patterns: ["panama", "panamanian", "panameno", "ccpa"] },
	{ country: "Guatemala", patterns: ["guatemala", "guatemalan", "cui", "dpi", "renap"] },
	{ country: "Honduras", patterns: ["honduras", "honduran", "dnihn"] },
	{ country: "El Salvador", patterns: ["el salvador", "salvadoran", "dui"] },
	{ country: "Paraguay", patterns: ["paraguay", "paraguayan"] },
	{ country: "Uruguay", patterns: ["uruguay", "uruguayan", "ccuy"] },
	{ country: "República Dominicana", patterns: ["dominican", "dominicana", "republica dominicana", "jce"] },
	{ country: "India", patterns: ["india", "indian", "aadhaar", "pan card"] },
];

const SYNONYM_GROUPS = [
	["identity", "identidad", "citizen", "ciudadano", "person", "persona", "kyc", "nombre", "name", "id"],
	["cedula", "cc", "ce", "dni", "cui", "dui", "rut", "run", "documento", "document", "national id"],
	["vigencia", "registraduria", "validity", "status", "estado", "alive", "defuncion"],
	["criminal", "antecedentes", "police", "policia", "judicial", "penal", "penales", "inpec", "prison", "rnmc", "procuraduria", "contraloria", "background", "disciplinary"],
	["aml", "sanctions", "sanciones", "watchlist", "list", "lista", "ofac", "interpol", "onu", "dea", "fbi", "pep", "clinton", "lavado", "compliance"],
	["vehicle", "vehiculo", "car", "carro", "auto", "moto", "motorcycle", "plate", "placa", "patente", "vin", "runt", "soat", "rtm", "repuve"],
	["fines", "multas", "comparendos", "infracciones", "tickets", "simit", "suspensions", "suspensiones", "subpoena", "traffic"],
	["valuation", "avaluo", "valor", "value", "values", "price", "fasecolda", "sibga", "commercial"],
	["driver", "conductor", "license", "licencia", "pase", "brevete"],
	["company", "empresa", "business", "negocio", "corporate", "nit", "rues", "dian", "cnpj", "rfc", "taxpayer", "fiscal", "invoicer", "facturador", "contracts", "secop"],
	["lawyer", "abogado", "attorney", "legal", "rethus", "physician", "medico", "doctor", "health", "salud", "copnia", "engineer", "ingeniero", "professional", "profesional"],
	["adres", "eps", "sisben", "social security", "seguridad social", "afiliacion", "affiliation", "military", "militar"],
	["ocr", "scan", "escanear", "extract", "extraer", "read", "leer", "studio", "gpt", "vision", "photo", "foto", "image", "imagen", "passport", "pasaporte", "ine", "ife", "barcode", "codigo de barras", "pdf417"],
	["face", "rostro", "selfie", "liveness", "vida", "compare", "comparar", "match", "biometric", "biometria", "zelf", "detect", "human_id"],
	["marriage", "matrimonio", "birth", "nacimiento", "civil registry", "registro civil", "voting", "votacion", "puesto"],
];

const DOC_TYPE_KEYWORDS = {
	curp: ["Mexico", "curp", "identity"],
	rfc: ["Mexico", "rfc", "taxpayer", "business"],
	ine: ["Mexico", "ine", "ocr", "front", "back"],
	cpf: ["Brazil", "cpf", "identity", "background"],
	cnpj: ["Brazil", "cnpj", "business", "company"],
	rues: ["Colombia", "rues", "business", "nit"],
	runt: ["Colombia", "runt", "vehicle", "driver"],
	simit: ["Colombia", "simit", "fines", "vehicle", "driver"],
	soat: ["Colombia", "soat", "vehicle"],
	adres: ["Colombia", "adres", "health"],
	copnia: ["Colombia", "copnia", "engineer", "professional"],
	rethus: ["Colombia", "rethus", "health", "physician"],
	procuraduria: ["Colombia", "procuraduria", "disciplinary", "background"],
	contraloria: ["Colombia", "contraloria", "certificate", "background"],
	inpec: ["Colombia", "inpec", "prison", "criminal"],
	ofac: ["world", "Global", "ofac", "aml", "sanctions"],
	interpol: ["world", "Global", "interpol", "criminal", "watchlist"],
	onu: ["world", "Global", "onu", "sanctions", "watchlist"],
	dea: ["world", "Global", "dea", "watchlist"],
	fbi: ["world", "Global", "fbi", "watchlist"],
	cc: ["Colombia", "cc", "identity", "citizen"],
	ce: ["Colombia", "ce", "foreigner", "identity"],
	ppt: ["Colombia", "ppt", "identity"],
	pep: ["Colombia", "pep", "identity", "politically exposed"],
	nit: ["Colombia", "nit", "company", "business", "rues", "dian"],
	rut: ["Chile", "rut", "taxpayer", "business"],
	run: ["Chile", "run", "identity", "citizen"],
	dni: ["Peru", "Argentina", "dni", "identity"],
	cuit: ["Argentina", "cuit", "business"],
	ruc: ["Peru", "Ecuador", "ruc", "business"],
	ccec: ["Ecuador", "ccec", "identity"],
	ccve: ["Venezuela", "ccve", "identity"],
};

const SYNONYM_LOOKUP = (() => {
	const map = new Map();
	for (const group of SYNONYM_GROUPS) {
		for (const term of group) {
			const norm = term.toLowerCase();
			if (!map.has(norm)) map.set(norm, new Set());
			for (const peer of group) {
				map.get(norm).add(peer.toLowerCase());
			}
		}
	}
	return map;
})();

/**
 * Normalizes text by lowercasing, removing accents, and flattening punctuation separators.
 * @param {string} input
 * @returns {string}
 */
function normalizeSearchText(input) {
	if (!input || typeof input !== "string") return "";
	return input
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[_/.\-:—–]+/g, " ")
		.replace(/[^\p{L}\p{N}\s]+/gu, " ")
		.replace(/\s+/g, " ")
		.trim();
}

/**
 * Tokenizes text into normalized search tokens excluding stop words.
 * @param {string} input
 * @returns {string[]}
 */
function tokenize(input) {
	const norm = normalizeSearchText(input);
	if (!norm) return [];
	return norm
		.split(" ")
		.filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
}

/**
 * Extracts country hints, regex-derived entity types, and domain synonyms from raw query text.
 * @param {string} rawQuery
 * @param {object} [options]
 * @param {boolean} [options.hasImages]
 * @returns {{ tokens: string[], expandedTokens: Map<string, number>, countries: Set<string>, isAmlIntent: boolean, isOcrIntent: boolean, isFaceIntent: boolean, isVehicleIntent: boolean }}
 */
function analyzeQuerySignals(rawQuery, options = {}) {
	const text = String(rawQuery || "");
	const normText = normalizeSearchText(text);
	const tokens = tokenize(text);
	const expandedTokens = new Map();
	const countries = new Set();

	const addWeighted = (token, weight) => {
		const norm = normalizeSearchText(token);
		if (!norm) return;
		for (const part of norm.split(" ")) {
			if (part.length < 2 || STOP_WORDS.has(part)) continue;
			const prev = expandedTokens.get(part) || 0;
			if (weight > prev) expandedTokens.set(part, weight);
		}
	};

	for (const tok of tokens) {
		addWeighted(tok, 1.0);
		if (DOC_TYPE_KEYWORDS[tok]) {
			for (const hint of DOC_TYPE_KEYWORDS[tok]) {
				const matchedCountry = COUNTRY_PATTERNS.find((c) => c.country === hint);
				if (matchedCountry) countries.add(matchedCountry.country);
				else addWeighted(hint, 0.85);
			}
		}
		const peers = SYNONYM_LOOKUP.get(tok);
		if (peers) {
			for (const peer of peers) {
				addWeighted(peer, 0.65);
			}
		}
	}

	for (const entry of COUNTRY_PATTERNS) {
		for (const pat of entry.patterns) {
			const patRegex = new RegExp(`\\b${pat.replace(/\s+/g, "\\s+")}\\b`, "i");
			if (patRegex.test(normText)) {
				countries.add(entry.country);
				addWeighted(entry.country, 0.9);
				break;
			}
		}
	}

	// Regex entity detection from user-supplied document/plate/tax identifiers
	const upper = text.toUpperCase();
	if (/\b[A-Z]{4}\d{6}[HM][A-Z]{5}[0-9A-Z]\d\b/.test(upper)) {
		countries.add("Mexico");
		addWeighted("curp", 1.2);
		addWeighted("identity", 0.9);
	}
	if (/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/.test(text)) {
		countries.add("Brazil");
		addWeighted("cpf", 1.2);
		addWeighted("identity", 0.9);
	}
	if (/\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/.test(text)) {
		countries.add("Brazil");
		addWeighted("cnpj", 1.2);
		addWeighted("business", 0.9);
	}
	if (/\b([A-Z]{3}[- ]?\d{3}|[A-Z]{3}\d{2}[A-Z])\b/.test(upper) || /\b(plate|placa|patente|runt|soat|simit|vehicle|vehiculo)\b/i.test(normText)) {
		addWeighted("plate", 0.95);
		addWeighted("vehicle", 0.9);
		addWeighted("runt", 0.7);
		addWeighted("simit", 0.65);
	}

	const isAmlIntent = /\b(aml|ofac|interpol|onu|dea|fbi|sanction|sanctions|sancion|sanciones|watchlist|lista|pep|clinton|terror|money laundering|lavado)\b/i.test(normText);
	if (isAmlIntent) {
		addWeighted("world", 0.8);
		addWeighted("ofac", 0.85);
		addWeighted("interpol", 0.75);
		addWeighted("sanctions", 0.8);
		addWeighted("watchlist", 0.8);
	}

	const isFaceIntent = /\b(face|rostro|selfie|liveness|vida|biometric|biometria|compare|comparar|zelf|human_id|probe|gallery)\b/i.test(normText);
	const isBarcodeIntent = /\b(barcode|codigo de barras|pdf417|dorso|back image|backimage|reverso)\b/i.test(normText);
	const isIneIntent = /\b(ine|ife|credencial para votar|credencial de elector)\b/i.test(normText);
	const isOcrIntent = Boolean(options.hasImages) || /\b(ocr|scan|escanear|extract|extraer|passport|pasaporte|studio|gpt|vision|document scan)\b/i.test(normText);

	if (options.hasImages) {
		if (isFaceIntent) {
			addWeighted("face", 1.2);
			addWeighted("liveness", 1.1);
			addWeighted("compare", 0.95);
			addWeighted("image", 0.8);
		} else if (isBarcodeIntent) {
			countries.add("Colombia");
			addWeighted("barcode", 1.3);
			addWeighted("cedula", 1.0);
			addWeighted("backImage", 0.9);
		} else if (isIneIntent) {
			countries.add("Mexico");
			addWeighted("ine", 1.3);
			addWeighted("ocr", 1.0);
		} else {
			addWeighted("ocr", 1.25);
			addWeighted("scan", 1.15);
			addWeighted("studio", 0.95);
			addWeighted("gpt", 0.9);
			addWeighted("document", 0.85);
		}
	}

	const isVehicleIntent = /\b(vehicle|vehiculo|car|carro|plate|placa|patente|runt|soat|simit|rtm|vin|fasecolda|sibga)\b/i.test(normText);

	return {
		tokens,
		expandedTokens,
		countries,
		isAmlIntent,
		isOcrIntent,
		isFaceIntent,
		isBarcodeIntent,
		isIneIntent,
		isVehicleIntent,
	};
}

/**
 * Combines current query signals with sticky context from recent turns in the conversation.
 * @param {string} userMessage
 * @param {Array} history
 * @param {object} [options]
 */
function buildCompositeQuerySignals(userMessage, history = [], options = {}) {
	const current = analyzeQuerySignals(userMessage, options);
	const recentHistory = Array.isArray(history) ? history.slice(-6) : [];
	const historyTexts = [];
	const stickyTools = new Set();

	for (const msg of recentHistory) {
		if (!msg) continue;
		if (msg.role === "user" && typeof msg.content === "string") {
			historyTexts.push(msg.content);
		} else if (msg.tool_call && msg.tool_call.tool) {
			stickyTools.add(msg.tool_call.tool);
			historyTexts.push(String(msg.tool_call.tool).replace(/[_-]+/g, " "));
		}
	}

	// Weight prior context softly so explicit country/topic switches in current turn always dominate
	const historyQuery = historyTexts.join(" ");
	const histSignals = analyzeQuerySignals(historyQuery, { hasImages: false });

	const mergedWeights = new Map(current.expandedTokens);
	const decay = current.tokens.length <= 4 ? 0.55 : 0.25;
	for (const [tok, w] of histSignals.expandedTokens.entries()) {
		if (!mergedWeights.has(tok)) {
			mergedWeights.set(tok, Number((w * decay).toFixed(3)));
		}
	}

	const countries = new Set(current.countries);
	if (countries.size === 0 && histSignals.countries.size > 0 && !current.isAmlIntent) {
		for (const c of histSignals.countries) countries.add(c);
	}

	return {
		...current,
		expandedTokens: mergedWeights,
		countries,
		stickyTools,
		isAmlIntent: current.isAmlIntent || (current.tokens.length <= 4 && histSignals.isAmlIntent),
	};
}

/**
 * Builds an indexed Mini-RAG retriever for a Verifik tools-manifest endpoint array.
 * @param {Array} endpoints
 */
function createToolIndex(endpoints = []) {
	const docs = [];
	const df = new Map();
	const avgFieldLen = { id: 0, name: 0, category: 0, country: 0, description: 0, params: 0, path: 0 };

	for (const ep of endpoints) {
		const idTokens = tokenize(ep.id);
		const nameTokens = tokenize(ep.name);
		const catTokens = tokenize(ep.category);
		const countryTokens = tokenize(ep.country);
		const descTokens = tokenize(ep.description);
		const pathTokens = tokenize(ep.verifikPath || ep.url);
		const propEntries = ep.parameters?.properties ? Object.entries(ep.parameters.properties) : [];
		const paramTokens = [];
		for (const [k, v] of propEntries) {
			paramTokens.push(...tokenize(k));
			if (Array.isArray(v?.enum)) {
				for (const ev of v.enum) paramTokens.push(...tokenize(String(ev)));
			}
			if (v?.description) paramTokens.push(...tokenize(v.description));
		}

		const docTokenSet = new Set([
			...idTokens,
			...nameTokens,
			...catTokens,
			...countryTokens,
			...descTokens,
			...pathTokens,
			...paramTokens,
		]);

		for (const t of docTokenSet) {
			df.set(t, (df.get(t) || 0) + 1);
		}

		const fields = {
			id: idTokens,
			name: nameTokens,
			category: catTokens,
			country: countryTokens,
			description: descTokens,
			params: paramTokens,
			path: pathTokens,
		};

		for (const k of Object.keys(avgFieldLen)) {
			avgFieldLen[k] += fields[k].length;
		}

		const normId = String(ep.id || "").toLowerCase();
		docs.push({
			endpoint: ep,
			normId,
			normCountry: normalizeSearchText(ep.country || ""),
			fields,
			tokenCounts: countTokensByField(fields),
		});
	}

	const N = Math.max(docs.length, 1);
	for (const k of Object.keys(avgFieldLen)) {
		avgFieldLen[k] = Math.max(avgFieldLen[k] / N, 1);
	}

	const fieldWeights = {
		id: 3.0,
		name: 2.8,
		category: 2.2,
		country: 2.0,
		description: 1.5,
		params: 1.3,
		path: 0.9,
	};

	const k1 = 1.3;
	const b = 0.6;

	function idf(term) {
		const nq = df.get(term) || 0;
		return Math.log((N - nq + 0.5) / (nq + 0.5) + 1);
	}

	/**
	 * Scores and selects Top-K candidate endpoints for the current turn.
	 * @param {string} userMessage
	 * @param {object} [options]
	 * @param {Array} [options.history]
	 * @param {Array} [options.images]
	 * @param {number} [options.topK]
	 */
	function retrieve(userMessage, options = {}) {
		const images = Array.isArray(options.images) ? options.images : [];
		const hasImages = Boolean(options.hasImages || images.length > 0);
		const signals = buildCompositeQuerySignals(userMessage, options.history, { hasImages });
		const rawLower = String(userMessage || "").toLowerCase();
		const normLower = normalizeSearchText(userMessage);

		const scored = docs.map((doc) => {
			let score = 0;

			// 1. Field-weighted BM25 across expanded query tokens
			for (const [term, qWeight] of signals.expandedTokens.entries()) {
				const termIdf = idf(term);
				if (termIdf <= 0) continue;

				for (const [fieldName, fw] of Object.entries(fieldWeights)) {
					const tf = doc.tokenCounts[fieldName].get(term) || 0;
					if (tf === 0) continue;
					const dl = doc.fields[fieldName].length || 1;
					const normTf = (tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * dl) / avgFieldLen[fieldName]));
					score += qWeight * fw * termIdf * normTf;
				}
			}

			// 2. Exact endpoint ID mention
			if (rawLower.includes(doc.normId)) {
				score += 55;
			}

			// 3. Country alignment priors
			const epCountry = doc.endpoint.country || "";
			if (signals.countries.size > 0) {
				if (signals.countries.has(epCountry)) {
					score += 8.0;
				} else if (epCountry === "Global" || epCountry === "world") {
					score += signals.isAmlIntent ? 6.0 : signals.isOcrIntent ? 2.5 : -0.5;
				} else {
					score -= 2.0;
				}
			} else if (signals.isAmlIntent && (epCountry === "world" || epCountry === "Global")) {
				score += 6.0;
			}

			// 4. High-precision operational priors
			if (hasImages) {
				const propKeys = Object.keys(doc.endpoint.parameters?.properties || {});
				const acceptsImage = propKeys.some((k) =>
					["image", "front", "back", "backImage", "faceBase64", "referenceFaceBase64", "images", "gallery", "probe"].includes(k)
				);
				if (acceptsImage) score += 9.0;
				if (signals.isBarcodeIntent && doc.normId === "colombia_api_cedula_barcode") score += 16;
				if (signals.isIneIntent && doc.normId === "mexico_api_ine_ocr") score += 16;
				if (!signals.isFaceIntent && !signals.isBarcodeIntent && !signals.isIneIntent) {
					if (doc.normId === "ocr_scan_studio") score += 11;
					if (doc.normId === "ocr_scan_gpt") score += 9;
				}
				if (signals.isFaceIntent && doc.normId.startsWith("face_recognition_")) score += 8;
			}

			// Prioritize core national ID endpoints over hyper-specific sub-registries on generic identity queries
			if (/^(colombia_api_identity_lookup|mexico_identity_lookup|brasil_api_identity_lookup|chile_api_identity_lookup|peru_api_identity_lookup|argentina_api_identity_lookup|ecuador_api_identity_lookup)$/.test(doc.normId)) {
				if (/\b(identity|identidad|citizen|ciudadano|lookup|cedula|curp|cpf|dni|ccec)\b/i.test(normLower) || signals.countries.has(epCountry)) {
					score += 4.5;
				}
			}

			if (signals.isAmlIntent && /^world_api_(ofac|interpol|onu|dea|fbi)$/.test(doc.normId)) {
				score += 7.0;
			}

			// Multi-turn continuity with previously executed tool
			if (signals.stickyTools.has(doc.endpoint.id)) {
				score += 4.0;
			}

			return { endpoint: doc.endpoint, score };
		});

		scored.sort((a, b) => b.score - a.score);

		// Determine adaptive Top-K (8 default, 12 for broad or multi-country queries)
		const requestedK = Number(options.topK) || 0;
		const topScore = scored[0]?.score || 0;
		const sixthScore = scored[5]?.score || 0;
		const isFlatSpread = topScore > 0 && sixthScore / topScore > 0.62;
		const effectiveK = requestedK || (signals.countries.size !== 1 && isFlatSpread ? 12 : 8);

		const selected = [];
		const seenIds = new Set();

		const pushCandidate = (item) => {
			if (!item || seenIds.has(item.endpoint.id)) return;
			seenIds.add(item.endpoint.id);
			selected.push(item);
		};

		// When query specifies no country, cap per-country concentration in initial pass for diversity
		// (Allow more slots for global watchlists when AML intent is explicit)
		const getCapForCountry = (countryName) => {
			if (signals.countries.size > 0) return effectiveK;
			if (signals.isAmlIntent && (countryName === "world" || countryName === "Global")) return 6;
			return 4;
		};
		const countryCounts = new Map();

		for (const item of scored) {
			if (selected.length >= effectiveK) break;
			if (item.score <= 0 && selected.length >= Math.min(4, effectiveK)) break;
			const c = item.endpoint.country || "Global";
			const used = countryCounts.get(c) || 0;
			if (used < getCapForCountry(c)) {
				pushCandidate(item);
				countryCounts.set(c, used + 1);
			}
		}

		// Backfill up to effectiveK if diversity cap filtered entries
		for (const item of scored) {
			if (selected.length >= effectiveK) break;
			pushCandidate(item);
		}

		// Guarantee canonical general OCR fallback whenever images are attached
		if (hasImages && !seenIds.has("ocr_scan_studio")) {
			const studioItem = scored.find((s) => s.endpoint.id === "ocr_scan_studio");
			if (studioItem) {
				if (selected.length >= effectiveK) selected.pop();
				pushCandidate(studioItem);
			}
		}

		// Guarantee global core lookup fallback on zero-signal generic chats
		if ((scored[0]?.score || 0) <= 0.5) {
			for (const fallbackId of ["colombia_api_identity_lookup", "mexico_identity_lookup", "world_api_ofac", "ocr_scan_studio"]) {
				if (selected.length >= effectiveK) break;
				const match = scored.find((s) => s.endpoint.id === fallbackId);
				if (match) pushCandidate(match);
			}
		}

		const ragContext = {
			catalogSize: docs.length,
			selectedCount: selected.length,
			detectedCountries: Array.from(signals.countries),
			candidates: selected.map((item) => ({
				id: item.endpoint.id,
				name: item.endpoint.name,
				country: item.endpoint.country || "Global",
				category: item.endpoint.category || "",
				priceUsd: item.endpoint.priceUsd ?? 0,
				score: Number(item.score.toFixed(2)),
			})),
		};

		return {
			tools: selected.map((item) => item.endpoint),
			ragContext,
		};
	}

	return {
		size: docs.length,
		retrieve,
	};
}

function countTokensByField(fields) {
	const counts = {};
	for (const [fieldName, tokens] of Object.entries(fields)) {
		const map = new Map();
		for (const t of tokens) {
			map.set(t, (map.get(t) || 0) + 1);
		}
		counts[fieldName] = map;
	}
	return counts;
}

/**
 * Serializes retrieved tool definitions into compact prompt metadata (~4-6 KB total).
 * Preserves all parameter types, required keys, enums, country, and pricing for accurate LLM invocation.
 * @param {Array} tools
 * @returns {string}
 */
function formatToolsForPrompt(tools = []) {
	const compact = tools.map((ep) => {
		const rawDesc = String(ep.description || ep.name || "").trim();
		const shortDesc = rawDesc.length > 180 ? `${rawDesc.slice(0, 177)}...` : rawDesc;
		const props = {};
		const rawProps = ep.parameters?.properties || {};
		for (const [k, v] of Object.entries(rawProps)) {
			const entry = { type: v.type || "string" };
			if (Array.isArray(v.enum) && v.enum.length > 0) {
				entry.enum = v.enum;
			}
			const pDesc = String(v.description || "").trim();
			if (pDesc && pDesc !== `Parameter: ${k}`) {
				entry.description = pDesc.length > 120 ? `${pDesc.slice(0, 117)}...` : pDesc;
			}
			props[k] = entry;
		}
		return {
			id: ep.id,
			name: ep.name,
			country: ep.country || "Global",
			category: ep.category || "",
			priceUsd: ep.priceUsd ?? 0,
			description: shortDesc,
			parameters: {
				required: Array.isArray(ep.parameters?.required) ? ep.parameters.required : [],
				properties: props,
			},
		};
	});
	return JSON.stringify(compact, null, 2);
}

module.exports = {
	normalizeSearchText,
	tokenize,
	analyzeQuerySignals,
	buildCompositeQuerySignals,
	createToolIndex,
	formatToolsForPrompt,
};
