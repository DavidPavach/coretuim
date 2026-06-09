import { motion } from "framer-motion";
import { Call, Clock, Location, Sms } from "iconsax-reactjs";

const offices = [
	{
		city: "New Jersey",
		country: "United States",
		flag: "🇺🇸",
		role: "Americas Office",
		address: "1934 Olney Avenue Cherry Hill, NJ 08003",
		phone: "+1 (835) 227 3119",
		email: "support@coretuim.com",
		hours: "Mon–Fri: 8:00 AM – 5:00 PM CST",
		img: "/office.avif",
	},
];

export default function ContactOffices() {
	return (
		<section className="pt-20 md:pt-24 xl:pt-28">
			<div className="mx-auto px-4 max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="mb-14 text-center"
				>
					<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
						Our Offices
					</span>
					<h2 className="mt-3 font-heading font-black text-2xl md:text-3xl xl:text-4xl">
						Global <span className="text-primary">Presence</span>
					</h2>
					<p className="mx-auto mt-3 max-w-xl text-[11px] text-muted-foreground md:text-xs xl:text-sm">
						With offices across three continents, we provide local expertise
						with a global reach.
					</p>
				</motion.div>

				<div className="gap-6 grid md:grid-cols-3">
					{offices.map((office, i) => (
						<motion.div
							key={`office__${
								// biome-ignore lint/suspicious/noArrayIndexKey: <>
								i
							}`}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.1 }}
							className="group bg-card shadow-sm hover:shadow-lg border border-border/50 rounded-2xl overflow-hidden transition-shadow"
						>
							<div className="relative h-44 overflow-hidden">
								<img
									src={office.img}
									alt={office.city}
									className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
								/>
								<div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />
								<div className="bottom-4 left-4 absolute">
									<span className="bg-primary px-2.5 py-1 rounded-full font-bold text-[9px] text-primary-foreground md:text-[10px] xl:text-[11px] uppercase tracking-wider">
										{office.role}
									</span>
								</div>
								<div className="top-4 right-4 absolute text-lg md:text-xl xl:text-2xl">
									{office.flag}
								</div>
							</div>

							<div className="p-5">
								<h3 className="font-heading font-black text-base md:text-lg xl:text-xl">
									{office.city}
								</h3>
								<p className="mb-4 text-[11px] text-muted-foreground md:text-xs xl:text-sm">
									{office.country}
								</p>

								<div className="space-y-2.5">
									{[
										{ Icon: Location, text: office.address },
										{ Icon: Call, text: office.phone },
										{ Icon: Sms, text: office.email },
										{ Icon: Clock, text: office.hours },
									].map(({ Icon, text }, j) => (
										<div
											key={`addresses_${
												// biome-ignore lint/suspicious/noArrayIndexKey: <>
												j
											}`}
											className="flex items-start gap-2.5"
										>
											<div className="flex justify-center items-center bg-primary/10 mt-0.5 rounded-lg size-5 md:size-6 xl:size-7 shrink-0">
												<Icon className="size-2.5 md:size-3 xl:size-3.5 text-primary" />
											</div>
											<span className="text-[11px] text-foreground/70 md:text-xs xl:text-sm leading-relaxed">
												{text}
											</span>
										</div>
									))}
								</div>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
