import { motion } from "framer-motion";
import ContactForm from "./ContactForm";

export default function Contact() {
	return (
		<section id="contact" className="py-20 md:py-24 xl:py-28">
			<div className="mx-auto px-4 max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="mb-16 text-center"
				>
					<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
						Get In Touch
					</span>
					<h2 className="mt-3 font-heading font-black text-3xl md:text-4xl xl:text-5xl leading-tight">
						Request a <span className="text-primary">Quotation</span>
					</h2>
					<p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
						Tell us what you need and our team will provide a competitive quote
						within 24 hours.
					</p>
				</motion.div>
				<ContactForm />
			</div>
		</section>
	);
}
