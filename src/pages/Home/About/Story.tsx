import { motion } from "framer-motion";
import { CircleCheckBig } from "lucide-react";

const milestones = [
	{
		year: "1999",
		title: "Founded in United States",
		desc: "Started as a regional equipment supplier serving the Gulf's growing oil & gas sector.",
	},
	{
		year: "2005",
		title: "ISO Certification",
		desc: "Achieved ISO 9001 certification and expanded engineering services division.",
	},
	{
		year: "2010",
		title: "Global Expansion",
		desc: "Opened offices in New Jersey and Singapore, serving clients across 4 continents.",
	},
	{
		year: "2016",
		title: "Offshore Division",
		desc: "Launched dedicated offshore and marine division with DNV-approved products.",
	},
	{
		year: "2021",
		title: "Digital Transformation",
		desc: "Introduced online procurement and digital supply chain management systems.",
	},
	{
		year: "2024",
		title: "Green Energy",
		desc: "Expanded into renewable energy infrastructure, serving solar and wind projects globally.",
	},
];

const highlights = [
	"Over $2 billion in equipment supplied globally",
	"API, ASME, and CE certified product ranges",
	"In-house engineering and fabrication teams",
	"Dedicated expediting and logistics division",
];

export default function AboutStory() {
	return (
		<section className="bg-background py-20 md:py-24 xl:py-28">
			<div className="mx-auto px-4 max-w-7xl">
				<div className="items-start gap-16 grid lg:grid-cols-2">
					{/* Left: Story text */}
					<motion.div
						initial={{ opacity: 0, x: -30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
					>
						<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
							Who We Are
						</span>
						<h2 className="mt-3 mb-6 font-heading font-black text-2xl md:text-3xl xl:text-4xl leading-tight">
							A Legacy of Industrial{" "}
							<span className="text-primary">Excellence</span>
						</h2>
						<div className="space-y-4 mb-8 text-[11px] text-muted-foreground md:text-xs xl:text-sm leading-relaxed">
							<p>
								Petro Equip was founded in 1999 with a singular mission: to be
								the most reliable equipment and engineering partner in the
								energy sector. What began as a small trading operation in Dubai
								has grown into a global force with offices on three continents.
							</p>
							<p>
								Today, we serve over 2,500 clients across upstream, midstream,
								and downstream oil & gas, as well as petrochemical, power,
								marine, and construction industries. Our team of 400+
								professionals brings deep technical expertise, strong
								manufacturer relationships, and a commitment to on-time
								delivery.
							</p>
							<p>
								We don't just supply equipment — we engineer solutions. Our
								in-house technical team provides specification review, vendor
								qualification, inspection services, and full lifecycle support.
							</p>
						</div>

						<ul className="space-y-2.5">
							{highlights.map((h, i) => (
								<li
									key={`highlights__${
										// biome-ignore lint/suspicious/noArrayIndexKey: <>
										i
									}`}
									className="flex items-center gap-3 text-[11px] md:text-xs xl:text-sm"
								>
									<CircleCheckBig className="size-3 md:size-3.5 xl:size-4 text-primary shrink-0" />
									{h}
								</li>
							))}
						</ul>
					</motion.div>

					{/* Right: Timeline */}
					<motion.div
						initial={{ opacity: 0, x: 30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
					>
						<div className="relative space-y-8 pl-6 border-primary/20 border-l-2">
							{milestones.map((m, i) => (
								<motion.div
									key={`milestones__${
										// biome-ignore lint/suspicious/noArrayIndexKey: <>
										i
									}`}
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true }}
									transition={{ delay: i * 0.08 }}
									className="relative"
								>
									<div className="top-1 -left-6.25 absolute bg-primary border-2 border-background rounded-full w-3 h-3" />
									<div className="bg-card p-3 md:p-4 xl:p-5 border border-border/50 hover:border-primary/30 rounded-2xl transition-colors">
										<div className="flex items-center gap-3 mb-2">
											<span className="bg-primary px-2.5 py-1 rounded-full font-bold text-[10px] text-primary-foreground md:text-[11px] xl:text-xs">
												{m.year}
											</span>
											<h4 className="font-heading font-bold text-[11px] md:text-xs xl:text-sm">
												{m.title}
											</h4>
										</div>
										<p className="text-[10px] text-muted-foreground md:text-[11px] xl:text-xs leading-relaxed">
											{m.desc}
										</p>
									</div>
								</motion.div>
							))}
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
}
