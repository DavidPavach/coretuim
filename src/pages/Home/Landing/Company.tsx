import { motion } from "framer-motion";
import { Setting2, ShoppingCart, TruckFast } from "iconsax-reactjs";
import { Factory, Wrench } from "lucide-react";

const services = [
	{
		icon: Wrench,
		title: "Engineering",
		desc: "Comprehensive engineering solutions for complex industrial projects worldwide.",
	},
	{
		icon: ShoppingCart,
		title: "Procurement",
		desc: "Strategic sourcing and procurement from certified global manufacturers.",
	},
	{
		icon: Setting2,
		title: "Oilfield Equipment",
		desc: "Complete range of oilfield tools, parts, and systems for upstream operations.",
	},
	{
		icon: TruckFast,
		title: "Industrial Supply",
		desc: "End-to-end supply chain management with global logistics capabilities.",
	},
	{
		icon: Factory,
		title: "Fabrication Services",
		desc: "Custom fabrication and manufacturing to exact specifications and standards.",
	},
];

export default function CompanyOverview() {
	return (
		<section id="about" className="py-20 md:py-24 xl:py-28">
			<div className="mx-auto px-4 max-w-7xl">
				{/* Split layout */}
				<div className="items-center gap-12 lg:gap-20 grid lg:grid-cols-2 mb-20">
					<motion.div
						initial={{ opacity: 0, x: -40 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.7 }}
					>
						<div className="relative">
							<img
								src="/company.png"
								alt="Engineers inspecting equipment"
								className="shadow rounded-2xl w-full object-cover aspect-[4/3]"
							/>
							<div className="hidden md:block -right-6 -bottom-6 absolute bg-primary shadow p-5 rounded-2xl">
								<div className="font-heading font-black text-primary-foreground text-xl md:text-2xl xl:text-3xl">
									25+
								</div>
								<div className="font-medium text-[11px] text-primary-foreground/70 md:text-xs xl:text-xs">
									Years of Excellence
								</div>
							</div>
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 40 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.7 }}
					>
						<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
							Who We Are
						</span>
						<h2 className="mt-3 mb-6 font-heading font-black text-3xl md:text-4xl xl:text-5xl leading-tight">
							Engineering Excellence,{" "}
							<span className="text-primary">Delivered Globally</span>
						</h2>
						<p className="mb-4 text-muted-foreground leading-relaxed">
							With over 25 years of experience, we are a leading engineering and
							oilfield equipment company specialising in the procurement,
							supply, and distribution of industrial equipment across the oil &
							gas, petrochemical, marine, and energy sectors.
						</p>
						<p className="mb-8 text-muted-foreground leading-relaxed">
							Our comprehensive range of services provides innovative,
							effective, and cost-efficient solutions to our clients' technical
							and management needs across 45+ countries worldwide.
						</p>
						<div className="flex flex-wrap gap-3">
							<div className="bg-primary/10 px-4 py-2 rounded-full font-semibold text-[11px] text-primary md:text-xs xl:text-sm">
								ISO 9001:2015
							</div>
							<div className="bg-primary/10 px-4 py-2 rounded-full font-semibold text-[11px] text-primary md:text-xs xl:text-sm">
								API Licensed
							</div>
							<div className="bg-primary/10 px-4 py-2 rounded-full font-semibold text-[11px] text-primary md:text-xs xl:text-sm">
								ASME Certified
							</div>
						</div>
					</motion.div>
				</div>

				{/* Service cards */}
				<div className="gap-4 grid sm:grid-cols-2 lg:grid-cols-5">
					{services.map((service, i) => (
						<motion.div
							key={`service_${
								// biome-ignore lint/suspicious/noArrayIndexKey: <>
								i
							}`}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: i * 0.1 }}
							className="group bg-card hover:shadow-primary/5 hover:shadow-sm p-6 border border-border/50 hover:border-primary/30 rounded-2xl transition-all duration-300"
						>
							<div className="flex justify-center items-center bg-primary/10 group-hover:bg-primary mb-4 rounded-xl size-10 md:size-11 xl:size-12 group-hover:scale-110 transition-all duration-300">
								<service.icon className="size-5 md:size-5.5 xl:size-6 text-primary group-hover:text-primary-foreground transition-colors" />
							</div>
							<h3 className="mb-2 font-heading font-bold text-[11px] text-foreground md:text-xs xl:text-sm">
								{service.title}
							</h3>
							<p className="text-[10px] text-muted-foreground md:text-[11px] xl:text-xs leading-relaxed">
								{service.desc}
							</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
