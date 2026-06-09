import { motion } from "framer-motion";
import { Award, Global, Profile2User, StatusUp } from "iconsax-reactjs";

const stats = [
	{ icon: Award, value: "25+", label: "Years Experience" },
	{ icon: Profile2User, value: "2,500+", label: "Global Clients" },
	{ icon: Global, value: "45+", label: "Countries Served" },
	{ icon: StatusUp, value: "$2B+", label: "Equipment Supplied" },
];

export default function AboutHero() {
	return (
		<section className="relative flex items-end min-h-[65vh] overflow-hidden">
			<div className="absolute inset-0">
				<img
					src="/about.avif"
					alt="About Coretuim"
					className="w-full h-full object-cover"
				/>
				<div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/65 to-black/40" />
				<div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/20" />
			</div>

			<div className="z-5 relative mx-auto px-4 pt-40 pb-16 w-full max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7 }}
				>
					<div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm mb-5 px-4 py-1.5 border border-primary/30 rounded-full">
						<div className="bg-primary rounded-full w-2 h-2 animate-pulse" />
						<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-wider">
							Our Story
						</span>
					</div>
					<h1 className="mb-5 max-w-3xl font-heading font-black text-white text-4xl md:text-5xl xl:text-6xl leading-tight">
						Built on Trust,
						<br />
						Driven by <span className="text-primary">Excellence</span>
					</h1>
					<p className="mb-12 max-w-2xl text-white/70 text-sm md:text-base xl:text-lg leading-relaxed">
						For over 25 years, Coretuim has been the trusted partner for the
						world's leading energy and industrial companies — delivering quality
						equipment and engineering solutions across 45+ countries.
					</p>

					<div className="gap-4 grid grid-cols-2 md:grid-cols-4">
						{stats.map((stat, i) => (
							<motion.div
								key={`about_stats_${
									// biome-ignore lint/suspicious/noArrayIndexKey: <>
									i
								}`}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.3 + i * 0.1 }}
								className="bg-white/8 backdrop-blur-md p-4 border border-white/15 rounded-2xl text-center"
							>
								<stat.icon className="mx-auto mb-2 size-5 md:size-5.5 xl:size-6 text-primary" />
								<div className="font-heading font-black text-white text-lg md:text-xl xL:text-2xl">
									{stat.value}
								</div>
								<div className="text-[10px] text-white/50 md:text-[11px] xl:text-xs">
									{stat.label}
								</div>
							</motion.div>
						))}
					</div>
				</motion.div>
			</div>
		</section>
	);
}
