// shared/catalog.ts
var CATEGORIES = [
	{
		slug: "mekhela-chador",
		name: "Mekhela Chador",
		assamese: "মেখেলা চাদৰ",
		intro: "Assam’s two-piece dress: a pleated Mekhela, and a Chador that drapes over it."
	},
	{
		slug: "sarees",
		name: "Sarees",
		intro: "Full-length drapes in Muga, Pat and Eri, with woven borders and pallus."
	},
	{
		slug: "stoles",
		name: "Stoles and dupattas",
		intro: "Lighter pieces to wear or to give, and the Gamosa."
	},
	{
		slug: "fabrics",
		name: "Fabrics",
		intro: "Cloth by the metre, plain or with woven motifs, for your own tailoring."
	}
];
var SILKS = [
	{
		id: "muga",
		name: "Muga"
	},
	{
		id: "pat",
		name: "Pat"
	},
	{
		id: "eri",
		name: "Eri"
	},
	{
		id: "tasar",
		name: "Oak Tasar"
	},
	{
		id: "cotton",
		name: "Cotton"
	}
];
var STYLES = [{
	id: "ready-to-wear",
	name: "Ready-to-wear"
}];
/** Names only. The stories behind them are in content/collections.ts. */
var OCCASIONS = [
	{
		id: "bihu",
		name: "Bihu"
	},
	{
		id: "bridal",
		name: "Bridal"
	},
	{
		id: "juron",
		name: "Juron"
	},
	{
		id: "naamghor",
		name: "Naamghor"
	},
	{
		id: "raas",
		name: "Raas"
	},
	{
		id: "puja",
		name: "Puja"
	},
	{
		id: "honour",
		name: "Honour and gifting"
	},
	{
		id: "everyday",
		name: "Everyday"
	}
];
var GARMENTS = [
	{
		id: "mekhela-chador",
		name: "Mekhela Chador"
	},
	{
		id: "saree",
		name: "Saree"
	},
	{
		id: "stole",
		name: "Stole"
	},
	{
		id: "dupatta",
		name: "Dupatta"
	},
	{
		id: "gamosa",
		name: "Gamosa"
	},
	{
		id: "fabric",
		name: "Fabric"
	}
];
var PRICE_TIERS = [
	{
		name: "Under ₹5,000",
		max: 4999
	},
	{
		name: "₹5,000 to ₹14,999",
		min: 5e3,
		max: 14999
	},
	{
		name: "₹15,000 to ₹29,999",
		min: 15e3,
		max: 29999
	},
	{
		name: "₹30,000 and over",
		min: 3e4
	}
];
var SORTS = [
	{
		id: "featured",
		name: "Featured"
	},
	{
		id: "price-asc",
		name: "Price, low to high"
	},
	{
		id: "price-desc",
		name: "Price, high to low"
	}
];
var isCategory = (s) => CATEGORIES.some((c) => c.slug === s);
var list = (params, key, allowed) => {
	const asked = (params.get(key) ?? "").split(",");
	return allowed.map((a) => a.id).filter((id) => asked.includes(id));
};
var amount = (raw) => {
	if (raw === null || !/^\d{1,8}$/.test(raw.trim())) return void 0;
	return Number(raw);
};
/** Reads filters from a query string. Anything unknown is ignored. */
function parseQuery(params, category) {
	const sort = SORTS.find((s) => s.id === params.get("sort"))?.id ?? "featured";
	let min = amount(params.get("min"));
	let max = amount(params.get("max"));
	if (min !== void 0 && max !== void 0 && min > max) [min, max] = [max, min];
	return {
		category: isCategory(category) ? category : void 0,
		garment: list(params, "type", GARMENTS),
		silk: list(params, "silk", SILKS),
		style: list(params, "style", STYLES),
		occasion: list(params, "occasion", OCCASIONS),
		min,
		max,
		sort
	};
}
/** The reverse of parseQuery. The category is part of the path, so it is left out. */
function toParams(q) {
	const p = new URLSearchParams();
	if (q.garment.length) p.set("type", q.garment.join(","));
	if (q.silk.length) p.set("silk", q.silk.join(","));
	if (q.style.length) p.set("style", q.style.join(","));
	if (q.occasion.length) p.set("occasion", q.occasion.join(","));
	if (q.min !== void 0) p.set("min", String(q.min));
	if (q.max !== void 0) p.set("max", String(q.max));
	if (q.sort !== "featured") p.set("sort", q.sort);
	return p;
}
function matches(p, q, skip) {
	if (q.category && p.category !== q.category) return false;
	if (skip !== "garment" && q.garment.length && !q.garment.includes(p.garment)) return false;
	if (skip !== "silk" && q.silk.length && !q.silk.includes(p.silk)) return false;
	if (skip !== "style" && q.style.length && !q.style.some((s) => p.styles.includes(s))) return false;
	if (skip !== "occasion" && q.occasion.length && !q.occasion.some((o) => p.occasions.includes(o))) return false;
	if (skip !== "price") {
		if (q.min !== void 0 && p.price < q.min) return false;
		if (q.max !== void 0 && p.price > q.max) return false;
	}
	return true;
}
/**
* Choices inside one group widen the results (Muga or Pat).
* Choices in different groups narrow them (Muga, and a dupatta, and Bridal).
* Each count is what you would get by picking that option, given the other groups.
*/
function queryCatalog(products, q) {
	const items = products.filter((p) => matches(p, q));
	if (q.sort === "price-asc") items.sort((a, b) => a.price - b.price);
	if (q.sort === "price-desc") items.sort((a, b) => b.price - a.price);
	const byGarment = products.filter((p) => matches(p, q, "garment"));
	const bySilk = products.filter((p) => matches(p, q, "silk"));
	const byStyle = products.filter((p) => matches(p, q, "style"));
	const byOccasion = products.filter((p) => matches(p, q, "occasion"));
	const count = (ids, from, has) => Object.fromEntries(ids.map(({ id }) => [id, from.filter((p) => has(p, id)).length]));
	const facets = {
		garment: count(GARMENTS, byGarment, (p, id) => p.garment === id),
		silk: count(SILKS, bySilk, (p, id) => p.silk === id),
		style: count(STYLES, byStyle, (p, id) => p.styles.includes(id)),
		occasion: count(OCCASIONS, byOccasion, (p, id) => p.occasions.includes(id))
	};
	return {
		items,
		total: items.length,
		facets
	};
}
var maxQuantity = (p) => Math.min(p.stock, 10);
/** Drops unknown products and keeps every quantity between 1 and what can be sold. */
function cleanCart(lines, products) {
	if (!Array.isArray(lines)) return [];
	const byId = new Map(products.map((p) => [p.id, p]));
	const totals = /* @__PURE__ */ new Map();
	for (const line of lines) {
		const { productId, quantity } = line ?? {};
		if (typeof productId !== "string" || !Number.isInteger(quantity) || quantity < 1) continue;
		const product = byId.get(productId);
		if (!product || maxQuantity(product) < 1) continue;
		totals.set(productId, Math.min((totals.get(productId) ?? 0) + quantity, maxQuantity(product)));
	}
	return [...totals].map(([productId, quantity]) => ({
		productId,
		quantity
	}));
}
var subtotal = (lines) => lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
var rupees = new Intl.NumberFormat("en-IN", {
	style: "currency",
	currency: "INR",
	maximumFractionDigits: 0
});
var money = (amount) => rupees.format(amount);
// src/api/client.ts
var ApiError = class extends Error {
	status;
	fields;
	constructor(status, message, fields = {}) {
		super(message);
		this.status = status;
		this.fields = fields;
	}
};
var messageOf = (error) => error instanceof ApiError ? error.message : "Something went wrong. Check your connection and try again.";
// src/state/storage.ts
var memory = /* @__PURE__ */ new Map();
var area = (name) => name === "local" ? window.localStorage : window.sessionStorage;
function readJson(name, key, fallback) {
	let raw = memory.get(key);
	try {
		raw ??= area(name).getItem(key);
	} catch {}
	try {
		return raw ? JSON.parse(raw) : fallback;
	} catch {
		return fallback;
	}
}
function writeJson(name, key, value) {
	const raw = JSON.stringify(value);
	try {
		area(name).setItem(key, raw);
		memory.delete(key);
	} catch {
		memory.set(key, raw);
	}
}
function forget(name, key) {
	memory.delete(key);
	try {
		area(name).removeItem(key);
	} catch {}
}
var PASSWORD_MAX = 200;
var normaliseEmail = (email) => typeof email === "string" ? email.trim().toLowerCase() : "";
function emailError(email) {
	if (!email) return "Enter your email address.";
	if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return "Enter a full email address, like name@example.com.";
}
function checkRegister(input) {
	const value = {
		name: typeof input.name === "string" ? input.name.trim().replace(/\s+/g, " ") : "",
		email: normaliseEmail(input.email),
		password: typeof input.password === "string" ? input.password : ""
	};
	const errors = {};
	if (!value.name) errors.name = "Enter your name.";
	else if (value.name.length > 80) errors.name = "Use 80 characters or fewer.";
	const email = emailError(value.email);
	if (email) errors.email = email;
	if (!value.password) errors.password = "Choose a password.";
	else if (value.password.length < 10) errors.password = `Use at least 10 characters.`;
	else if (value.password.length > PASSWORD_MAX) errors.password = `Use ${PASSWORD_MAX} characters or fewer.`;
	else if (value.password.toLowerCase() === value.email) errors.password = "Your password can’t be your email address.";
	return {
		value,
		errors
	};
}
function checkLogin(input) {
	const value = {
		email: normaliseEmail(input.email),
		password: typeof input.password === "string" ? input.password : ""
	};
	const errors = {};
	const email = emailError(value.email);
	if (email) errors.email = email;
	if (!value.password) errors.password = "Enter your password.";
	return {
		value,
		errors
	};
}
export { money as _, writeJson as a, subtotal as b, CATEGORIES as c, PRICE_TIERS as d, SILKS as f, maxQuantity as g, cleanCart as h, readJson as i, GARMENTS as l, STYLES as m, checkRegister as n, ApiError as o, SORTS as p, forget as r, messageOf as s, checkLogin as t, OCCASIONS as u, parseQuery as v, toParams as x, queryCatalog as y };
