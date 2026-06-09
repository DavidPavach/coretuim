import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
	ArrowSquareRight,
	Clock,
	DocumentText,
	MessageSquare,
	MessageText,
	TrendUp,
} from "iconsax-reactjs";
import AdminError from "#/components/AdminError";
import AdminLoader from "#/components/AdminLoader";
import { useAllContacts, useAllQuotes } from "#/services/queries";

const Index = () => {
	const {
		data: quoteData,
		isLoading: quoteLoading,
		isError: quoteError,
		refetch: quoteRefetch,
	} = useAllQuotes();
	const {
		data: contactData,
		isLoading: contactLoading,
		isError: contactError,
		refetch: contactRefetch,
	} = useAllContacts();

	const isLoading = quoteLoading || contactLoading;
	const isError = quoteError || contactError;

	const refetch = () => {
		quoteRefetch();
		contactRefetch();
	};

	if (isLoading) return <AdminLoader />;

	if (isError)
		return (
			<AdminError
				message="Failed to Load your Dashboard, Kindly press the button to reload."
				onRetry={refetch}
			/>
		);

	const totalQuotes = quoteData?.total || 0;
	const quotes: Quote[] = quoteData?.rows || [];

	const totalContacts = contactData?.total || 0;
	const contacts: Contact[] = contactData?.rows || [];

	const newContacts = contacts.filter(
		(c) => c.createdAt === new Date().toISOString().split("T")[0],
	).length;
	const totalQuoteValue = quotes.reduce(
		(sum, q) => sum + q.bankDetails.amount,
		0,
	);

	// Stats
	const stats = [
		{
			icon: MessageSquare,
			label: "Total Contacts",
			value: totalContacts,
			sub: `${newContacts} new`,
			color: "text-blue-500",
			bg: "bg-blue-500/10",
		},
		{
			icon: DocumentText,
			label: "Total Quotes",
			value: totalQuotes,
			sub: `${quotes.filter((q) => q.status === "accepted").length} accepted`,
			color: "text-green-500",
			bg: "bg-green-500/10",
		},
		{
			icon: TrendUp,
			label: "Quote Pipeline",
			value: `$${(totalQuoteValue / 1000).toFixed(0)}K`,
			sub: "total value",
			color: "text-primary",
			bg: "bg-primary/10",
		},
		{
			icon: Clock,
			label: "Pending Replies",
			value: newContacts,
			sub: "awaiting response",
			color: "text-destructive",
			bg: "bg-destructive/10",
		},
	];
	return (
		<main>
			<header className="mb-8">
				<h1 className="font-heading font-black text-xl md:text-2xl xl:text-3xl">
					Dashboard
				</h1>
				<p className="mt-1 text-[11px] text-muted-foreground md:text-xs xl:text-sm">
					Welcome back — here's what's happening today.
				</p>
			</header>
			{/* Stats */}
			<div className="gap-4 grid grid-cols-2 lg:grid-cols-4 mb-8">
				{stats.map((s, i) => (
					<motion.div
						key={`stats_dashboard_${
							// biome-ignore lint/suspicious/noArrayIndexKey: <>
							i
						}`}
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.08 }}
						className="bg-card p-5 border border-border/50 rounded-2xl"
					>
						<div
							className={`size-8 md:size-9 xl:size-10 rounded-md ${s.bg} flex items-center justify-center mb-3`}
						>
							<s.icon className={`size-4 md:size-4.5 xl:size-5 ${s.color}`} />
						</div>
						<div className="font-heading font-black text-lg md:text-xl xl:text-2xl">
							{s.value}
						</div>
						<div className="font-medium text-[11px] md:text-xs xl:text-sm">
							{s.label}
						</div>
						<div className="mt-0.5 text-[10px] text-muted-foreground md:text-[11px] xl:text-xs">
							{s.sub}
						</div>
					</motion.div>
				))}
			</div>
			<div className="gap-6 grid lg:grid-cols-2">
				{/* Recent Contacts */}
				<div className="bg-card p-3 md:p-4 xl:p-5 border border-border/50 rounded-2xl">
					<div className="flex justify-between items-center mb-4">
						<h2 className="font-heading font-bold">Recent Contacts</h2>
						<Link
							to="/contacts"
							className="flex items-center gap-1 hover:gap-2 font-semibold text-[11px] text-primary md:text-xs xl:text-sm transition-all"
						>
							View all{" "}
							<ArrowSquareRight className="size-3 md:size-3.5 xl:size-4" />
						</Link>
					</div>
					<div className="space-y-3">
						{contacts.length === 0 ? (
							<div className="flex flex-col justify-center items-center py-10 text-center">
								<div className="flex justify-center items-center bg-muted mb-3 rounded-full size-14">
									<MessageText
										variant="Bulk"
										className="size-7 text-muted-foreground"
									/>
								</div>

								<h3 className="font-semibold text-sm md:text-base xl:text-lg">
									No Contacts Found
								</h3>

								<p className="mt-1 max-w-sm text-[11px] text-muted-foreground md:text-xs xl:text-sm">
									No contact inquiries have been received yet. New messages from
									visitors will appear here.
								</p>
							</div>
						) : (
							contacts.slice(0, 4).map((c) => (
								<div
									key={c.id}
									className="flex items-start gap-3 hover:bg-muted/50 p-3 rounded-xl transition-colors"
								>
									<div className="flex justify-center items-center bg-primary/10 rounded-full size-6 md:size-7 xl:size-8 font-bold text-[11px] text-primary md:text-xs xl:text-sm shrink-0">
										{c.name.charAt(0)}
									</div>

									<div className="flex-1 min-w-0">
										<span className="font-medium text-[11px] md:text-xs xl:text-sm truncate">
											{c.name}
										</span>

										<p className="text-[10px] text-muted-foreground md:text-[11px] xl:text-xs truncate">
											{c.company} · {c.subject}
										</p>
									</div>

									<span className="text-[9px] text-muted-foreground md:text-[10px] xl:text-[11px] whitespace-nowrap">
										{new Date(c.createdAt).toLocaleDateString()}
									</span>
								</div>
							))
						)}
					</div>
				</div>

				{/* Recent Quotes */}
				<div className="bg-card p-5 border border-border/50 rounded-2xl">
					<div className="flex justify-between items-center mb-4">
						<h2 className="font-heading font-bold text-foreground">
							Recent Quotes
						</h2>
						<Link
							to="/quotes"
							className="flex items-center gap-1 hover:gap-2 font-semibold text-[11px] text-primary md:text-xs xl:text-sm transition-all"
						>
							View all{" "}
							<ArrowSquareRight className="size-3 md:size-3.5 xl:size-4" />
						</Link>
					</div>
					<div className="space-y-3">
						{quotes.length === 0 ? (
							<div className="flex flex-col justify-center items-center py-10 text-center">
								<div className="flex justify-center items-center bg-muted mb-3 rounded-full size-14">
									<DocumentText
										variant="Bulk"
										className="size-7 text-muted-foreground"
									/>
								</div>

								<h3 className="font-semibold text-sm md:text-base xl:text-lg">
									No Quotes Found
								</h3>

								<p className="mt-1 max-w-sm text-[11px] text-muted-foreground md:text-xs xl:text-sm">
									There are currently no quotes available. Newly created quotes
									will appear here.
								</p>
							</div>
						) : (
							quotes.slice(0, 4).map((q) => (
								<div
									key={q.id}
									className="flex items-center gap-3 hover:bg-muted/50 p-3 rounded-xl transition-colors"
								>
									<div className="flex-1 min-w-0">
										<div className="font-medium text-[11px] md:text-xs xl:text-sm">
											{q.quoteNumber}
										</div>

										<p className="text-[10px] text-muted-foreground md:text-[11px] xl:text-xs">
											{q.issuedTo} · {q.contactPerson}
										</p>
									</div>

									<div className="text-right shrink-0">
										<div className="font-bold text-[11px] md:text-xs xl:text-sm">
											{q.currency} {q.bankDetails.amount.toLocaleString()}
										</div>

										<span
											className={`text-[9px] md:text-[10px] xl:text-[11px] font-bold px-2 py-0.5 rounded-full ${
												q.status === "active"
													? "bg-green-500/10 text-green-600"
													: q.status === "paid"
														? "bg-blue-500/10 text-blue-600"
														: q.status === "paused"
															? "bg-yellow-500/10 text-yellow-600"
															: "bg-muted text-muted-foreground"
											}`}
										>
											{q.status}
										</span>
									</div>
								</div>
							))
						)}
					</div>
				</div>
			</div>
		</main>
	);
};

export default Index;
