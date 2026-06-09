import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Award, Global, Profile2User, ShieldSecurity } from "iconsax-reactjs";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Overlay } from "#/components/Overlay";
import { Button } from "@/components/ui/button";
import ContactForm from "./ContactForm";

const stats = [
	{ icon: Award, value: "25+", label: "Years Experience" },
	{ icon: Profile2User, value: "2,500+", label: "Global Clients" },
	{ icon: Global, value: "45+", label: "Countries Served" },
	{ icon: ShieldSecurity, value: "ISO", label: "9001:2015 Certified" },
];

export default function HeroSection() {
	const [showContactForm, setShowContactForm] = useState<boolean>(false);

	// Functions
	const toggleContactForm = () => setShowContactForm((prev) => !prev);

	return (
		<>
			{
				<Overlay open={showContactForm} onClose={toggleContactForm}>
					<ContactForm header={true} />
				</Overlay>
			}
			<section className="relative flex items-center min-h-[80vh] md:min-h-[85vh] xl:min-h-[90vh] overflow-hidden">
				{/* Background image */}
				<div className="absolute inset-0">
					<img
						src="/heroImage.png"
						alt="Oil refinery at golden hour"
						className="w-full h-full object-cover"
					/>
					<div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/60 to-black/30" />
					<div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-black/30" />
				</div>

				{/* Content */}
				<div className="z-5 relative mx-auto px-4 pt-32 pb-20 w-full max-w-7xl">
					<div className="max-w-3xl">
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
						>
							<div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm mb-6 px-4 py-1.5 border border-primary/30 rounded-full">
								<div className="bg-primary rounded-full size-2 animate-pulse" />
								<span className="font-semibold text-[10px] text-primary md:text-[11px] text-xs xl:text-xs uppercase tracking-wider">
									Trusted Industrial Partner
								</span>
							</div>

							<h1 className="mb-6 font-heading font-black text-white text-4xl md:text-5xl xl:text-6xl leading-[1.05]">
								Reliable Engineering &{" "}
								<span className="text-primary">Oilfield Equipment</span>{" "}
								Solutions
							</h1>

							<p className="mb-8 max-w-xl text-white/80 text-sm md:text-base xl:text-lg leading-relaxed">
								Your trusted partner for industrial supply, engineering
								services, procurement, fabrication, and equipment distribution
								across the oil & gas, petrochemical, and energy sectors.
							</p>

							<div className="flex flex-wrap gap-4 mb-16">
								<Button
									onClick={toggleContactForm}
									className="group flex items-center gap-x-2 bg-primary hover:bg-primary/90 px-8 rounded-lg h-12 font-bold text-primary-foreground"
								>
									Request a Quote
									<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
								</Button>
								<Button
									variant="outline"
									className="bg-muted hover:bg-primary px-8 border border-border hover:border-primary rounded-lg h-12 font-semibold hover:text-primary duration-200"
								>
									<Link to="/products" search={{ product: undefined }}>
										Browse Equipment
									</Link>
								</Button>
							</div>
						</motion.div>

						{/* Stats */}
						<motion.div
							initial={{ opacity: 0, y: 40 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.3 }}
							className="gap-4 grid grid-cols-2 md:grid-cols-4"
						>
							{stats.map((stat, i) => (
								<div
									key={`stats_${
										// biome-ignore lint/suspicious/noArrayIndexKey: <>
										i
									}`}
									className="group bg-muted hover:bg-card backdrop-blur-md p-2 md:p-3 xl:p-4 border border-card rounded-2xl text-center transition-all duration-300"
								>
									<stat.icon className="mx-auto mb-2 size-5 text-primary" />
									<div className="font-heading font-black text-lg md:text-xl xl:text-2xl">
										{stat.value}
									</div>
									<div className="text-[11px] md:text-xs xl:text-sm">
										{stat.label}
									</div>
								</div>
							))}
						</motion.div>
					</div>
				</div>

				{/* Scroll indicator */}
				<motion.div
					animate={{ y: [0, 10, 0] }}
					transition={{ repeat: Infinity, duration: 2 }}
					className="bottom-8 left-1/2 z-10 absolute -translate-x-1/2"
				>
					<div className="flex justify-center items-start p-1.5 border-2 border-white/30 rounded-full w-6 h-10">
						<div className="bg-primary rounded-full w-1.5 h-3" />
					</div>
				</motion.div>
			</section>
		</>
	);
}
