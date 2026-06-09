import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "./Catalog";

export default function IndustriesServed() {
	return (
		<section id="industries" className="bg-background py-20 md:py-24 xl:py-28">
			<div className="mx-auto px-4 max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="mb-16 text-center"
				>
					<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
						Industries
					</span>
					<h2 className="mt-3 font-heading font-black text-3xl md:text-4xl xl:text-5xl leading-tight">
						Serving Critical <span className="text-primary">Industries</span>
					</h2>
					<p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
						We deliver tailored solutions across the world's most demanding
						industrial sectors.
					</p>
				</motion.div>

				<div className="gap-5 grid sm:grid-cols-2 lg:grid-cols-4">
					{INDUSTRIES.map((ind, i) => (
						<motion.div
							key={ind.slug}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: i * 0.08 }}
						>
							<Link
								to={`/industry`}
								search={{ sector: ind.slug }}
								className="group block relative rounded-2xl aspect-[3/2] overflow-hidden cursor-pointer"
							>
								<img
									src={ind.heroImg}
									alt={ind.title}
									className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/90 group-hover:from-primary/80 via-black/40 group-hover:via-primary/30 to-black/10 transition-all duration-500" />
								<div className="z-5 relative flex flex-col justify-end p-5 h-full">
									<div className="flex justify-center items-center bg-white/10 group-hover:bg-white/20 backdrop-blur-sm mb-3 rounded-xl size-8 md:size-9 xl:size-10 transition-colors">
										<ind.icon className="size-4 md:size-4.5 xl:size-5 text-white" />
									</div>
									<h3 className="font-heading font-bold text-white text-sm md:text-base xl:text-lg">
										{ind.title}
									</h3>
									<p className="mt-1 text-[11px] text-white/60 md:text-xs xl:text-sm">
										{ind.desc}
									</p>
									<span className="flex items-center gap-1 opacity-0 group-hover:opacity-100 mt-2 font-semibold text-primary text-xs transition-opacity">
										Learn More <ArrowRight className="size-3" />
									</span>
								</div>
							</Link>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
