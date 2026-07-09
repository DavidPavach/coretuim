import {
	AddSquare,
	DocumentText,
	Edit,
	Eye,
	SearchNormal,
	Trash,
} from "iconsax-reactjs";
import { useState } from "react";
import { toast } from "react-fox-toast";
import AdminError from "#/components/AdminError";
import AdminLoader from "#/components/AdminLoader";
import { Overlay } from "#/components/Overlay";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { statusConfig } from "#/enum";
import { useDeleteQuote } from "#/services/mutations";
import { useAllQuotes } from "#/services/queries";
import QuoteForm from "./QuoteForm";
import QuotePreview from "./QuotePreview";

const index = () => {
	const [newForm, setNewForm] = useState<boolean>(false);
	const [search, setSearch] = useState<string>("");
	const [editingQuote, setEditingQuote] = useState<Quote | null>(null);
	const [previewQuote, setPreviewQuote] = useState<Quote | null>(null);

	const deleteQuote = useDeleteQuote();
	const { data, isLoading, isError, refetch } = useAllQuotes();

	if (isLoading) return <AdminLoader />;

	if (isError)
		return (
			<AdminError
				message="Failed to Load your Quotes, Kindly press the button to reload."
				onRetry={refetch}
			/>
		);

	const totalQuotes = data?.total || 0;
	const quotes: Quote[] = data?.rows || [];

	const filtered = quotes.filter(
		(q) =>
			q.quoteNumber.toLowerCase().includes(search.toLowerCase()) ||
			q.issuedTo.toLowerCase().includes(search.toLowerCase()) ||
			q.contactPerson.toLowerCase().includes(search.toLowerCase()),
	);

	// Functions
	const toggleNew = () => setNewForm((prev) => !prev);

	const handleEdit = (quote: Quote) => {
		setEditingQuote(quote);
	};

	const handleDelete = (id: string) => {
		const proceed = confirm(
			"Are you sure you want to delete this quote? This action cannot be undone.",
		);
		if (!proceed) return toast.error("Deletion cancelled.");
		deleteQuote.mutate(
			{ data: { quoteNumber: id } },
			{
				onSuccess: () => {
					toast.success("Quote deleted successfully");
				},
				onError: (error) => {
					const message =
						error.message || "Failed to Delete Quote, Please Try Again.";
					toast.error(message);
				},
			},
		);
	};

	return (
		<>
			{previewQuote && (
				<Overlay
					open={!!previewQuote}
					onClose={() => setPreviewQuote(null)}
					classNames="p-0"
				>
					<QuotePreview
						quote={previewQuote}
						onClose={() => setPreviewQuote(null)}
					/>
				</Overlay>
			)}
			{newForm && (
				<Overlay open={newForm} onClose={toggleNew}>
					<QuoteForm onClose={toggleNew} />
				</Overlay>
			)}
			{editingQuote && (
				<Overlay open={!!editingQuote} onClose={() => setEditingQuote(null)}>
					<QuoteForm
						quote={editingQuote}
						onClose={() => setEditingQuote(null)}
					/>
				</Overlay>
			)}
			<header className="flex justify-between items-center mb-6">
				<div>
					<h1 className="font-heading font-black text-xl md:text-2xl xl:text-3xl">
						Quotes
					</h1>
					<p className="mt-1 text-[11px] text-muted-foreground md:text-xs xl:text-sm">
						{totalQuotes} quotations total
					</p>
				</div>
				<Button
					className="bg-primary text-primary-foreground"
					onClick={() => {
						setEditingQuote(null);
						toggleNew();
					}}
				>
					<AddSquare className="mr-2 size-4 md:size-4.5 xl:size-5" /> New Quote
				</Button>
			</header>

			{/* Search */}
			<div className="relative mb-6">
				<SearchNormal className="top-1/2 left-3 absolute size-4 md:size-4.5 xl:size-5 text-muted-foreground -translate-y-1/2" />
				<Input
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					placeholder="Search quotes…"
					className="pl-9 h-11"
				/>
			</div>

			{/* Table */}
			<div className="bg-card border border-border/50 rounded-2xl overflow-hidden">
				{filtered.length === 0 ? (
					<div className="flex flex-col items-center gap-3 mx-auto py-16 text-center">
						<div className="flex justify-center items-center bg-muted/30 border border-border rounded-xl size-10 md:size-11 xl:size-12">
							<DocumentText className="size-5 md:size-5.5 xl:size-6 text-muted-foreground" />
						</div>

						<p className="font-semibold text-[11px] md:text-xs xl:text-sm">
							No records found
						</p>

						<p className="text-[10px] text-muted-foreground md:text-[11px] xl:text-xs">
							Try adjusting your search or filters
						</p>
					</div>
				) : (
					<div className="overflow-x-auto">
						<table className="w-full">
							<thead>
								<tr className="bg-muted/30 border-border/50 border-b">
									{[
										"Quote No.",
										"Client",
										"Contact Person",
										"Amount",
										"Issued",
										"Valid Until",
										"Status",
										"Actions",
									].map((h) => (
										<th
											key={h}
											className="px-4 py-3 font-bold text-[11px] text-muted-foreground md:text-xs text-sm text-left uppercase tracking-wider whitespace-nowrap"
										>
											{h}
										</th>
									))}
								</tr>
							</thead>

							<tbody>
								{filtered.map((q) => (
									<tr
										key={q.id}
										className="hover:bg-muted/20 border-border/30 border-b text-[11px] md:text-xs xl:text-sm text-nowrap transition-colors"
									>
										<td className="px-4 py-3">
											<div className="flex items-center gap-x-2">
												<DocumentText className="size-4 text-primary" />
												<p className="font-semibold whitespace-nowrap">
													{q.quoteNumber}
												</p>
											</div>
										</td>

										<td className="px-4 py-3 font-medium">{q.issuedTo}</td>

										<td className="px-4 py-3 text-muted-foreground">
											{q.contactPerson}
										</td>

										<td className="px-4 py-3 font-bold">
											{q.currency}{" "}
											{q.bankDetails.amount
												? q.bankDetails.amount.toLocaleString()
												: "0"}
										</td>

										<td className="px-4 py-3 text-[10px] text-muted-foreground md:text-[11px] xl:text-xs whitespace-nowrap">
											{q.issuedDate}
										</td>

										<td className="px-4 py-3 text-[10px] text-muted-foreground md:text-[11px] xl:text-xs whitespace-nowrap">
											{q.validUntil}
										</td>

										<td className="px-4 py-3">
											<span
												className={`text-[10px] md:text-[11px] xl:text-xs font-semibold px-2.5 py-1 rounded-full ${
													statusConfig[q.status]?.cls
												}`}
											>
												{statusConfig[q.status]?.label}
											</span>
										</td>

										<td className="px-4 py-3">
											<div className="flex gap-1">
												<button
													type="button"
													onClick={() => setPreviewQuote(q)}
													className="hover:bg-primary/10 p-1.5 rounded-lg text-muted-foreground hover:text-primary transition-colors cursor-pointer"
													title="Preview"
												>
													<Eye className="size-4" />
												</button>

												<button
													type="button"
													onClick={() => handleEdit(q)}
													className="hover:bg-primary/10 p-1.5 rounded-lg text-muted-foreground hover:text-primary transition-colors cursor-pointer"
													title="Edit"
												>
													<Edit className="size-4" />
												</button>

												<button
													type="button"
													onClick={() => handleDelete(q.id)}
													className="hover:bg-destructive/10 p-1.5 rounded-lg text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
													title="Delete"
												>
													<Trash className="size-4" />
												</button>
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
			</div>
		</>
	);
};

export default index;
