import { motion } from "framer-motion";
import { Link } from "iconsax-reactjs";
import { Button } from "@/components/ui/button";

export default function ContactMap() {
	return (
		<section className="pb-20 md:pb-24 xl:pb-28">
			<div className="mx-auto px-4 max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="mb-10 text-center"
				>
					<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
						Find Us
					</span>

					<h2 className="mt-3 font-heading font-black text-2xl md:text-3xl xl:text-4xl">
						Cherry Hill <span className="text-primary">Office</span>
					</h2>

					<p className="mx-auto mt-3 max-w-md text-[11px] text-muted-foreground md:text-xs xl:text-sm">
						1934 Olney Avenue, Cherry Hill, NJ 08003
					</p>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="relative shadow border border-border/50 rounded-3xl overflow-hidden"
				>
					<iframe
						title="Cherry Hill Office Location"
						src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3058.8!2d-75.0!3d39.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c6c123456789ab%3A0xabcdef1234567890!2s1934%20Olney%20Ave%2C%20Cherry%20Hill%2C%20NJ%2008003!5e0!3m2!1sen!2sus!4v0000000000"
						width="100%"
						height="450"
						style={{ border: 0 }}
						allowFullScreen
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
						className="block"
					/>

					<div className="right-6 bottom-6 absolute">
						<Button
							className="bg-primary hover:bg-primary/90 shadow rounded-xl text-primary-foreground"
							onClick={() =>
								window.open(
									"https://www.google.com/maps/search/?api=1&query=1934+Olney+Avenue+Cherry+Hill+NJ+08003",
									"_blank",
								)
							}
						>
							<Link className="mr-2 size-3 md:size-3.5 xl:size-4" />
							Open in Maps
						</Button>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
