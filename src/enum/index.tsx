// Quote Status Config
export const statusConfig: Record<string, { cls: string; label: string }> = {
	draft: { cls: "bg-muted text-muted-foreground", label: "Draft" },
	paid: { cls: "bg-blue-500/10 text-blue-600", label: "Paid" },
	active: { cls: "bg-green-500/10 text-green-600", label: "Active" },
	pending: { cls: "bg-yellow-500/10 text-yellow-600", label: "Pending" },
};

// Contact Subject
export const subjectLabels: Record<string, string> = {
	rfq: "RFQ",
	product: "Product",
	technical: "Technical",
	partnership: "Partnership",
	other: "Other",
};
