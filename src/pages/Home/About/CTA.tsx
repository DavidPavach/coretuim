import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Call } from "iconsax-reactjs";
import { Button } from "@/components/ui/button";

export default function AboutCTA() {
	return (
		<section className="relative bg-secondary py-20 md:py-24 xl:py-28 overflow-hidden">
			{/* Background pattern */}
			<div className="absolute inset-0 opacity-5">
				<div className="top-0 right-0 absolute bg-primary blur-3xl rounded-full size-96" />
				<div className="bottom-0 left-0 absolute bg-primary blur-3xl rounded-full size-64" />
			</div>

			<div className="z-5 relative mx-auto px-4 max-w-4xl text-center">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
				>
					<span className="font-semibold text-primary text-xs uppercase tracking-[0.2em]">
						Ready to Work Together?
					</span>
					<h2 className="mt-4 mb-5 font-heading font-black text-secondary-foreground text-2xl md:text-3xl xl:text-4xl leading-tight">
						Let's Build Something <span className="text-primary">Great</span>
					</h2>
					<p className="mx-auto mb-10 max-w-xl text-secondary-foreground/60">
						Whether you need a single component or a full project supply chain,
						our team is ready to deliver the right solution at the right price.
					</p>

					<div className="flex flex-wrap justify-center gap-4">
						<Button
							className="bg-primary hover:bg-primary/90 px-8 rounded-xl h-12 font-bold text-primary-foreground"
							asChild
						>
							<Link to="/contact" className="flex items-center gap-2">
								Get a Quote{" "}
								<ArrowRight className="size-3 md:size-3.5 xl:size-4" />
							</Link>
						</Button>
						<Button
							variant="outline"
							className="hover:bg-white/10 px-8 border-white/20 rounded-xl h-12 font-semibold text-secondary-foreground"
						>
							<a
								href="tel:+1 (835) 227-3119"
								className="flex items-center gap-2"
							>
								<Call className="size-3 md:size-3.5 xl:size-4" /> Call Us Now
							</a>
						</Button>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
