/** biome-ignore-all lint/suspicious/noExplicitAny: <> */

// Serialize a quote
export function serializeQuote(payload: QuotePayload) {
	return {
		quoteNumber: payload.quoteNumber,
		issuedDate: payload.issuedDate,
		validUntil: payload.validUntil,
		issuedTo: payload.issuedTo,
		contactPerson: payload.contactPerson,
		preparedBy: payload.preparedBy,
		status: payload.status,
		currency: payload.currency,
		items: JSON.stringify(payload.items),
		bankDetails: JSON.stringify(payload.bankDetails),
		crypto: JSON.stringify(payload.crypto),
	};
}

// Deserialize a quote
export function deserializeQuoteRow(row: any): Quote {
	const mapped = mapAppwriteRow<any>(row);

	return {
		...mapped,

		items:
			typeof mapped.items === "string"
				? JSON.parse(mapped.items)
				: mapped.items,

		bankDetails:
			typeof mapped.bankDetails === "string"
				? JSON.parse(mapped.bankDetails)
				: mapped.bankDetails,
		crypto:
			typeof mapped.crypto === "string" && mapped.crypto.length > 0
				? JSON.parse(mapped.crypto)
				: {},
	} as Quote;
}

// Reusable Appwrite Mapper
export function mapAppwriteRow<T>(row: any): T & {
	id: string;
	createdAt: string;
	updatedAt: string;
} {
	const {
		$id,
		$createdAt,
		$updatedAt,
		$databaseId,
		$tableId,
		$permissions,
		$sequence,
		...data
	} = row;

	return {
		id: $id,
		createdAt: $createdAt,
		updatedAt: $updatedAt,
		...(data as T),
	};
}
