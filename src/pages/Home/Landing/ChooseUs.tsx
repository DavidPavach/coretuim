import { motion, useInView } from "framer-motion";
import {
	CpuSetting,
	Global,
	Headphone,
	ShieldTick,
	Verify,
} from "iconsax-reactjs";
import { Rocket } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const features = [
	{
		icon: Verify,
		title: "Certified Products",
		desc: "All equipment sourced from ISO, API, and ASME certified manufacturers.",
	},
	{
		icon: Rocket,
		title: "Fast Procurement",
		desc: "Streamlined procurement process ensuring rapid delivery timelines.",
	},
	{
		icon: Global,
		title: "Global Delivery",
		desc: "Logistics network spanning 45+ countries with reliable shipping partners.",
	},
	{
		icon: CpuSetting,
		title: "Technical Expertise",
		desc: "In-house team of engineers providing expert consultation and support.",
	},
	{
		icon: Headphone,
		title: "24/7 Support",
		desc: "Round-the-clock customer service for urgent requirements and emergencies.",
	},
	{
		icon: ShieldTick,
		title: "Quality Assurance",
		desc: "Rigorous QA/QC inspection at every stage of the supply chain.",
	},
];

const counters = [
	{ end: 2500, suffix: "+", label: "Projects Completed" },
	{ end: 45, suffix: "+", label: "Countries Served" },
	{ end: 99, suffix: "%", label: "Client Satisfaction" },
	{ end: 15000, suffix: "+", label: "Products Supplied" },
];

function Counter({ end, suffix }: { end: number; suffix?: string }) {
	const [count, setCount] = useState<number>(0);
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true });

	useEffect(() => {
		if (!isInView) return;
		let start = 0;
		const duration = 2000;
		const step = end / (duration / 16);
		const timer = setInterval(() => {
			start += step;
			if (start >= end) {
				setCount(end);
				clearInterval(timer);
			} else {
				setCount(Math.floor(start));
			}
		}, 16);
		return () => clearInterval(timer);
	}, [isInView, end]);

	return (
		<span ref={ref}>
			{count.toLocaleString()}
			{suffix}
		</span>
	);
}

export default function WhyChooseUs() {
	return (
		<section className="py-20 md:py-24 xl:py-28">
			<div className="mx-auto px-4 max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="mb-16 text-center"
				>
					<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
						Why Choose Us
					</span>
					<h2 className="mt-3 font-heading font-black text-foreground text-3xl md:text-4xl xl:text-5xl leading-tight">
						The Industrial <span className="text-primary">Advantage</span>
					</h2>
				</motion.div>

				{/* Counter bar */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="gap-4 grid grid-cols-2 lg:grid-cols-4 mb-16"
				>
					{counters.map((c, i) => (
						<div
							key={`counters_${
								// biome-ignore lint/suspicious/noArrayIndexKey: <>
								i
							}`}
							className="bg-card hover:shadow p-4 md:p-5 xl:p-6 border border-border/50 hover:border-primary/20 rounded-2xl text-center transition-all"
						>
							<div className="font-heading font-black text-primary text-2xl md:text-3xl xl:text-4xl">
								<Counter end={c.end} suffix={c.suffix} />
							</div>
							<div className="mt-2 text-muted-foreground text-xs">
								{c.label}
							</div>
						</div>
					))}
				</motion.div>

				{/* Feature cards */}
				<div className="gap-5 grid sm:grid-cols-2 lg:grid-cols-3">
					{features.map((feature, i) => (
						<motion.div
							key={`features_${
								// biome-ignore lint/suspicious/noArrayIndexKey: <>
								i
							}`}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: i * 0.08 }}
							className="group bg-card hover:shadow-primary/5 hover:shadow-xl p-4 md:p-5 xl:p-6 border border-border/50 hover:border-primary/30 rounded-2xl transition-all duration-300"
						>
							<div className="flex justify-center items-center bg-primary/10 group-hover:bg-primary mb-4 rounded-xl size-10 md:size-11 xl:size-12 transition-colors duration-300">
								<feature.icon className="size-5 md:size-5.5 xl:size-6 text-primary group-hover:text-primary-foreground transition-colors" />
							</div>
							<h3 className="mb-2 font-heading font-bold">{feature.title}</h3>
							<p className="text-[11px] text-muted-foreground md:text-xs xl:text-sm leading-relaxed">
								{feature.desc}
							</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
