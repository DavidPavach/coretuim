import { Link, useCanGoBack, useRouter } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
	ArrowLeft,
	ArrowRight,
	CheckCircle2,
	ChevronRight,
} from "lucide-react";
import { useState } from "react";
import PRODUCTS, { INDUSTRIES } from "#/pages/Home/Landing/Catalog";
import { Button } from "@/components/ui/button";

type DetailPageProps = {
	type: string;
	slug: string;
};

export default function DetailPage({ type, slug }: DetailPageProps) {
	const isEquipment = type === "equipment";

	const canGoBack = useCanGoBack();
	const router = useRouter();

	const item = isEquipment
		? PRODUCTS.find((p) => p.slug === slug)
		: INDUSTRIES.find((i) => i.slug === slug);

	if (!item) {
		return (
			<div className="flex justify-center items-center bg-background min-h-screen">
				<div className="text-center">
					<h1 className="mb-4 font-heading font-black text-2xl md:text-3xl xl:text-4xl">
						Not Found
					</h1>

					{canGoBack && (
						<Button onClick={() => window.history.back()}>Go Back</Button>
					)}
				</div>
			</div>
		);
	}

	const related = isEquipment
		? (item as { relatedProducts: string[] }).relatedProducts
		: (item as { relatedEquipment: string[] }).relatedEquipment;

	const highlightsOrServices = isEquipment
		? (item as { highlights: string[] }).highlights
		: (item as { keyServices: string[] }).keyServices;

	const handleRequestQuote = () => {
		router.navigate({
			to: "/contact",
		});
	};

	return (
		<main>
			{/* Hero Section */}
			<section className="relative flex items-end h-[60vh] min-h-100 overflow-hidden">
				<img
					src={item.heroImg}
					alt={item.title}
					className="absolute inset-0 w-full h-full object-cover"
				/>

				<div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-black/20" />

				<div className="z-5 relative mx-auto px-4 pb-10 w-full max-w-7xl">
					{/* Bread Crumb */}
					<div className="flex flex-wrap items-center gap-2 mb-4 text-[10px] text-white/40 md:text-[11px] xl:text-xs">
						<Link to="/" className="hover:text-primary transition-colors">
							Home
						</Link>

						<ChevronRight className="size-3 md:size-3.5 xl:size-4" />

						<Link
							to={isEquipment ? "/products" : "/industry"}
							search={
								isEquipment ? { product: undefined } : { sector: undefined }
							}
							className="hover:text-primary transition-colors"
						>
							Catalog
						</Link>

						<ChevronRight className="size-3 md:size-3.5 xl:size-4" />

						<span className="text-white/70">{item.title}</span>
					</div>

					<div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm mb-3 px-3 py-1 border border-primary/30 rounded-full">
						<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-wider">
							{isEquipment ? "Equipment" : "Industry"}
						</span>
					</div>

					<h1 className="font-heading font-black text-white text-4xl md:text-5xl xl:text-6xl leading-tight">
						{item.title}
					</h1>

					<p className="mt-2 text-white/60 text-sm md:text-base xl:text-lg">
						{item.tagline}
					</p>
				</div>
			</section>

			{/* Main Content */}
			<div className="mx-auto px-4 py-16 max-w-7xl">
				<div className="gap-10 grid lg:grid-cols-3">
					{/* Left Main Content */}
					<div className="space-y-12 lg:col-span-2">
						{/* Gallery */}
						<ImageGallery images={item.images} />

						{/* Overview */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
						>
							<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
								Overview
							</span>

							<h2 className="mt-2 mb-5 font-heading font-bold text-xl md:text-2xl xl:text-3xl">
								{isEquipment ? "Product Overview" : "Industry Overview"}
							</h2>

							{item.overview.split("\n\n").map((para) => (
								<p
									key={para}
									className="mb-4 text-muted-foreground leading-relaxed"
								>
									{para}
								</p>
							))}
						</motion.div>

						{/* Highligh and KeyServices */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
						>
							<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
								{isEquipment ? "Highlights" : "Key Services"}
							</span>

							<h2 className="mt-2 mb-6 font-heading font-bold text-xl md:text-2xl xl:text-3xl">
								{isEquipment
									? "Product Features & Capabilities"
									: "What We Offer"}
							</h2>

							<div className="gap-3 grid sm:grid-cols-2">
								{highlightsOrServices.map((point: string) => (
									<div
										key={point}
										className="flex items-start gap-3 bg-card p-4 border border-border/50 rounded-xl"
									>
										<CheckCircle2 className="mt-0.5 size-4 text-primary shrink-0" />

										<span className="text-[11px] md:text-xs xl:text-sm leading-relaxed">
											{point}
										</span>
									</div>
								))}
							</div>
						</motion.div>

						{/* Stats Industries Only */}
						{!isEquipment && "stats" in item && item.stats && (
							<motion.div
								initial={{
									opacity: 0,
									y: 20,
								}}
								whileInView={{
									opacity: 1,
									y: 0,
								}}
								viewport={{
									once: true,
								}}
								className="gap-4 grid grid-cols-2 sm:grid-cols-4"
							>
								{item.stats.map((stat) => (
									<div
										key={stat.label}
										className="bg-primary/5 p-3 md:p-4 xl:p-5 border border-primary/20 rounded-2xl text-center"
									>
										<div className="font-heading font-black text-primary text-xl md:text-2xl xl:text-3xl">
											{stat.value}
										</div>

										<div className="mt-1 text-[10px] text-muted-foreground md:text-[11px] xl:text-xs">
											{stat.label}
										</div>
									</div>
								))}
							</motion.div>
						)}
					</div>

					{/* Right Side Bar */}
					<div className="space-y-6">
						{/* Specs Card Eqiupment Only */}
						{isEquipment && "specs" in item && item.specs && (
							<motion.div
								initial={{
									opacity: 0,
									x: 20,
								}}
								whileInView={{
									opacity: 1,
									x: 0,
								}}
								viewport={{
									once: true,
								}}
								className="top-20 sticky bg-card border border-border/50 rounded-2xl overflow-hidden"
							>
								<div className="bg-secondary p-5">
									<h3 className="font-heading font-bold text-secondary-foreground text-sm md:text-base xl:text-lg">
										Technical Specifications
									</h3>
								</div>

								<div className="space-y-3 p-5">
									{item.specs.map((spec) => (
										<div
											key={spec.label}
											className="flex justify-between items-start gap-3 py-2 border-border/30 last:border-0 border-b"
										>
											<span className="font-medium text-[10px] text-muted-foreground md:text-[11px] xl:text-xs">
												{spec.label}
											</span>

											<span className="font-semibold text-[10px] md:text-[11px] xl:text-xs text-right">
												{spec.value}
											</span>
										</div>
									))}
								</div>

								<div className="p-3 md:p-4 xl:p-5 pt-0">
									<Button
										onClick={handleRequestQuote}
										className="rounded-xl w-full"
									>
										Request a Quote
									</Button>
								</div>
							</motion.div>
						)}

						{/* CTA card (industries) */}
						{!isEquipment && "icon" in item && (
							<motion.div
								initial={{ opacity: 0, x: 20 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								className="top-20 sticky bg-secondary p-4 md:p-5 xl:p-6 rounded-2xl"
							>
								<item.icon className="mb-4 size-8 md:size-9 xl:size-10 text-primary" />

								<h3 className="mb-2 font-heading font-bold text-secondary-foreground text-base md:text-lg xl:text-xl">
									{item.title}
								</h3>

								<p className="mb-6 text-[11px] text-secondary-foreground/60 md:text-xs xl:text-sm">
									{item.tagline}
								</p>

								<Button
									className="bg-primary hover:bg-primary/90 mb-3 rounded-xl w-full font-bold text-[11px] text-primary-foreground md:text-xs xl:text-sm"
									asChild
								>
									<Link to="/contact">Discuss Your Project</Link>
								</Button>

								<Button
									variant="outline"
									className="hover:bg-white/10 border-white/20 rounded-xl w-full text-[11px] text-white hover:text-white md:text-xs xl:text-sm"
									asChild
								>
									<Link to="/industry" search={{ sector: undefined }}>
										View All Industries
									</Link>
								</Button>
							</motion.div>
						)}

						{/* Related */}
						{related && related.length > 0 && (
							<motion.div
								initial={{ opacity: 0, x: 20 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								className="bg-card p-3 md:p-4 xl:p-5 border border-border/50 rounded-2xl"
							>
								<h3 className="mb-4 font-heading font-bold text-[11px] md:text-xs xl:text-sm">
									{isEquipment ? "Related Products" : "Related Equipment"}
								</h3>

								<div className="space-y-2">
									{related.map((name) => {
										const target = PRODUCTS.find((p) => p.title === name);

										if (!target) return null;

										return (
											<Link
												key={target.slug}
												to={isEquipment ? `/products` : `/industry`}
												search={
													isEquipment
														? { product: target.slug }
														: { sector: target.slug }
												}
												className="group flex justify-between items-center hover:bg-muted p-3 rounded-xl transition-colors"
											>
												<div className="flex items-center gap-3">
													<img
														src={target.heroImg}
														alt={target.title}
														className="rounded-lg w-10 h-10 object-cover"
													/>

													<span className="font-medium text-[11px] md:text-xs xl:text-sm">
														{target.title}
													</span>
												</div>

												<ArrowRight className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
											</Link>
										);
									})}
								</div>
							</motion.div>
						)}
					</div>
				</div>

				{/* Back nav */}
				<div className="flex flex-wrap justify-between items-center gap-4 mt-16 pt-8 border-border border-t">
					<Link
						to={isEquipment ? `/products` : `/industry`}
						search={
							isEquipment ? { product: undefined } : { sector: undefined }
						}
						className="group inline-flex items-center gap-2 text-[11px] text-muted-foreground hover:text-primary md:text-xs xl:text-sm transition-colors"
					>
						<ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
						Back to {isEquipment ? "Equipment Catalog" : "Industries"}
					</Link>

					<Button
						className="bg-primary hover:bg-primary/90 rounded-xl text-[11px] text-primary-foreground md:text-xs xl:text-sm"
						asChild
					>
						<Link to="/contact" className="flex items-center gap-2">
							Get a Quote
							<ArrowRight className="size-4" />
						</Link>
					</Button>
				</div>
			</div>
		</main>
	);
}

type ImageGalleryProps = {
	images: string[];
};

function ImageGallery({ images }: ImageGalleryProps) {
	const [active, setActive] = useState<number>(0);

	if (!images?.length) return null;

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true }}
		>
			<div className="bg-muted mb-3 rounded-2xl aspect-video overflow-hidden">
				<motion.img
					key={active}
					src={images[active]}
					alt="Detail view"
					className="w-full h-full object-cover"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.4 }}
				/>
			</div>

			{images.length > 1 && (
				<div className="flex gap-3">
					{images.map((img: string, i: number) => (
						<button
							key={img}
							type="button"
							onClick={() => setActive(i)}
							className={`flex-1 rounded-xl overflow-hidden aspect-video border-2 transition-all ${
								active === i
									? "border-primary shadow-md"
									: "border-transparent opacity-60 hover:opacity-100"
							}`}
						>
							<img
								src={img}
								alt={`Thumbnail ${i + 1}`}
								className="w-full h-full object-cover"
							/>
						</button>
					))}
				</div>
			)}
		</motion.div>
	);
}
