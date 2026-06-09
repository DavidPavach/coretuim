import { motion } from "framer-motion";
import { ShieldTick } from "iconsax-reactjs";

const certs = [
	{
		name: "ISO 9001:2015",
		body: "Bureau Veritas",
		scope: "Quality Management System",
	},
	{
		name: "API 6A / 6D",
		body: "American Petroleum Institute",
		scope: "Wellhead & Pipeline Valves",
	},
	{
		name: "ASME B31.3",
		body: "American Society of Mech. Engineers",
		scope: "Process Piping Systems",
	},
	{
		name: "CE Marking",
		body: "European Standards Body",
		scope: "Pressure Equipment Directive",
	},
	{
		name: "ATEX / IECEx",
		body: "TÜV Rheinland",
		scope: "Explosive Atmospheres Equipment",
	},
	{
		name: "DNV Approval",
		body: "Det Norske Veritas",
		scope: "Marine & Offshore Products",
	},
	{
		name: "RINA Certification",
		body: "Registro Italiano Navale",
		scope: "Marine Classification",
	},
	{
		name: "ISO 45001:2018",
		body: "SGS International",
		scope: "Health & Safety Management",
	},
];

export default function AboutCertifications() {
	return (
		<section className="bg-muted/40 py-20 md:py-24 xl:py-28">
			<div className="mx-auto px-4 max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="mb-14 text-center"
				>
					<span className="font-semibold text-primary text-xs uppercase tracking-[0.2em]">
						Compliance
					</span>
					<h2 className="mt-3 font-heading font-black text-foreground text-2xl md:text-3xl xl:text-4xl leading-tight">
						Certifications & <span className="text-primary">Standards</span>
					</h2>
					<p className="mx-auto mt-4 max-w-xl text-[11px] text-muted-foreground md:text-xs xl:text-sm">
						Our operations and products adhere to the highest international
						quality, safety, and environmental standards.
					</p>
				</motion.div>

				<div className="gap-4 grid sm:grid-cols-2 lg:grid-cols-4">
					{certs.map((cert, i) => (
						<motion.div
							key={`${
								// biome-ignore lint/suspicious/noArrayIndexKey: <>
								i
							}`}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.06 }}
							className="flex gap-4 bg-card hover:shadow-md p-3 md:p-4 xl:p-5 border border-border/50 hover:border-primary/30 rounded-2xl transition-all"
						>
							<div className="flex justify-center items-center bg-primary/10 rounded-xl size-8 md:size-9 xl:size-10 shrink-0">
								<ShieldTick className="size-4 md:size-4.5 xl:size-5 text-primary" />
							</div>
							<div>
								<h4 className="font-heading font-bold text-[11px] text-foreground md:text-xs xl:text-sm">
									{cert.name}
								</h4>
								<p className="mt-0.5 font-semibold text-[9px] text-primary md:text-[10px] xl:text-[11px]">
									{cert.body}
								</p>
								<p className="mt-1 text-[9px] text-muted-foreground md:text-[10px] xl:text-[11px] leading-relaxed">
									{cert.scope}
								</p>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
