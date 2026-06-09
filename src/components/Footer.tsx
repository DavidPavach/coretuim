import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "./ThemeToggle";

const footerLinks = {
	Services: [
		"Engineering",
		"Procurement",
		"Fabrication",
		"Equipment Supply",
		"Technical Support",
	],
	Products: [
		"Valves",
		"Pipes & Fittings",
		"Pumps",
		"Compressors",
		"Power Systems",
	],
	Industries: [
		"Oil & Gas",
		"Marine",
		"Petrochemical",
		"Construction",
		"Mining",
	],
	Company: ["About Us", "Projects", "Certifications", "Careers", "Contact"],
};

export default function Footer() {
	const [email, setEmail] = useState("");

	return (
		<footer className="bg-secondary pt-16 pb-8">
			<div className="mx-auto px-4 max-w-7xl">
				{/* Newsletter bar */}
				<div className="flex md:flex-row flex-col justify-between items-center gap-6 bg-primary/10 mb-16 p-4 md:p-6 xl:p-8 border border-primary/20 rounded-2xl">
					<div>
						<h3 className="font-heading font-bold text-secondary-foreground text-sm md:text-base xl:text-lg">
							Stay Updated
						</h3>
						<p className="mt-1 text-[10px] text-secondary-foreground/50 md:text-[11px] xl:text-xs">
							Subscribe for industry news, product updates, and special offers.
						</p>
					</div>
					<div className="flex gap-2 w-full md:w-auto">
						<Input
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder="Enter your email"
							className="bg-secondary border-border/10 w-full md:w-64 h-11 text-secondary-foreground placeholder:text-secondary-foreground/30"
						/>
						<Button className="bg-primary hover:bg-primary/90 px-6 h-11 text-primary-foreground shrink-0">
							Subscribe <ArrowRight className="ml-1 size-4" />
						</Button>
					</div>
				</div>

				{/* Links grid */}
				<div className="gap-8 grid grid-cols-2 md:grid-cols-5 mb-12">
					<div className="col-span-2 md:col-span-1">
						<img
							src="/logo_bg.png"
							alt="coretuim logo"
							className="mb-2 rounded-md w-8 md:w-10 xl:w-12"
						/>
						<p className="mb-4 text-[11px] text-secondary-foreground/40 md:text-xs xl:text-sm leading-relaxed">
							Your trusted partner for industrial equipment, engineering
							services, and procurement solutions worldwide.
						</p>
						<ThemeToggle />
					</div>

					{Object.entries(footerLinks).map(([title, links]) => (
						<div key={title}>
							<h4 className="mb-4 font-heading font-bold text-[11px] text-secondary-foreground md:text-xs xl:text-sm">
								{title}
							</h4>
							<ul className="space-y-2">
								{links.map((link) => (
									<li key={link}>
										<a
											href={`/${title.toLowerCase()}`}
											className="text-secondary-foreground/40 hover:text-primary text-xs transition-colors"
										>
											{link}
										</a>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				{/* Certifications */}
				<div className="mb-8 pt-8 border-white/5 border-t">
					<div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
						{[
							"ISO 9001:2015",
							"API Licensed",
							"ASME Certified",
							"CE Marked",
							"ATEX Certified",
							"DNV Approved",
						].map((cert) => (
							<span
								key={cert}
								className="font-medium text-[10px] text-secondary-foreground/25 md:text-[11px] xl:text-xs"
							>
								{cert}
							</span>
						))}
					</div>
				</div>

				{/* Bottom */}
				<div className="pt-6 border-border/5 border-t">
					<p className="text-secondary-foreground/30 text-xs">
						© {new Date().getFullYear()} Coretuim. All rights reserved.
					</p>
				</div>
			</div>
		</footer>
	);
}
