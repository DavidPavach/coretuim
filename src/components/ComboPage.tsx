import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PRODUCTS, { INDUSTRIES } from "#/pages/Home/Landing/Catalog";

export default function Catalog({ activeTab }: { activeTab: string }) {
	return (
		<div>
			{/* Hero */}
			<section className="relative bg-secondary py-20 md:py-24 xl:py-28">
				<div className="absolute inset-0 opacity-10">
					<img
						src={PRODUCTS[0].heroImg}
						alt=""
						className="w-full h-full object-cover"
					/>
				</div>
				<div className="relative mx-auto px-4 max-w-7xl">
					<Link
						to="/"
						className="inline-flex items-center gap-2 my-6 text-[11px] text-secondary-foreground/50 hover:text-primary md:text-xs xl:text-sm transition-colors"
					>
						<ArrowLeft className="size-4" /> Back to Home
					</Link>
					<div className="flex items-center gap-2 bg-primary/20 backdrop-blur-sm mb-5 px-4 py-1.5 border border-primary/30 rounded-full w-fit">
						<div className="bg-primary rounded-full w-2 h-2 animate-pulse" />
						<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-wider">
							{activeTab === "equipment" ? "Products" : "Industries"}
						</span>
					</div>
					<h1 className="mb-4 font-heading font-black text-secondary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight">
						Equipment &amp; <span className="text-primary">Industries</span>
					</h1>
					<p className="max-w-2xl text-secondary-foreground/60 text-sm md:text-base xl:text-lg">
						Explore our full range of industrial equipment and the sectors we
						serve — click any card for full details, specifications, and more.
					</p>
				</div>
			</section>

			{/* Tab switcher */}
			<div className="top-15 z-5 sticky bg-background/95 shadow backdrop-blur-md border-border border-b">
				<div className="mx-auto px-4 max-w-7xl">
					<div className="flex gap-1 py-3">
						{[
							{
								key: "equipment",
								label: "Equipment Catalog",
								count: PRODUCTS.length,
							},
							{
								key: "industries",
								label: "Industries Served",
								count: INDUSTRIES.length,
							},
						].map((tab) => (
							<button
								type="button"
								key={tab.key}
								className={`px-5 py-2 rounded-xl text-[11px] md:text-xs xl:text-sm truncate font-semibold transition-all duration-200 flex items-center gap-2 ${
									activeTab === tab.key
										? "bg-primary text-primary-foreground shadow"
										: "text-muted-foreground hover:text-foreground hover:bg-muted"
								}`}
							>
								{tab.label}
								<span
									className={`text-[10px] md:text-[11px] xl:text-xs px-2 py-0.5 rounded-full ${
										activeTab === tab.key
											? "bg-primary-foreground/20 text-primary-foreground"
											: "bg-muted text-muted-foreground"
									}`}
								>
									{tab.count}
								</span>
							</button>
						))}
					</div>
				</div>
			</div>

			<div className="mx-auto px-4 py-16 max-w-7xl">
				{activeTab === "equipment" ? <EquipmentGrid /> : <IndustriesGrid />}
			</div>
		</div>
	);
}

function EquipmentGrid() {
	return (
		<div>
			<div className="mb-10">
				<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
					Our Products
				</span>
				<h2 className="mt-2 font-heading font-black text-2xl md:text-3xl xl:text-4xl">
					Premium Industrial Equipment
				</h2>
				<p className="mt-2 max-w-2xl text-muted-foreground">
					Click any product to view full specifications, applications, and
					related equipment.
				</p>
			</div>
			<div className="gap-5 grid sm:grid-cols-2 lg:grid-cols-4">
				{PRODUCTS.map((product, i) => (
					<motion.div
						key={product.slug}
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, delay: i * 0.07 }}
					>
						<Link
							to={`/products`}
							search={{ product: product.slug }}
							className="group block relative bg-card hover:shadow-primary/5 hover:shadow-xl border border-border/50 hover:border-primary/40 rounded-2xl overflow-hidden transition-all duration-400"
						>
							<div className="aspect-4/3 overflow-hidden">
								<img
									src={product.heroImg}
									alt={product.title}
									className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
								/>
								<div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />
							</div>
							<div className="right-0 bottom-0 left-0 absolute p-5">
								<h3 className="mb-1 font-heading font-bold text-white text-sm md:text-base xl:text-lg">
									{product.title}
								</h3>
								<p className="mb-3 text-[11px] text-white/60 md:text-xs text-sm line-clamp-2 leading-relaxed">
									{product.desc}
								</p>
								<span className="flex items-center gap-1 group-hover:gap-2 font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs transition-all">
									View Details{" "}
									<ArrowRight className="size-3 md:size-3.5 xl:size-4" />
								</span>
							</div>
						</Link>
					</motion.div>
				))}
			</div>
		</div>
	);
}

function IndustriesGrid() {
	return (
		<div>
			<div className="mb-10">
				<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
					Industries
				</span>
				<h2 className="mt-2 font-heading font-black text-2xl md:text-3xl xl:text-4xl">
					Sectors We Serve
				</h2>
				<p className="mt-2 max-w-2xl text-muted-foreground">
					Click any industry to explore our specific services, capabilities, and
					solutions for that sector.
				</p>
			</div>
			<div className="gap-5 grid sm:grid-cols-2 lg:grid-cols-4">
				{INDUSTRIES.map((ind, i) => (
					<motion.div
						key={ind.slug}
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, delay: i * 0.07 }}
					>
						<Link
							to={`/industry`}
							search={{ sector: ind.slug }}
							className="group block relative rounded-2xl aspect-3/2 overflow-hidden cursor-pointer"
						>
							<img
								src={ind.heroImg}
								alt={ind.title}
								className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
							/>
							<div className="absolute inset-0 bg-linear-to-t from-black/90 group-hover:from-primary/80 via-black/40 group-hover:via-primary/30 to-black/10 transition-all duration-500" />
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
								<span className="flex items-center gap-1 opacity-0 group-hover:opacity-100 mt-2 font-semibold text-[11px] text-primary text-xs md:text-xs xl:text-sm transition-opacity">
									Learn More{" "}
									<ArrowRight className="size-3 md:size-3.5 xl:size-4" />
								</span>
							</div>
						</Link>
					</motion.div>
				))}
			</div>
		</div>
	);
}
