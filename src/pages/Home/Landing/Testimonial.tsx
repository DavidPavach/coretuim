import { motion } from "framer-motion";
import { QuoteDown, Star1 } from "iconsax-reactjs";

const testimonials = [
	{
		name: "Ahmad Al-Rashid",
		role: "VP Procurement, National Oil Company",
		text: "Their procurement capabilities and commitment to quality have made them our preferred equipment supplier for over a decade. Exceptional service every time.",
	},
	{
		name: "Sarah Mitchell",
		role: "Project Director, EPC International",
		text: "Fast delivery, competitive pricing, and genuine technical expertise. They understand the urgency and complexity of oil & gas projects better than anyone.",
	},
	{
		name: "Dr. Rajesh Kumar",
		role: "Chief Engineer, Petrochemical Corp",
		text: "From valves to complete compression systems, their product quality and after-sales support have been consistently outstanding across multiple projects.",
	},
];

const clients = [
	"ADNOC",
	"Saudi Aramco",
	"Shell",
	"BP",
	"TotalEnergies",
	"Schlumberger",
	"Halliburton",
	"Baker Hughes",
	"Technip FMC",
	"Saipem",
];

export default function Testimonials() {
	return (
		<section className="bg-secondary py-20 md:py-24 xl:py-28">
			<div className="mx-auto px-4 max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="mb-16 text-center"
				>
					<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
						Testimonials
					</span>
					<h2 className="mt-3 font-heading font-black text-secondary-foreground text-3xl md:text-4xl xl:text-5xl leading-tight">
						Trusted by <span className="text-primary">Industry Leaders</span>
					</h2>
				</motion.div>

				<div className="gap-6 grid md:grid-cols-3 mb-20">
					{testimonials.map((t, i) => (
						<motion.div
							key={`testimonial_${
								// biome-ignore lint/suspicious/noArrayIndexKey: <>
								i
							}`}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: i * 0.15 }}
							className="relative bg-secondary-foreground/5 p-4 md:p-5 xl:p-6 border border-white/5 rounded-2xl"
						>
							<QuoteDown className="top-6 right-6 absolute size-8 text-primary/20" />
							<div className="flex gap-1 mb-4">
								{[...Array(5)].map((_, j) => (
									<Star1
										variant="Bold"
										key={`ratings_${
											// biome-ignore lint/suspicious/noArrayIndexKey: <>
											j
										}`}
										className="size-4 text-primary text-primary"
									/>
								))}
							</div>
							<p className="mb-6 text-[11px] text-secondary-foreground/70 md:text-xs xl:text-sm italic leading-relaxed">
								"{t.text}"
							</p>
							<div>
								<div className="font-heading font-bold text-[11px] text-secondary-foreground md:text-xs xl:text-sm">
									{t.name}
								</div>
								<div className="text-[10px] text-secondary-foreground/40 md:text-[11px] xl:text-xs">
									{t.role}
								</div>
							</div>
						</motion.div>
					))}
				</div>

				{/* Client logos */}
				<motion.div
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
					className="pt-12 border-white/10 border-t"
				>
					<p className="mb-8 text-[10px] text-secondary-foreground/40 md:text-[11px] xl:text-xs text-center uppercase tracking-[0.2em]">
						Trusted Partners & Clients
					</p>
					<div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
						{clients.map((client, i) => (
							<span
								key={`clients_${
									// biome-ignore lint/suspicious/noArrayIndexKey: <>
									i
								}`}
								className="font-heading font-bold text-secondary-foreground/30 hover:text-primary text-sm md:text-base xl:text-lg tracking-wider transition-colors cursor-default"
							>
								{client}
							</span>
						))}
					</div>
				</motion.div>
			</div>
		</section>
	);
}
