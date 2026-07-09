import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Client, ID, TablesDB } from "node-appwrite";
import {
	deserializeQuoteRow,
	mapAppwriteRow,
	serializeQuote,
} from "#/utils/format";

const ENDPOINT = import.meta.env.VITE_APPWRITE_ENDPOINT;
const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const API_KEY = getRequiredEnv(
	process.env.APPWRITE_API_KEY,
	"APPWRITE_API_KEY",
);
const DATABASE_ID = getRequiredEnv(
	process.env.APPWRITE_DATABASE_ID,
	"APPWRITE_DATABASE_ID",
);
const QUOTES_COL_ID = getRequiredEnv(
	process.env.APPWRITE_QUOTES_COLLECTION_ID,
	"APPWRITE_QUOTES_COLLECTION_ID",
);
const CONTACTS_COL_ID = getRequiredEnv(
	process.env.APPWRITE_CONTACTS_COLLECTION_ID,
	"APPWRITE_CONTACTS_COLLECTION_ID",
);

function getRequiredEnv(value: string | undefined, name: string) {
	if (!value) {
		throw new Error(`Missing required environment variable: ${name}`);
	}

	return value;
}

let tablesDB: TablesDB | null = null;

function getAppwriteDb() {
	if (tablesDB) return tablesDB;

	const client = new Client()
		.setEndpoint(ENDPOINT)
		.setProject(PROJECT_ID)
		.setKey(API_KEY);

	tablesDB = new TablesDB(client);
	return tablesDB;
}

// --- QUOTE FUNCTIONS ---

// Create New Quote
export const createQuoteFn = createServerFn({ method: "POST" })
	.validator((data: QuotePayload) => data)
	.handler(async ({ data }) => {
		const tablesDB = getAppwriteDb();

		const rowData = serializeQuote(data);

		return await tablesDB.createRow({
			databaseId: DATABASE_ID,
			tableId: QUOTES_COL_ID,
			rowId: data.quoteNumber,
			data: rowData,
		});
	});

// Get Quote
export const getQuoteByNumberFn = createServerFn({
	method: "GET",
})
	.validator((data: { quoteNumber: string }) => data)
	.handler(async ({ data }) => {
		const tablesDB = getAppwriteDb();

		const quote = await tablesDB.getRow({
			databaseId: DATABASE_ID,
			tableId: QUOTES_COL_ID,
			rowId: data.quoteNumber,
		});

		if (!quote) {
			throw notFound();
		}

		return deserializeQuoteRow(quote);
	});

// Get All Quotes
export const getQuotesFn = createServerFn({
	method: "GET",
}).handler(async () => {
	const tablesDB = getAppwriteDb();

	const res = await tablesDB.listRows({
		databaseId: DATABASE_ID,
		tableId: QUOTES_COL_ID,
	});

	const quotes: Quote[] = res.rows.map(deserializeQuoteRow);

	return {
		total: res.total,
		rows: quotes,
	};
});

// Update Quote
export const updateQuoteFn = createServerFn({
	method: "POST",
})
	.validator((data: { id: string; updates: Partial<QuotePayload> }) => data)
	.handler(async ({ data }) => {
		const tablesDB = getAppwriteDb();

		const updates = { ...data.updates };

		if (updates.items) {
			// biome-ignore lint/suspicious/noExplicitAny: <>
			updates.items = JSON.stringify(updates.items) as any;
		}

		if (updates.bankDetails) {
			// biome-ignore lint/suspicious/noExplicitAny: <>
			updates.bankDetails = JSON.stringify(updates.bankDetails) as any;
		}

		if (updates.crypto) {
			// biome-ignore lint/suspicious/noExplicitAny: <>
			updates.crypto = JSON.stringify(updates.crypto) as any;
		}

		return await tablesDB.updateRow({
			databaseId: DATABASE_ID,
			tableId: QUOTES_COL_ID,
			rowId: data.id,
			data: updates,
		});
	});

// Delete Quote
export const deleteQuoteFn = createServerFn({
	method: "POST",
})
	.validator((data: { quoteNumber: string }) => data)
	.handler(async ({ data }) => {
		const tablesDB = getAppwriteDb();

		await tablesDB.deleteRow({
			databaseId: DATABASE_ID,
			tableId: QUOTES_COL_ID,
			rowId: data.quoteNumber,
		});

		return {
			success: true,
		};
	});

// --- CONTACTS FUNCTIONS ---

// Create New Contact
export const createContactFn = createServerFn({
	method: "POST",
})
	.validator((data: ContactPayload) => data)
	.handler(async ({ data }) => {
		const tablesDB = getAppwriteDb();

		return await tablesDB.createRow({
			databaseId: DATABASE_ID,
			tableId: CONTACTS_COL_ID,
			rowId: ID.unique(),
			data,
		});
	});

// Get Contacts
export const getContactsFn = createServerFn({
	method: "GET",
}).handler(async () => {
	const tablesDB = getAppwriteDb();

	const res = await tablesDB.listRows({
		databaseId: DATABASE_ID,
		tableId: CONTACTS_COL_ID,
	});

	const contacts: Contact[] = res.rows.map(mapAppwriteRow<Contact>);

	return {
		total: res.total,
		rows: contacts,
	};
});

export const deleteContactFn = createServerFn({
	method: "POST",
})
	.validator((data: { id: string }) => data)
	.handler(async ({ data }) => {
		const tablesDB = getAppwriteDb();

		await tablesDB.deleteRow({
			databaseId: DATABASE_ID,
			tableId: CONTACTS_COL_ID,
			rowId: data.id,
		});

		return {
			success: true,
		};
	});
