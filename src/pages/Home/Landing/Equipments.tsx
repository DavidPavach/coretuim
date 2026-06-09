import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import PRODUCTS from "./Catalog";

export default function FeaturedEquipment() {
	return (
		<section id="products" className="bg-secondary py-20 md:py-24 xl:py-28">
			<div className="mx-auto px-4 max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="mb-16 text-center"
				>
					<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
						Our Products
					</span>
					<h2 className="mt-3 font-heading font-black text-secondary-foreground text-3xl md:text-4xl xl:text-5xl leading-tight">
						Premium Industrial <span className="text-primary">Equipment</span>
					</h2>
					<p className="mx-auto mt-4 max-w-2xl text-secondary-foreground/60">
						Sourced from globally certified manufacturers, our equipment meets
						the highest industry standards for quality, safety, and performance.
					</p>
				</motion.div>

				<div className="gap-5 grid sm:grid-cols-2 lg:grid-cols-4">
					{PRODUCTS.map((product, i) => (
						<motion.div
							key={product.slug}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: i * 0.08 }}
						>
							<Link
								to={`/products`}
								search={{ product: product.slug }}
								className="group block relative bg-secondary-foreground/5 border border-white/5 hover:border-primary/30 rounded-2xl overflow-hidden transition-all duration-500"
							>
								<div className="aspect-[4/3] overflow-hidden">
									<img
										src={product.heroImg}
										alt={product.title}
										className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
								</div>
								<div className="right-0 bottom-0 left-0 absolute p-5">
									<h3 className="mb-1 font-heading font-bold text-white text-sm md:text-base xl:text-lg">
										{product.title}
									</h3>
									<p className="mb-3 text-[11px] text-white/60 md:text-xs xl:text-sm line-clamp-2 leading-relaxed">
										{product.desc}
									</p>
									<span className="flex items-center gap-1 group-hover:gap-2 font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs transition-all">
										View Details <ArrowRight className="size-3" />
									</span>
								</div>
							</Link>
						</motion.div>
					))}
				</div>

				<div className="flex flex-wrap justify-center gap-4 mt-12 text-center">
					<Button
						className="bg-primary hover:bg-primary/90 px-8 rounded-xl font-semibold text-primary-foreground"
						asChild
					>
						<Link
							to="/products"
							search={{ product: undefined }}
							className="flex items-center gap-2"
						>
							Browse Full Catalog <ArrowRight className="size-4" />
						</Link>
					</Button>
					<Button
						variant="outline"
						className="px-8 border-border hover:border-primary rounded-xl font-semibold duration-200"
						asChild
					>
						<Link to="/contact" className="flex items-center gap-2">
							Request Product Catalog
						</Link>
					</Button>
				</div>
			</div>
		</section>
	);
}
