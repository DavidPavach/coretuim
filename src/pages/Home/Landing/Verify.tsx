import { motion } from "framer-motion";
import { ShieldSecurity, ShieldTick } from "iconsax-reactjs";
import { Lock } from "lucide-react";
import VerifyForm from "./VerifyForm";

export default function QuoteVerification() {
	return (
		<section className="relative bg-secondary py-20 md:py-24 xl:py-28 overflow-hidden">
			{/* Decorative */}
			<div className="top-0 right-0 absolute bg-primary/5 blur-3xl rounded-full w-96 h-96" />
			<div className="bottom-0 left-0 absolute bg-primary/5 blur-3xl rounded-full w-96 h-96" />

			<div className="z-5 relative mx-auto px-4 max-w-7xl">
				<div className="items-center gap-12 lg:gap-20 grid lg:grid-cols-2">
					{/* Left side */}
					<motion.div
						initial={{ opacity: 0, x: -40 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
					>
						<div className="flex items-center gap-3 mb-6">
							<div className="flex justify-center items-center bg-primary/20 rounded-xl size-10 md:size-11 xl:size-12">
								<ShieldTick className="size-5 md:size-5.5 xl:size-6 text-primary" />
							</div>
							<span className="font-semibold text-[10px] text-primary md:text-[11px] text-xs uppercase tracking-[0.2em]">
								Quote Verification
							</span>
						</div>
						<h2 className="mb-6 font-heading font-black text-secondary-foreground text-3xl md:text-4xl xl:text-5xl leading-tight">
							Verify Your <span className="text-primary">Quotation</span>
						</h2>
						<p className="mb-6 text-secondary-foreground/60 leading-relaxed">
							Verify the authenticity of any quotation issued by our company.
							Enter your quote reference number below to confirm its validity
							and protect against fraudulent documents.
						</p>
						<div className="flex items-center gap-4 text-[11px] text-secondary-foreground/40 md:text-xs xl:text-sm">
							<div className="flex items-center gap-2">
								<Lock className="size-4" />
								<span>SSL Encrypted</span>
							</div>
							<div className="flex items-center gap-2">
								<ShieldSecurity className="size-4" />
								<span>Secure Verification</span>
							</div>
						</div>
					</motion.div>

					{/* Right side */}
					<VerifyForm />
				</div>
			</div>
		</section>
	);
}
