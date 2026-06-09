import { CloseSquare, Sms } from "iconsax-reactjs";
import { Button } from "#/components/ui/button";
import { subjectLabels } from "#/enum";

const View = ({
	contact,
	onClose,
}: {
	contact: Contact;
	onClose: () => void;
}) => {
	return (
		<main>
			<div className="flex justify-between items-start mb-5">
				<div>
					<div className="flex items-center gap-2 mb-1">
						<h2 className="font-heading font-bold text-sm md:text-base xl:text-lg">
							{contact.name}
						</h2>
					</div>
					<p className="text-[11px] text-muted-foreground md:text-xs xl:text-sm">
						{contact.company}
					</p>
				</div>
				<button
					type="button"
					onClick={onClose}
					className="hover:bg-destructive/10 p-1.5 rounded-lg hover:text-destructive transition-colors cursor-pointer"
				>
					<CloseSquare className="size-4" />
				</button>
			</div>
			<div className="space-y-3 mb-5">
				{[
					{ label: "Email", value: contact.email },
					{ label: "Phone", value: contact.phone },
					{
						label: "Subject",
						value: subjectLabels[contact.subject] || contact.subject,
					},
					{
						label: "Date",
						value: new Date(contact.createdAt).toLocaleString(),
					},
				].map(({ label, value }) => (
					<div key={label} className="flex gap-3">
						<span className="mt-0.5 w-16 text-[10px] text-muted-foreground md:text-[11px] xl:text-xs shrink-0">
							{label}
						</span>
						<span className="text-[11px] md:text-xs xl:text-sm">{value}</span>
					</div>
				))}
				<div className="flex gap-3">
					<span className="mt-0.5 w-16 text-[10px] text-muted-foreground md:text-[11px] xl:text-xs shrink-0">
						Message
					</span>
					<p className="text-[11px] md:text-xs xl:text-sm leading-relaxed">
						{contact.message}
					</p>
				</div>
			</div>
			<div className="flex gap-2">
				<Button className="flex-1 bg-primary text-primary-foreground" asChild>
					<a href={`mailto:${contact.email}`}>
						<Sms className="mr-2 size-4" /> Reply via Email
					</a>
				</Button>
				<Button variant="outline" onClick={onClose}>
					Close
				</Button>
			</div>
		</main>
	);
};

export default View;
