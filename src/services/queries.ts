import { useQuery } from "@tanstack/react-query";

// APIs
import {
	getContactsFn,
	getQuoteByNumberFn,
	getQuotesFn,
} from "../server/appwrite.functions";

// Get a Quote
export function useQuote(quoteNumber: string) {
	return useQuery({
		queryKey: ["quote", quoteNumber],
		queryFn: () => getQuoteByNumberFn({ data: { quoteNumber } }),
		enabled: quoteNumber.length >= 10,
	});
}

// Admin

// Get Quotes
export function useAllQuotes() {
	return useQuery({
		queryKey: ["quotes"],
		queryFn: () => getQuotesFn(),
	});
}

// Get Quotes
export function useAllContacts() {
	return useQuery({
		queryKey: ["contacts"],
		queryFn: () => getContactsFn(),
	});
}
