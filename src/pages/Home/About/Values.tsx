import { motion } from "framer-motion";
import { Flash, Global, Profile2User, ShieldTick } from "iconsax-reactjs";
import { Leaf, Wrench } from "lucide-react";

const values = [
	{
		icon: ShieldTick,
		title: "Quality First",
		desc: "Every product we supply meets or exceeds international standards. We partner only with globally certified manufacturers.",
		color: "from-amber-500/20 to-amber-500/5",
	},
	{
		icon: Flash,
		title: "Speed & Reliability",
		desc: "We understand that downtime costs millions. Our expediting team ensures on-time delivery, every time.",
		color: "from-blue-500/20 to-blue-500/5",
	},
	{
		icon: Global,
		title: "Global Reach",
		desc: "With offices in Dubai, Houston, and Singapore, we provide seamless service across 45+ countries.",
		color: "from-green-500/20 to-green-500/5",
	},
	{
		icon: Profile2User,
		title: "Client Partnership",
		desc: "We build long-term relationships. Our dedicated account managers know your project inside-out.",
		color: "from-purple-500/20 to-purple-500/5",
	},
	{
		icon: Wrench,
		title: "Technical Expertise",
		desc: "Our engineers provide full specification support, vendor qualification, and inspection services.",
		color: "from-red-500/20 to-red-500/5",
	},
	{
		icon: Leaf,
		title: "Sustainability",
		desc: "Committed to responsible sourcing and supporting the energy transition toward cleaner technologies.",
		color: "from-teal-500/20 to-teal-500/5",
	},
];

export default function AboutValues() {
	return (
		<section className="bg-secondary py-20 md:py-24 xl:py-28">
			<div className="mx-auto px-4 max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="mb-14 text-center"
				>
					<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
						Our Values
					</span>
					<h2 className="mt-3 font-heading font-black text-secondary-foreground text-2xl md:text-3xl xl:text-4xl leading-tight">
						What Drives <span className="text-primary">Us</span>
					</h2>
					<p className="mx-auto mt-4 max-w-2xl text-[11px] text-secondary-foreground/60 md:text-xs xl:text-sm">
						Our core values aren't just words — they define every decision we
						make and every relationship we build.
					</p>
				</motion.div>

				<div className="gap-5 grid sm:grid-cols-2 lg:grid-cols-3">
					{values.map((v, i) => (
						<motion.div
							key={`values__${
								// biome-ignore lint/suspicious/noArrayIndexKey: <>
								i
							}`}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.08 }}
							className={`bg-linear-to-br ${v.color} border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group`}
						>
							<div className="flex justify-center items-center bg-primary/20 group-hover:bg-primary/30 mb-4 rounded-2xl size-10 md:size-12 xl:size-14 transition-colors">
								<v.icon className="size-5 md:size-6 xl:size-7 text-primary" />
							</div>
							<h3 className="mb-2 font-heading font-bold text-secondary-foreground text-sm md:text-base xl:text-lg">
								{v.title}
							</h3>
							<p className="text-[11px] text-secondary-foreground/60 md:text-xs xl:text-sm leading-relaxed">
								{v.desc}
							</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
