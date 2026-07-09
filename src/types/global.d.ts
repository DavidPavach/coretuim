declare type BankDetails = {
	bankName: string;
	accountName: string;
	accountNumber: string;
	amount: number;
	routingNumber?: string;
	swiftCode?: string;
	iBan?: string;
	sortCode?: string;
	bankAddress?: string;
};

declare type QuoteItem = {
	desc: string;
	qty: number;
	unitPrice: number;
};

declare type QuotePayload = {
	quoteNumber: string;
	issuedDate: string;
	validUntil: string;
	issuedTo: string;
	contactPerson: string;
	preparedBy: string;
	status: string;
	currency: string;
	items: QuoteItem[];
	bankDetails: BankDetails;
	crypto: Record<string, string | number>;
};

declare type ContactPayload = {
	name: string;
	email: string;
	phone: string;
	company: string;
	subject: string;
	message: string;
};

declare type Quote = QuotePayload & {
	id: string;
	createdAt: string;
	updatedAt: string;
};

declare type Contact = ContactPayload & {
	id: string;
	createdAt: string;
	updatedAt: string;
};
