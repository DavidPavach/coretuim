import { AddSquare, Trash } from "iconsax-reactjs";
import { Loader } from "lucide-react";
import { useState } from "react";
import { toast } from "react-fox-toast";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "#/components/ui/select";
import { useCreateQuote, useUpdateQuote } from "#/services/mutations";
import KeyValuePairEditor from "./KeyValueEditor";

const emptyItem = { desc: "", qty: 1, unitPrice: 1 };
const defaultForm = {
	quoteNumber: `COR-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 900) + 100)}`,
	issuedDate: new Date().toISOString().split("T")[0],
	validUntil: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
	issuedTo: "",
	contactPerson: "",
	preparedBy: "",
	status: "draft",
	currency: "USD",
	items: [{ ...emptyItem }],
	bankDetails: {
		bankName: "Emirates NBD",
		accountName: "Petro Equip FZE",
		accountNumber: "1234567890",
		swiftCode: "EBILAEAD",
		iBan: "AE070331234567890123456",
		bankAddress: "Dubai International Financial Centre, Dubai, UAE",
		routingNumber: "",
		sortCode: "",
		amount: 0,
	},
	crypto: {},
};

function Field({
	label,
	children,
}: {
	label: string;
	children: React.ReactNode;
}) {
	return (
		<div>
			<label
				htmlFor={label}
				className="block mb-1.5 font-semibold text-[11px] md:text-xs xl:text-sm cursor-pointer"
			>
				{label}
			</label>
			{children}
		</div>
	);
}

const QuoteForm = ({
	quote,
	onClose,
}: {
	quote?: Quote;
	onClose: () => void;
}) => {
	const [form, setForm] = useState<QuotePayload>(
		quote ? { ...quote } : { ...defaultForm },
	);
	const set = (key: string, value: string | number) =>
		setForm((prev) => ({ ...prev, [key]: value }));

	const setBank = (key: string, value: string | number) =>
		setForm((prev: QuotePayload) => ({
			...prev,
			bankDetails: {
				...prev.bankDetails,
				[key]: value,
			},
		}));

	const setItem = (i: number, key: string, value: string | number) => {
		const items = [...form.items];
		items[i] = {
			...items[i],
			[key]: key === "qty" || key === "unitPrice" ? Number(value) : value,
		};
		setForm((prev) => ({ ...prev, items }));
	};

	const addItem = () =>
		setForm((prev) => ({ ...prev, items: [...prev.items, { ...emptyItem }] }));

	const removeItem = (i: number): void =>
		setForm((prev) => ({
			...prev,
			items: prev.items.filter((_, idx) => idx !== i),
		}));

	const total = form.items.reduce(
		(sum, item) => sum + item.qty * item.unitPrice,
		0,
	);

	const setCrypto = (crypto: QuotePayload["crypto"]) =>
		setForm((prev) => ({
			...prev,
			crypto,
		}));

	const updateQuoteMutation = useUpdateQuote();
	const createQuoteMutation = useCreateQuote();
	const handleSubmit = (e: React.SubmitEvent) => {
		e.preventDefault();
		const proceed = confirm(
			quote ? "Save changes to this quote?" : "Create new quote?",
		);
		if (!proceed) return toast.error("Action cancelled");
		const payload: QuotePayload = {
			quoteNumber: form.quoteNumber,
			issuedDate: form.issuedDate,
			validUntil: form.validUntil,
			issuedTo: form.issuedTo,
			contactPerson: form.contactPerson,
			preparedBy: form.preparedBy,
			status: form.status,
			currency: form.currency,
			items: form.items,
			bankDetails: form.bankDetails,
			crypto: form.crypto,
		};

		if (quote) {
			updateQuoteMutation.mutate(
				{ data: { id: quote.id, updates: payload } },
				{
					onSuccess: () => {
						toast.success("Quote updated successfully");
						onClose();
					},
					onError: (error) => {
						const message =
							error.message || "Quote Update Failed, Please Try Again.";
						toast.error(message);
					},
				},
			);
		} else {
			createQuoteMutation.mutate(
				{ data: payload },
				{
					onSuccess: () => {
						toast.success("Quote created successfully");
						onClose();
					},
					onError: (error) => {
						const message =
							error.message || "Quote Created Failed, Please Try Again.";
						toast.error(message);
					},
				},
			);
		}
	};
	return (
		<main>
			<form onSubmit={handleSubmit} className="space-y-6 p-4 md:p-5 xl:p-6">
				{/* Header Info */}
				<div>
					<h3 className="mb-3 font-bold text-[10px] text-muted-foreground md:text-[11px] xl:text-xs uppercase tracking-wider">
						Quote Details
					</h3>
					<div className="gap-4 grid sm:grid-cols-2">
						<Field label="Quote Number">
							<Input
								value={form.quoteNumber}
								onChange={(e) => set("quoteNumber", e.target.value)}
								className="bg-muted h-10"
								required
							/>
						</Field>
						<Field label="Status">
							<Select
								value={form.status}
								onValueChange={(v) => set("status", v)}
							>
								<SelectTrigger className="bg-muted w-full h-10 capitalize">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									{["draft", "paid", "active", "pending"].map((s) => (
										<SelectItem key={s} value={s} className="capitalize">
											{s}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</Field>
						<Field label="Issued Date">
							<Input
								type="date"
								value={form.issuedDate}
								onChange={(e) => set("issuedDate", e.target.value)}
								className="bg-muted h-10"
								required
							/>
						</Field>
						<Field label="Valid Until">
							<Input
								type="date"
								value={form.validUntil}
								onChange={(e) => set("validUntil", e.target.value)}
								className="bg-muted h-10"
								required
							/>
						</Field>
						<Field label="Issued To (Company)">
							<Input
								value={form.issuedTo}
								onChange={(e) => set("issuedTo", e.target.value)}
								placeholder="Client company name"
								className="bg-muted h-10"
								required
							/>
						</Field>
						<Field label="Contact Person">
							<Input
								value={form.contactPerson}
								onChange={(e) => set("contactPerson", e.target.value)}
								placeholder="Client contact name"
								className="bg-muted h-10"
								required
							/>
						</Field>
						<Field label="Prepared By">
							<Input
								value={form.preparedBy}
								onChange={(e) => set("preparedBy", e.target.value)}
								placeholder="Your name"
								className="bg-muted h-10"
								required
							/>
						</Field>
						<Field label="Currency">
							<div className="space-y-2">
								<Input
									type="text"
									value={form.currency}
									onChange={(e) =>
										set("currency", e.target.value.toUpperCase())
									}
									placeholder="Enter currency (e.g. USD, CAD, EUR)"
									className="bg-muted px-3 py-2 rounded-md w-full h-10"
								/>

								<div className="flex flex-wrap gap-2">
									{["USD", "EUR", "GBP", "AED", "SAR"].map((currency) => (
										<button
											key={currency}
											type="button"
											onClick={() => set("currency", currency)}
											className={`px-3 py-1 rounded-md text-[11px] cursor-pointer md:text-xs xl:text-sm transition-colors ${
												form.currency === currency
													? "bg-primary text-primary-foreground"
													: "bg-muted hover:bg-muted/80"
											}`}
										>
											{currency}
										</button>
									))}
								</div>
							</div>
						</Field>
					</div>
				</div>

				{/* Line Items */}
				<div>
					<div className="flex justify-between items-center mb-3">
						<h3 className="font-bold text-[10px] text-muted-foreground md:text-[11px] xl:text-xs uppercase tracking-wider">
							Line Items
						</h3>
						<button
							type="button"
							onClick={addItem}
							className="flex items-center gap-1 font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs hover:underline cursor-pointer"
						>
							<AddSquare className="size-3 md:size-3.5 xl:size-4" /> Add Item
						</button>
					</div>
					<div className="space-y-2">
						<div className="gap-2 grid grid-cols-12 px-1 font-semibold text-[10px] text-muted-foreground md:text-[11px] xl:text-xs">
							<span className="col-span-6">Description</span>
							<span className="col-span-2">Qty</span>
							<span className="col-span-3">Unit Price</span>
							<span className="col-span-1" />
						</div>
						{form.items.map((item, i) => (
							<div
								key={`form_items_${
									// biome-ignore lint/suspicious/noArrayIndexKey: <>
									i
								}`}
								className="items-center gap-2 grid grid-cols-12"
							>
								<Input
									value={item.desc}
									onChange={(e) => setItem(i, "desc", e.target.value)}
									placeholder="Item description"
									className="col-span-5 bg-muted h-9"
									required
								/>
								<Input
									type="number"
									min={1}
									value={item.qty}
									onChange={(e) => setItem(i, "qty", e.target.value)}
									className="col-span-3 bg-muted min-w-12 h-9"
									required
								/>
								<Input
									type="number"
									min={1}
									value={item.unitPrice}
									onChange={(e) => setItem(i, "unitPrice", e.target.value)}
									className="col-span-3 bg-muted min-w-12 h-9"
									required
								/>
								<button
									type="button"
									onClick={() => removeItem(i)}
									disabled={form.items.length === 1}
									className="flex justify-center col-span-1 hover:bg-destructive/10 disabled:opacity-30 p-1.5 rounded-lg text-muted-foreground hover:text-destructive transition-colors disabled:cursor-not-allowed"
								>
									<Trash className="size-4 md:size-4.5 xl:size-5 cursor-pointer shrink-0" />
								</button>
							</div>
						))}
						<div className="flex justify-end pt-2 border-border/50 border-t">
							<div className="text-right">
								<span className="text-muted-foreground text-xs">Total: </span>
								<span className="ml-1 font-heading font-black text-sm md:text-base xl:text-lg">
									{form.currency}{" "}
									{total.toLocaleString(undefined, {
										minimumFractionDigits: 2,
									})}
								</span>
							</div>
						</div>
					</div>
				</div>

				{/* Bank Details */}
				<div>
					<h3 className="mb-3 font-bold text-[10px] text-muted-foreground md:text-[11px] xl:text-xs uppercase tracking-wider">
						Bank Details
					</h3>
					<div className="gap-4 grid sm:grid-cols-2">
						<Field label="Bank Name">
							<Input
								value={form.bankDetails.bankName}
								onChange={(e) => setBank("bankName", e.target.value)}
								className="bg-muted h-10"
							/>
						</Field>
						<Field label="Account Name">
							<Input
								value={form.bankDetails.accountName}
								onChange={(e) => setBank("accountName", e.target.value)}
								className="bg-muted h-10"
							/>
						</Field>
						<Field label="Account Number">
							<Input
								value={form.bankDetails.accountNumber}
								onChange={(e) => setBank("accountNumber", e.target.value)}
								className="bg-muted h-10"
							/>
						</Field>
						<Field label="SWIFT / BIC Code">
							<Input
								value={form.bankDetails.swiftCode}
								onChange={(e) => setBank("swiftCode", e.target.value)}
								className="bg-muted h-10"
							/>
						</Field>
						<Field label="IBAN">
							<Input
								value={form.bankDetails.iBan}
								onChange={(e) => setBank("iBan", e.target.value)}
								className="bg-muted h-10"
							/>
						</Field>
						<Field label="Routing Number (optional)">
							<Input
								value={form.bankDetails.routingNumber}
								onChange={(e) => setBank("routingNumber", e.target.value)}
								className="bg-muted h-10"
							/>
						</Field>
						<Field label="Sort Code (optional)">
							<Input
								value={form.bankDetails.sortCode}
								onChange={(e) => setBank("sortCode", e.target.value)}
								className="bg-muted h-10"
							/>
						</Field>
						<Field label="Bank Address">
							<Input
								value={form.bankDetails.bankAddress}
								onChange={(e) => setBank("bankAddress", e.target.value)}
								className="bg-muted h-10"
							/>
						</Field>
						<Field label="Amount">
							<Input
								type="number"
								value={form.bankDetails.amount}
								onChange={(e) =>
									setBank("amount", parseInt(e.target.value, 10))
								}
								className="bg-muted h-10"
							/>
						</Field>
					</div>
				</div>

				{/* Crypto Details */}
				<div>
					<h3 className="mb-3 font-bold text-[10px] text-muted-foreground md:text-[11px] xl:text-xs uppercase tracking-wider">
						Bank Details
					</h3>
					<KeyValuePairEditor
						title="Crypto / Wallet Information"
						value={form.crypto}
						onChange={(v) => setCrypto(v)}
					/>
				</div>

				{/* Actions */}
				<div className="flex gap-3 pt-2 border-border/50 border-t">
					<Button
						type="button"
						variant="outline"
						className="flex-1"
						onClick={onClose}
					>
						Cancel
					</Button>
					<Button
						disabled={
							updateQuoteMutation.isPending || createQuoteMutation.isPending
						}
						type="submit"
						className="flex-1 bg-primary text-primary-foreground"
					>
						{updateQuoteMutation.isPending || createQuoteMutation.isPending ? (
							<Loader className="inline size-4 animate-spin" />
						) : null}
						{quote ? "Save Changes" : "Create Quote"}
					</Button>
				</div>
			</form>
		</main>
	);
};

export default QuoteForm;
