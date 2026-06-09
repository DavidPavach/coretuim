import { motion } from "framer-motion";
import { Call, Location, Sms } from "iconsax-reactjs";

const quickContacts = [
	{ icon: Call, label: "Call Us", value: "+1 (835) 227-3119" },
	{ icon: Sms, label: "Email Us", value: "info@coretuim.com" },
	{
		icon: Location,
		label: "Visit Us",
		value: "1934 Olney Avenue Cherry Hill, NJ 08003",
	},
];

export default function ContactHero() {
	return (
		<section className="relative flex items-end min-h-[55vh] overflow-hidden">
			<div className="absolute inset-0">
				<img
					src="/contact.avif"
					alt="Contact"
					className="w-full h-full object-cover"
				/>
				<div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/60 to-black/40" />
				<div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/30" />
			</div>

			<div className="z-5 relative mx-auto px-4 pt-40 pb-16 w-full max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7 }}
				>
					<div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm mb-5 px-4 py-1.5 border border-primary/30 rounded-full">
						<div className="bg-primary rounded-full size-2 animate-pulse" />
						<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-wider">
							Get In Touch
						</span>
					</div>
					<h1 className="mb-4 font-heading font-black text-white text-4xl md:text-5xl xl:text-6xl leading-tight">
						Let's Start a <span className="text-primary">Conversation</span>
					</h1>
					<p className="mb-10 max-w-xl text-white/70 text-sm md:text-base xl:text-lg">
						Our team is ready to assist with quotations, technical inquiries,
						and partnership opportunities worldwide.
					</p>

					<div className="flex flex-wrap gap-4">
						{quickContacts.map((item, i) => (
							<motion.div
								key={`quickContacts__${
									// biome-ignore lint/suspicious/noArrayIndexKey: <>
									i
								}`}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.2 + i * 0.1 }}
								className="flex items-center gap-3 bg-white/8 backdrop-blur-md px-5 py-3 border border-white/15 rounded-2xl"
							>
								<div className="flex justify-center items-center bg-primary/20 rounded-xl size-8 md:size-9 xl:size-10">
									<item.icon className="size-4 md:size-4.5 xl:size-5 text-primary" />
								</div>
								<div>
									<p className="text-[10px] text-white/80 dark:text-white/50 uppercase tracking-wider">
										{item.label}
									</p>
									<p className="font-semibold text-[10px] text-white/80 dark:text-white/50 md:text-xs xl:text-sm">
										{item.value}
									</p>
								</div>
							</motion.div>
						))}
					</div>
				</motion.div>
			</div>
		</section>
	);
}
