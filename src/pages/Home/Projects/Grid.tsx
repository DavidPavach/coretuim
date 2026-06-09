import { AnimatePresence, motion } from "framer-motion";
import { Calendar, MapPin, Tag, X } from "lucide-react";
import { useState } from "react";

type Project = {
	img: string;
	title: string;
	location: string;
	year: string;
	category: string;
	desc: string;
	span: string;
};

const projects = [
	{
		img: "/projects/1.png",
		title: "Abu Dhabi Refinery Expansion",
		location: "Abu Dhabi, UAE",
		year: "2024",
		category: "Oil & Gas",
		desc: "Full mechanical equipment package supply for a 120,000 bpd refinery expansion — valves, pumps, heat exchangers, and piping materials.",
		span: "col-span-2 row-span-2",
	},
	{
		img: "/projects/2.png",
		title: "Offshore Platform FPSO",
		location: "West Africa",
		year: "2023",
		category: "Offshore",
		desc: "Subsea equipment and marine-grade piping supply for a Floating Production Storage & Offloading vessel.",
		span: "col-span-1 row-span-1",
	},
	{
		img: "/projects/3.png",
		title: "Gas Processing Plant",
		location: "Oman",
		year: "2023",
		category: "Oil & Gas",
		desc: "Complete instrument air packages, compressor skids, and safety systems for a new natural gas processing facility.",
		span: "col-span-1 row-span-1",
	},
	{
		img: "/projects/4.png",
		title: "Petrochemical Plant Upgrade",
		location: "Jubail, Saudi Arabia",
		year: "2023",
		category: "Petrochemical",
		desc: "High-alloy piping systems and specialized valve packages for a chemical reactor upgrade program.",
		span: "col-span-1 row-span-2",
	},
	{
		img: "/projects/5.png",
		title: "Industrial Fabrication Hub",
		location: "Dubai, UAE",
		year: "2022",
		category: "Manufacturing",
		desc: "Custom fabrication of pressure vessels, pipe spools, and structural steel assemblies for a new industrial hub.",
		span: "col-span-1 row-span-1",
	},
	{
		img: "/projects/6.png",
		title: "Solar & Gas Power Station",
		location: "Egypt",
		year: "2022",
		category: "Energy",
		desc: "Hybrid power generation package including gas turbine auxiliaries and solar BOP components for a 200MW facility.",
		span: "col-span-1 row-span-1",
	},
	{
		img: "/projects/7.png",
		title: "Engineering Review — LNG Project",
		location: "Qatar",
		year: "2022",
		category: "Oil & Gas",
		desc: "Comprehensive technical document review, material take-off, and procurement support for an LNG liquefaction train.",
		span: "col-span-1 row-span-1",
	},
	{
		img: "/projects/8.png",
		title: "Copper Mine Dewatering System",
		location: "Zambia",
		year: "2021",
		category: "Mining",
		desc: "Heavy-duty slurry pump packages and pipeline systems for underground mine dewatering operations.",
		span: "col-span-1 row-span-1",
	},
];

const categories = [
	"All",
	"Oil & Gas",
	"Offshore",
	"Petrochemical",
	"Energy",
	"Manufacturing",
	"Mining",
];

export default function ProjectsGrid() {
	const [filter, setFilter] = useState("All");
	const [selected, setSelected] = useState<Project | null>(null);

	const filtered =
		filter === "All" ? projects : projects.filter((p) => p.category === filter);

	return (
		<section className="py-20">
			<div className="mx-auto px-4 max-w-7xl">
				<div className="flex flex-wrap gap-2 mb-10">
					{categories.map((cat) => (
						<button
							type="button"
							key={cat}
							onClick={() => setFilter(cat)}
							className={`px-4 py-2 rounded-xl text-[10px] md:text-[11px] xl:text-xs font-semibold transition-all ${
								filter === cat
									? "bg-primary text-primary-foreground shadow"
									: "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
							}`}
						>
							{cat}
						</button>
					))}
				</div>

				{/* Desktop masonry */}
				<div className="hidden gap-4 md:grid grid-cols-4 auto-rows-[180px]">
					<AnimatePresence>
						{filtered.map((item, i) => (
							<motion.div
								key={item.title}
								layout
								initial={{ opacity: 0, scale: 0.92 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 0.92 }}
								transition={{ duration: 0.35, delay: i * 0.06 }}
								className={`${item.span} group relative rounded-2xl overflow-hidden cursor-pointer`}
								onClick={() => setSelected(item)}
							>
								<img
									src={item.img}
									alt={item.title}
									className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
								/>
								<div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
								<div className="right-0 bottom-0 left-0 absolute p-3 md:p-4 xl:p-5">
									<span className="inline-block bg-primary/80 mb-2 px-2 py-0.5 rounded-full font-semibold text-[9px] text-primary-foreground md:text-[10px] xl:text-[11px]">
										{item.category}
									</span>
									<h3 className="font-heading font-bold text-[11px] text-white md:text-xs xl:text-sm leading-tight">
										{item.title}
									</h3>
									<div className="flex items-center gap-1 mt-1 text-[9px] text-white/50 md:text-[10px] xl:text-[11px]">
										<MapPin className="size-2.5 md:size-3 xl:size-3.5" />{" "}
										{item.location}
									</div>
								</div>
							</motion.div>
						))}
					</AnimatePresence>
				</div>

				{/* Mobile grid */}
				<div className="md:hidden gap-4 grid grid-cols-1 sm:grid-cols-2">
					{filtered.map((item, i) => (
						<motion.div
							key={item.title}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: i * 0.07 }}
							className="relative rounded-2xl aspect-video overflow-hidden cursor-pointer"
							onClick={() => setSelected(item)}
						>
							<img
								src={item.img}
								alt={item.title}
								className="absolute inset-0 w-full h-full object-cover"
							/>
							<div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
							<div className="right-0 bottom-0 left-0 absolute p-4">
								<span className="inline-block bg-primary/80 mb-1 px-2 py-0.5 rounded-full font-semibold text-[10px] text-primary-foreground">
									{item.category}
								</span>
								<h3 className="font-heading font-bold text-[11px] text-white md:text-xs xl:text-sm">
									{item.title}
								</h3>
							</div>
						</motion.div>
					))}
				</div>
			</div>

			{/* Lightbox */}
			<AnimatePresence>
				{selected && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="z-5 fixed inset-0 flex justify-center items-center bg-black/80 backdrop-blur-sm p-4"
						onClick={() => setSelected(null)}
					>
						<motion.div
							initial={{ scale: 0.9, opacity: 0 }}
							animate={{ scale: 1, opacity: 1 }}
							exit={{ scale: 0.9, opacity: 0 }}
							transition={{ type: "spring", damping: 25 }}
							className="bg-card shadow-2xl rounded-3xl w-full max-w-2xl overflow-hidden"
							onClick={(e) => e.stopPropagation()}
						>
							<div className="relative aspect-video">
								<img
									src={selected.img}
									alt={selected.title}
									className="w-full h-full object-cover"
								/>
								<button
									type="button"
									onClick={() => setSelected(null)}
									className="top-4 right-4 absolute flex justify-center items-center bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-xl size-7 md:size-8 xl:size-9 text-white transition-colors"
								>
									<X className="size-3.5 xl:size-4.5 md:text-4" />
								</button>
							</div>
							<div className="p-7">
								<div className="flex flex-wrap items-center gap-3 mb-3">
									<span className="flex items-center gap-1 bg-primary/10 px-3 py-1 rounded-full font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs">
										<Tag className="size-2.5 md:size-3 xl:size-3.5" />{" "}
										{selected.category}
									</span>
									<span className="flex items-center gap-1 text-[10px] text-muted-foreground md:text-[11px] xl:text-xs">
										<MapPin className="size-2.5 md:size-3 xl:size-3.5" />{" "}
										{selected.location}
									</span>
									<span className="flex items-center gap-1 text-[10px] text-muted-foreground md:text-[11px] xl:text-xs">
										<Calendar className="size-2.5 md:size-3 xl:size-3.5" />{" "}
										{selected.year}
									</span>
								</div>
								<h2 className="mb-3 font-heading font-black text-foreground text-lg md:text-xl xl:text-2xl">
									{selected.title}
								</h2>
								<p className="text-[11px] text-muted-foreground md:text-xs xl:text-sm leading-relaxed">
									{selected.desc}
								</p>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</section>
	);
}
