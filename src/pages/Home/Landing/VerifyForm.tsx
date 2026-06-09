import { motion } from "framer-motion";
import { ShieldSecurity } from "iconsax-reactjs";
import { useState } from "react";
import { Overlay } from "#/components/Overlay";
import { Input } from "#/components/ui/input";
import { Skeleton } from "#/components/ui/skeleton";
import QuotePreview from "#/pages/Admin/Quotes/QuotePreview";
import { useQuote } from "#/services/queries";
import QuoteNotFound from "./QuoteError";

const VerifyForm = ({ header = false }: { header?: boolean }) => {
	const [quoteNumber, setQuoteNumber] = useState("");
	const { data, isLoading, isError, refetch } = useQuote(quoteNumber);

	return (
		<motion.div
			initial={{ opacity: 0, x: 40 }}
			whileInView={{ opacity: 1, x: 0 }}
			viewport={{ once: true }}
		>
			{data && (
				<Overlay open={!!data} onClose={() => setQuoteNumber("")}>
					<QuotePreview quote={data} onClose={() => setQuoteNumber("")} />
				</Overlay>
			)}
			{isError && (
				<Overlay open={isError} onClose={() => setQuoteNumber("")}>
					<QuoteNotFound refetch={refetch} />
				</Overlay>
			)}
			{header && (
				<header className="mb-4 text-center">
					<h2 className="mt-3 font-heading font-black text-2xl md:text-3xl xl:text-4xl leading-tight">
						Verify a <span className="text-primary">Quotation</span>
					</h2>
					<p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
						Please enter the quotation number to verify whether the quotation
						originated from us.
					</p>
				</header>
			)}
			<div className="bg-card shadow p-4 md:p-6 xl:p-8 border border-border/50 rounded-3xl">
				<div className="mb-6 text-center">
					<ShieldSecurity className="mx-auto mb-3 size-8 md:size-9 xl:size-10 text-primary" />
					<h3 className="font-heading font-bold text-foreground text-sm md:text-base xl:text-lg">
						Enter Quote Number
					</h3>
					<p className="mt-1 text-[10px] text-muted-foreground md:text-[11px] xl:text-xs">
						e.g. COR-2025-123
					</p>
				</div>

				<Input
					value={quoteNumber}
					onChange={(e) => {
						setQuoteNumber(e.target.value);
					}}
					placeholder="COR-XXXX-XXX"
					className="bg-muted md:p-h-11 border-border h-10 xl:h-12 text-center tracking-wider"
				/>

				{/* Results */}
				{isLoading && (
					<p className="my-4 text-primary animate-pulse">Fetching Quote...</p>
				)}
			</div>
		</motion.div>
	);
};

export default VerifyForm;
