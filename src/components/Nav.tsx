import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown2, Call, CloseSquare, Element3, Sms } from "iconsax-reactjs";
import { useEffect, useState } from "react";
import ContactForm from "#/pages/Home/Landing/ContactForm";
import VerifyForm from "#/pages/Home/Landing/VerifyForm";
import { Button } from "@/components/ui/button";
import { Overlay } from "./Overlay";

const navLinks = [
	{ label: "Home", href: "/" },
	{ label: "About", href: "/about" },
	{
		label: "Products",
		href: "/products",
		children: [
			"Valves",
			"Pipes & Fittings",
			"Pumps",
			"Compressors",
			"Safety Equipment",
			"Drilling Tools",
			"Offshore Equipment",
			"Power Systems",
		],
	},
	{ label: "Industries", href: "/industry" },
	{ label: "Projects", href: "/projects" },
	{ label: "Contact", href: "/contact" },
];

export default function Navbar() {
	const [scrolled, setScrolled] = useState<boolean>(false);
	const [mobileOpen, setMobileOpen] = useState<boolean>(false);
	const [openDropdown, setOpenDropdown] = useState<string | null>(null);
	const [quote, setQuote] = useState<boolean>(false);
	const [verifyQuote, setVerifyQuote] = useState<boolean>(false);

	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 50);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	// Functions
	const toggleQuote = () => setQuote((prev) => !prev);

	const toggleVerify = () => setVerifyQuote((prev) => !prev);

	return (
		<>
			{quote && (
				<Overlay open={quote} onClose={toggleQuote}>
					<ContactForm header={true} />
				</Overlay>
			)}
			{verifyQuote && (
				<Overlay
					open={verifyQuote}
					onClose={toggleVerify}
					classNames="max-w-3xl"
				>
					<VerifyForm header={true} />
				</Overlay>
			)}
			<nav
				className={`fixed top-0 left-0 right-0 z-10 transition-all duration-500 ${
					scrolled
						? "bg-background backdrop-blur-xl shadow py-2"
						: "bg-transparent text-white py-4"
				}`}
			>
				{/* Top bar */}
				<div
					className={`transition-all duration-300 overflow-hidden ${scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"}`}
				>
					<div className="flex justify-end items-center gap-6 mx-auto mb-1 px-4 pb-2 max-w-7xl text-[11px] text-white/70 md:text-xs xl:text-sm">
						<a
							href="tel:+1(835)227-3119"
							className="flex items-center gap-1.5 hover:text-primary transition-colors"
						>
							<Call className="size-3 md:size-3.5 xl:size-4" variant="Bold" />{" "}
							+1 (835) 227-3119
						</a>
						<a
							href="mailto:info@coretuim.com"
							className="flex items-center gap-1.5 hover:text-primary transition-colors"
						>
							<Sms className="size-3 md:size-3.5 xl:size-4" variant="Bold" />{" "}
							info@coretuim.com
						</a>
					</div>
				</div>

				<div className="flex justify-between items-center mx-auto px-4 max-w-7xl">
					{/* Logo */}
					<img
						src="/logo_bg.png"
						alt="Coretuim Logo"
						className="rounded-sm w-8 md:w-9 xl:w-10"
					/>

					{/* Desktop nav */}
					<div className="hidden lg:flex items-center gap-1">
						{navLinks.map((link) => (
							<button
								type="button"
								key={link.label}
								className="group relative"
								onMouseEnter={() =>
									link.children && setOpenDropdown(link.label)
								}
								onMouseLeave={() => setOpenDropdown(null)}
							>
								<Link
									to={link.href}
									className="flex items-center gap-1 px-3 py-2 font-medium hover:text-primary transition-colors"
								>
									{link.label}
									{link.children && (
										<ArrowDown2 className="size-3 md:size-3.5 xl:size-4" />
									)}
								</Link>
								{link.children && (
									<AnimatePresence>
										{openDropdown === link.label && (
											<motion.div
												initial={{ opacity: 0, y: 8 }}
												animate={{ opacity: 1, y: 0 }}
												exit={{ opacity: 0, y: 8 }}
												className="top-full left-0 absolute bg-card shadow mt-1 p-2 border border-border/50 rounded-xl min-w-50"
											>
												{link.children.map((child) => (
													<Link
														key={child}
														to={"/products"}
														search={{ product: undefined }}
														className="block hover:bg-primary/10 px-4 py-2 rounded-lg text-black hover:text-primary dark:text-white text-xs xl:text-sm text-left transition-colors"
													>
														{child}
													</Link>
												))}
											</motion.div>
										)}
									</AnimatePresence>
								)}
							</button>
						))}
					</div>

					{/* CTA */}
					<div className="hidden lg:flex items-center gap-3">
						<Button
							onClick={toggleVerify}
							variant="outline"
							className="bg-muted border border-border hover:border-primary text-black hover:text-primary dark:hover:text-primary dark:text-white duration-200"
						>
							Verify Quote
						</Button>
						<Button
							onClick={toggleQuote}
							className="bg-primary hover:bg-primary/90 font-semibold text-primary-foreground"
						>
							Request Quote
						</Button>
					</div>

					{/* Mobile toggle */}
					<button
						type="button"
						className={`lg:hidden p-2 bg-primary/30 rounded-md ${scrolled ? "text-black dark:text-white" : "text-white"}`}
						onClick={() => setMobileOpen(!mobileOpen)}
					>
						{mobileOpen ? (
							<CloseSquare className="size-5 cursor-pointer" />
						) : (
							<Element3 className="size-5 cursor-pointer" />
						)}
					</button>
				</div>

				{/* Mobile menu */}
				<AnimatePresence>
					{mobileOpen && (
						<motion.div
							initial={{ opacity: 0, height: 0 }}
							animate={{ opacity: 1, height: "auto" }}
							exit={{ opacity: 0, height: 0 }}
							className="lg:hidden bg-background backdrop-blur-xl border-border/10 border-t rounded-xl text-black dark:text-white"
						>
							<div className="space-y-1 mx-auto px-4 py-4 max-w-7xl">
								{navLinks.map((link) => (
									<Link
										key={link.label}
										to={link.href}
										onClick={() => setMobileOpen(false)}
										className="block hover:bg-primary/10 px-4 py-3 rounded-lg hover:text-primary transition-colors"
									>
										{link.label}
									</Link>
								))}

								<div className="flex flex-col gap-2 pt-4">
									<Button
										onClick={toggleVerify}
										variant="outline"
										className="bg-muted text-muted-foreground hover:text-foreground duration-200"
									>
										Verify Quote
									</Button>
									<Button
										onClick={toggleQuote}
										className="bg-primary w-full text-primary-foreground"
									>
										Request Quote
									</Button>
								</div>
							</div>
						</motion.div>
					)}
				</AnimatePresence>
			</nav>
		</>
	);
}
