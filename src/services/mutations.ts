import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
	createContactFn,
	createQuoteFn,
	deleteContactFn,
	deleteQuoteFn,
	updateQuoteFn,
} from "#/server/appwrite.functions";

export const useCreateContact = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createContactFn,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["contacts"],
			});
		},
	});
};

// Admin

// Delete Contact
export const useDeleteContact = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteContactFn,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["contacts"],
			});
		},
	});
};

// Create Quote
export const useCreateQuote = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createQuoteFn,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["quotes"],
			});
		},
	});
};

// Update Quote
export const useUpdateQuote = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: updateQuoteFn,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["quotes"],
			});
		},
	});
};

// Delete Quote
export const useDeleteQuote = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteQuoteFn,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["quotes"],
			});
		},
	});
};
