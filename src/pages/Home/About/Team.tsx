import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

const team = [
	{
		name: "Ahmed Al-Rashidi",
		role: "Chief Executive Officer",
		bio: "25+ years in oilfield equipment and international business development.",
		img: "/about/1.avif",
		region: "Dubai, UAE",
	},
	{
		name: "Sarah Mitchell",
		role: "VP Engineering & Technical",
		bio: "Former Shell engineer with deep expertise in pressure equipment and piping systems.",
		img: "/about/2.avif",
		region: "Houston, TX",
	},
	{
		name: "James Thornton",
		role: "Chief Commercial Officer",
		bio: "Global procurement specialist with 20 years managing multi-million dollar supply contracts.",
		img: "/about/3.avif",
		region: "London, UK",
	},
	{
		name: "Priya Nair",
		role: "Director — Asia Pacific",
		bio: "Leads the Singapore office, serving clients across Southeast Asia and Australia.",
		img: "/about/4.avif",
		region: "Singapore",
	},
];

export default function AboutTeam() {
	return (
		<section className="py-20 md:py-24 xl:py-28">
			<div className="mx-auto px-4 max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="mb-14 text-center"
				>
					<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
						Leadership
					</span>
					<h2 className="mt-3 font-heading font-black text-2xl md:text-3xl xl:text-4xl leading-tight">
						Meet Our <span className="text-primary">Team</span>
					</h2>
					<p className="mx-auto mt-4 max-w-xl text-[11px] text-muted-foreground md:text-xs xl:text-sm">
						Experienced industry leaders dedicated to delivering exceptional
						value to our clients.
					</p>
				</motion.div>

				<div className="gap-6 grid sm:grid-cols-2 lg:grid-cols-4">
					{team.map((member, i) => (
						<motion.div
							key={`team__${
								// biome-ignore lint/suspicious/noArrayIndexKey: <>
								i
							}`}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.1 }}
							className="group bg-card hover:shadow-lg border border-border/50 hover:border-primary/30 rounded-2xl overflow-hidden transition-all duration-300"
						>
							<div className="relative h-56 overflow-hidden">
								<img
									src={member.img}
									alt={member.name}
									className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
								/>
								<div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
								<div className="right-3 bottom-3 absolute opacity-0 group-hover:opacity-100 transition-opacity">
									<a
										href="/"
										className="flex justify-center items-center bg-primary rounded-lg size-6 md:size-7 xl:size-8"
									>
										<Linkedin className="size-3 md:size-3.5 xl:size-4 text-primary-foreground" />
									</a>
								</div>
							</div>
							<div className="p-5">
								<h3 className="font-heading font-bold">{member.name}</h3>
								<p className="mb-2 font-semibold text-[11px] text-primary md:text-xs xl:text-sm">
									{member.role}
								</p>
								<p className="mb-3 text-[10px] text-muted-foreground xl:text-xs leading-relaxed md:text[11px]">
									{member.bio}
								</p>
								<span className="font-medium text-[9px] text-muted-foreground/70 md:text-[10px] xl:text-[11px] uppercase tracking-wider">
									{member.region}
								</span>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
