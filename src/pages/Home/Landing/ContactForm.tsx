import { motion } from "framer-motion";
import { Call, Clock, Location, Send2, Sms } from "iconsax-reactjs";
import { AlertCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "react-fox-toast";
import { Label } from "#/components/ui/label";
import { useCreateContact } from "#/services/mutations";
import { cookie, getCookie, setCookie } from "#/utils/cookie";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const contactInfo = [
	{
		icon: Location,
		title: "Head Office",
		lines: ["1934 Olney Avenue Cherry Hill, NJ 08003"],
	},
	{
		icon: Call,
		title: "Phone / Emergency",
		lines: ["+1 (835) 227-3119", "24/7 Hotline: +1 (835) 227-3119"],
	},
	{
		icon: Sms,
		title: "Email",
		lines: ["info@coretuim.com", "sales@coretuim.com"],
	},
	{
		icon: Clock,
		title: "Working Hours",
		lines: ["Sunday – Thursday", "8:00 AM – 6:00 PM GST"],
	},
];

const ContactForm = ({ header = false }: { header?: boolean }) => {
	const contactCookie = getCookie("coretuim_contact");
	const [form, setForm] = useState({
		name: "",
		email: "",
		phone: "",
		company: "",
		subject: "",
		message: "",
	});

	const reset = () => {
		setForm({
			name: "",
			email: "",
			phone: "",
			company: "",
			subject: "",
			message: "",
		});
		setCookie("coretuim_contact", cookie, 1);
	};

	const createContact = useCreateContact();
	const handleSubmit = (e: React.SubmitEvent) => {
		e.preventDefault();
		createContact.mutate(
			{ data: form },
			{
				onSuccess: () => {
					toast.success("Contact Request Was Submitted successfully");
					reset();
				},
				onError: (error) => {
					const message =
						error.message ||
						"Failed to Submit Contact Request, Please Try Again.";
					toast.error(message);
				},
			},
		);
	};

	return (
		<>
			{header && (
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="mb-16 text-center"
				>
					<h2 className="mt-3 font-heading font-black text-2xl md:text-3xl xl:text-4xl leading-tight">
						Request a <span className="text-primary">Quotation</span>
					</h2>
					<p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
						Tell us what you need and our team will provide a competitive quote
						within 24 hours.
					</p>
				</motion.div>
			)}
			<div className="gap-8 grid lg:grid-cols-5">
				{/* Contact info */}
				<div className="space-y-4 lg:col-span-2">
					{contactInfo.map((info, i) => (
						<motion.div
							key={`contact_${
								// biome-ignore lint/suspicious/noArrayIndexKey: <>
								i
							}`}
							initial={{ opacity: 0, x: -20 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.1 }}
							className="flex gap-4 bg-card p-5 border border-border/50 rounded-2xl"
						>
							<div className="flex justify-center items-center bg-primary/10 rounded-xl size-8 md:size-9 xl:size-10 shrink-0">
								<info.icon className="size-4 md:size-4.5 xl:size-5 text-primary" />
							</div>
							<div>
								<h4 className="mb-1 font-heading font-bold text-[11px] text-foreground md:text-xs xl:text-sm">
									{info.title}
								</h4>
								{info.lines.map((line, j) => (
									<p
										key={`info_lines_${
											// biome-ignore lint/suspicious/noArrayIndexKey: <>
											j
										}`}
										className="text-[10px] text-muted-foreground md:text-[11px] xl:text-xs"
									>
										{line}
									</p>
								))}
							</div>
						</motion.div>
					))}

					{/* Emergency */}
					<div className="flex gap-4 bg-destructive/5 p-5 border border-destructive/20 rounded-2xl">
						<div className="flex justify-center items-center bg-destructive/10 rounded-xl size-8 md:size-9 xl:size-10 shrink-0">
							<AlertCircle className="size-4 md:size-4.5 xl:size-5 text-destructive" />
						</div>
						<div>
							<h4 className="mb-1 font-heading font-bold text-[11px] text-foreground md:text-xs xl:text-sm">
								Emergency Support
							</h4>
							<p className="text-[10px] text-muted-foreground md:text-[11px] xl:text-xs">
								Available 24/7 for urgent equipment needs
							</p>
							<p className="mt-1 font-bold text-[11px] text-destructive md:text-xs xl:text-sm">
								+1 (835) 227-3119
							</p>
						</div>
					</div>
				</div>

				{/* Form */}
				<motion.div
					initial={{ opacity: 0, x: 20 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ once: true }}
					className="lg:col-span-3"
				>
					<form
						onSubmit={handleSubmit}
						className="bg-card shadow p-4 md:p-6 xl:p-8 border border-border/50 rounded-2xl"
					>
						<div className="gap-4 grid sm:grid-cols-2 mb-4">
							<div className="space-y-1">
								<Label className="text-[11px] md:text-xs xl:text-sm">
									Full Name <span className="text-destructive">*</span>
								</Label>
								<Input
									value={form.name}
									onChange={(e) => setForm({ ...form, name: e.target.value })}
									required
									placeholder="John Smith"
									className="bg-muted border-border h-9 md:h-10 xl:h-11"
								/>
							</div>
							<div className="space-y-1">
								<Label className="text-[11px] md:text-xs xl:text-sm">
									Email <span className="text-destructive">*</span>
								</Label>
								<Input
									type="email"
									value={form.email}
									onChange={(e) => setForm({ ...form, email: e.target.value })}
									required
									placeholder="john@company.com"
									className="bg-muted border-border h-9 md:h-10 xl:h-11"
								/>
							</div>
							<div className="space-y-1">
								<Label className="text-[11px] md:text-xs xl:text-sm">
									Phone
								</Label>
								<Input
									value={form.phone}
									onChange={(e) => setForm({ ...form, phone: e.target.value })}
									placeholder="+971 50 123 4567"
									className="bg-muted border-border h-9 md:h-10 xl:h-11"
								/>
							</div>
							<div className="space-y-1">
								<Label className="text-[11px] md:text-xs xl:text-sm">
									Company
								</Label>
								<Input
									value={form.company}
									onChange={(e) =>
										setForm({ ...form, company: e.target.value })
									}
									placeholder="Company name"
									className="bg-muted border-border h-9 md:h-10 xl:h-11"
								/>
							</div>
						</div>
						<div className="space-y-1 mb-4">
							<Label className="text-[11px] md:text-xs xl:text-sm">
								Subject <span className="text-destructive">*</span>
							</Label>
							<Select
								value={form.subject}
								onValueChange={(v) => setForm({ ...form, subject: v })}
							>
								<SelectTrigger className="bg-muted py-2 border-border w-full">
									<SelectValue
										className="w-full h-20 text-[11px] md:text-xs xl:text-sm"
										placeholder="Select inquiry type"
									/>
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="rfq">Request for Quotation</SelectItem>
									<SelectItem value="product">Product Inquiry</SelectItem>
									<SelectItem value="technical">Technical Support</SelectItem>
									<SelectItem value="partnership">Partnership</SelectItem>
									<SelectItem value="other">Other</SelectItem>
								</SelectContent>
							</Select>
						</div>
						<div className="mb-6">
							<Label className="text-[11px] md:text-xs xl:text-sm">
								Message <span className="text-destructive">*</span>
							</Label>
							<Textarea
								value={form.message}
								onChange={(e) => setForm({ ...form, message: e.target.value })}
								required
								rows={4}
								placeholder="Describe your requirements, quantities, specifications..."
								className="bg-muted border-border resize-none"
							/>
						</div>

						<Button
							disabled={createContact.isPending || contactCookie !== undefined}
							type="submit"
							size="lg"
							className="bg-primary hover:bg-primary/90 rounded-xl w-full h-12 font-bold text-[11px] text-primary-foreground md:text-xs xl:text-sm"
						>
							<Send2 className="mr-2 size-4 md:size-4.5 xl:size-5" /> Send
							Inquiry
						</Button>
					</form>
					{contactCookie !== undefined && (
						<p className="mt-4 text-destructive capitalize">
							You have a pending contact request, kindly wait for 24 Hours
							before submitting a new one.
						</p>
					)}
				</motion.div>
			</div>
		</>
	);
};

export default ContactForm;
