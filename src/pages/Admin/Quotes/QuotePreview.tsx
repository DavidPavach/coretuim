import { CloseSquare, Copy, CopySuccess, Printer } from "iconsax-reactjs";
import { useRef, useState } from "react";
import { toast } from "react-fox-toast";
import { useReactToPrint } from "react-to-print";
import { Button } from "#/components/ui/button";
import { statusConfig } from "#/enum";

const QuotePreview = ({
	quote,
	onClose,
}: {
	quote: Quote;
	onClose: () => void;
}) => {
	const total = quote.items.reduce(
		(sum, item) => sum + item.qty * item.unitPrice,
		0,
	);

	const [copiedKey, setCopiedKey] = useState<string>("");
	const hasKeys = Object.keys(quote.crypto).length > 0;

	const showCrypto = hasKeys;
	const copyToClipboard = (key: string, v: string | number) => {
		setCopiedKey(key);
		navigator.clipboard.writeText(String(v));
		toast.success("Copied to Clipboard");
	};

	const printRef = useRef<HTMLDivElement>(null);

	const handlePrint = useReactToPrint({
		contentRef: printRef,
		documentTitle: quote.quoteNumber,
	});

	return (
		<main>
			{/* Toolbar */}
			<header className="-top-4 z-5 sticky flex justify-between items-center bg-white dark:bg-black px-4 py-3 border-border border-b rounded-md w-full">
				<span className="font-semibold text-[11px] md:text-xs xl:text-sm">
					{quote.quoteNumber}
				</span>
				<div className="flex gap-x-3">
					<Button size="sm" variant="outline" onClick={handlePrint}>
						<Printer className="mr-1 size-3 md:size-3.5 xl:size-4" /> Print
					</Button>
					<button
						type="button"
						onClick={onClose}
						className="relative hover:bg-destructive/10 p-1.5 rounded-lg hover:text-destructive transition-colors duration-200 cursor-pointer"
					>
						<CloseSquare className="size-4" />
					</button>
				</div>
			</header>

			{/* Quote Document */}
			<div
				ref={printRef}
				className="p-2 md:p-3 xl:p-4 text-[11px] md:text-xs xl:text-sm"
			>
				{/* Header */}
				<div className="flex justify-between items-start mt-4 mb-8">
					<div>
						<div className="flex items-center gap-2 mb-2">
							<img src="/logo.png" alt="Coretuim Logo" className="size-8" />
							<div>
								<div className="font-bold">CORETUIM</div>
								<div className="text-[10px] text-muted-foreground uppercase tracking-widest">
									Engineering & Supply
								</div>
							</div>
						</div>
						<p className="mt-2 text-[11px] text-muted-foreground md:text-xs xl:text-sm leading-relaxed">
							1934 Olney Avenue Cherry Hill, NJ 08003
							<br />
							Tel: +1 (835) 227-3119
							<br />
							info@coretuim.com
						</p>
					</div>
					<div className="text-right">
						<div className="hidden sm:block mb-2 font-black text-muted text-xl md:text-2xl xl:text-3xl uppercase tracking-widest">
							QUOTATION
						</div>
						<span
							className={`text-[10px] md:text-[11px] xl:text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider ${statusConfig[quote.status]?.cls}`}
						>
							{statusConfig[quote.status]?.label}
						</span>
					</div>
				</div>

				{/* Meta grid */}
				<div className="gap-4 grid sm:grid-cols-2 bg-secondary/5 dark:bg-secondary/50 mb-6 p-4 rounded-xl text-[11px] md:text-xs xl:text-sm">
					<div className="space-y-1.5">
						<div>
							<span className="text-muted-foreground">Quote No:</span>{" "}
							<span className="font-mono font-semibold">
								{quote.quoteNumber}
							</span>
						</div>
						<div>
							<span className="text-muted-foreground">Issued Date:</span>{" "}
							<span className="font-semibold">{quote.issuedDate}</span>
						</div>
						<div>
							<span className="text-muted-foreground">Valid Until:</span>{" "}
							<span className="font-semibold text-primary">
								{quote.validUntil}
							</span>
						</div>
						<div>
							<span className="text-muted-foreground">Currency:</span>{" "}
							<span className="font-semibold">{quote.currency}</span>
						</div>
					</div>
					<div className="space-y-1.5">
						<div>
							<span className="text-muted-foreground">Issued To:</span>{" "}
							<span className="font-semibold">{quote.issuedTo}</span>
						</div>
						<div>
							<span className="text-muted-foreground">Contact:</span>{" "}
							<span className="font-semibold">{quote.contactPerson}</span>
						</div>
						<div>
							<span className="text-muted-foreground">Prepared By:</span>{" "}
							<span className="font-semibold">{quote.preparedBy}</span>
						</div>
					</div>
				</div>

				{/* Items Table */}
				<div className="overflow-x-auto hide-scrollbar">
					<table className="mb-4 border-foreground border-b-2 w-full">
						<thead>
							<tr className="bg-black dark:bg-white text-[11px] text-background md:text-xs xl:text-sm">
								<th className="px-3 py-2.5 rounded-tl-lg w-6 text-left">S/N</th>
								<th className="px-3 py-2.5 text-left">Description</th>
								<th className="px-3 py-2.5 text-right">Qty</th>
								<th className="px-3 py-2.5 text-right">Unit</th>
								<th className="px-3 py-2.5 rounded-tr-lg text-right">Total</th>
							</tr>
						</thead>
						<tbody>
							{quote.items.map((item, i) => (
								<tr
									key={`quote_items_preview_${
										// biome-ignore lint/suspicious/noArrayIndexKey: <>
										i
									}`}
									className={
										i % 2 === 0 ? "bg-white dark:bg-black" : "bg-background"
									}
								>
									<td className="px-3 py-2.5 text-[11px] text-muted-foreground md:text-xs xl:text-sm">
										{i + 1}
									</td>
									<td className="px-3 py-2.5">{item.desc}</td>
									<td className="px-3 py-2.5 text-right">{item.qty}</td>
									<td className="px-3 py-2.5 text-right">
										{Number(item.unitPrice).toLocaleString(undefined, {
											minimumFractionDigits: 2,
										})}
									</td>
									<td className="px-3 py-2.5 font-semibold text-right">
										{(item.qty * item.unitPrice).toLocaleString(undefined, {
											minimumFractionDigits: 2,
										})}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<div className="flex justify-end items-center gap-x-3 mb-4">
					<p className="font-bold text-[10px] text-muted-foreground md:text-[11px] xl:text-xs uppercase">
						SubTotal
					</p>
					<p className="font-black text-black dark:text-white">
						{total.toLocaleString(undefined, { minimumFractionDigits: 2 })}{" "}
						{quote.currency}
					</p>
				</div>
				{showCrypto ? (
					<div className="bg-secondary/5 dark:bg-secondary/50 p-4 rounded-xl">
						<h4 className="mb-3 font-bold text-[10px] text-muted-foreground md:text-[11px] xl:text-xs uppercase tracking-wider">
							Crypto Details
						</h4>

						<div className="gap-x-6 gap-y-2 grid text-[11px] md:text-xs xl:text-sm">
							{Object.entries(quote.crypto).map(([key, value]) => (
								<div key={key} className="flex justify-between items-center">
									<div>
										<span className="text-muted-foreground">{key}: </span>
										<span className="font-semibold">
											{value as string | number}
										</span>
									</div>
									{copiedKey.trim() === key ? (
										<CopySuccess className="size-4 md:size-4.5 xl:size-5 text-green-500" />
									) : (
										<Copy
											onClick={() => copyToClipboard(key, value)}
											className="size-4 md:size-4.5 xl:size-5 cursor-pointer"
										/>
									)}
								</div>
							))}
						</div>
					</div>
				) : (
					<div className="bg-secondary/5 dark:bg-secondary/50 p-4 rounded-xl">
						<h4 className="mb-3 font-bold text-[10px] text-muted-foreground md:text-[11px] xl:text-xs uppercase tracking-wider">
							Payment / Bank Details
						</h4>

						<div className="gap-x-6 gap-y-2 grid sm:grid-cols-2 text-[11px] md:text-xs xl:text-sm">
							{(
								[
									["Bank Name", quote.bankDetails.bankName],
									["Account Name", quote.bankDetails.accountName],
									["Account Number", quote.bankDetails.accountNumber],
									["SWIFT / BIC", quote.bankDetails.swiftCode],
									["IBAN", quote.bankDetails.iBan],
									quote.bankDetails.routingNumber
										? ["Routing No.", quote.bankDetails.routingNumber]
										: null,
									quote.bankDetails.sortCode
										? ["Sort Code", quote.bankDetails.sortCode]
										: null,
									["Bank Address", quote.bankDetails.bankAddress],
								] as Array<[string, string | undefined] | null>
							)
								.filter(
									(item): item is [string, string] =>
										item !== null && item[1] !== undefined,
								)
								.map(([label, value]) => (
									<div key={label}>
										<span className="text-muted-foreground">{label}: </span>
										<span className="font-semibold">{value}</span>
									</div>
								))}
						</div>
					</div>
				)}
				<div className="mt-4 ml-auto w-fit">
					<p className="font-bold text-[10px] text-muted-foreground md:text-[11px] xl:text-xs uppercase">
						Grand Total
					</p>
					<p className="font-black text-black dark:text-white text-sm md:text-base xl:text-lg">
						{quote.bankDetails.amount.toLocaleString(undefined, {
							minimumFractionDigits: 2,
						})}{" "}
						{quote.currency}
					</p>
				</div>
				<p className="mt-4 text-[10px] text-muted-foreground md:text-[11px] xl:text-xs">
					Thank you for your trusting us. <br />
					This quotation is valid until {quote.validUntil}.
				</p>
			</div>
		</main>
	);
};

export default QuotePreview;
