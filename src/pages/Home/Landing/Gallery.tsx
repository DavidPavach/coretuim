import { motion } from "framer-motion";

const gallery = [
	{
		img: "/gallery.png",
		title: "Fabrication Workshop",
		span: "col-span-2 row-span-2",
	},
	{
		img: "/gallery_1.png",
		title: "On-Site Engineering",
		span: "col-span-1 row-span-1",
	},
	{
		img: "/gallery_2.png",
		title: "Equipment Warehouse",
		span: "col-span-1 row-span-1",
	},
	{
		img: "/gallery_3.png",
		title: "Equipment Installation",
		span: "col-span-1 row-span-2",
	},
	{
		img: "/gallery_4.png",
		title: "Offshore Operations",
		span: "col-span-1 row-span-1",
	},
	{
		img: "/gallery_5.png",
		title: "Refinery Project",
		span: "col-span-1 row-span-1",
	},
];

export default function ProjectsGallery() {
	return (
		<section id="projects" className="bg-muted/50 py-20 md:py-24 xl:py-28">
			<div className="mx-auto px-4 max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="mb-16 text-center"
				>
					<span className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
						Our Projects
					</span>
					<h2 className="mt-3 font-heading font-black text-3xl md:text-4xl xl:text-5xl leading-tight">
						Project <span className="text-primary">Gallery</span>
					</h2>
					<p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
						A showcase of our industrial projects, equipment installations, and
						engineering capabilities across the globe.
					</p>
				</motion.div>

				{/* Desktop masonry grid */}
				<div className="hidden gap-4 md:grid grid-cols-4 grid-rows-3 h-[700px]">
					{gallery.map((item, i) => (
						<motion.div
							key={`grid_${
								// biome-ignore lint/suspicious/noArrayIndexKey: <>
								i
							}`}
							initial={{ opacity: 0, scale: 0.95 }}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: i * 0.1 }}
							className={`${item.span} group relative rounded-2xl overflow-hidden cursor-pointer`}
						>
							<img
								src={item.img}
								alt={item.title}
								className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
							<div className="right-0 bottom-0 left-0 absolute p-4 transition-transform translate-y-full group-hover:translate-y-0 duration-300">
								<h3 className="font-heading font-bold text-[11px] text-white md:text-xs xl:text-sm">
									{item.title}
								</h3>
							</div>
						</motion.div>
					))}
				</div>

				{/* Mobile grid */}
				<div className="md:hidden gap-3 grid grid-cols-2">
					{gallery.map((item, i) => (
						<motion.div
							key={`gallery_image_${
								// biome-ignore lint/suspicious/noArrayIndexKey: <>
								i
							}`}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.08 }}
							className="relative rounded-xl aspect-square overflow-hidden"
						>
							<img
								src={item.img}
								alt={item.title}
								className="absolute inset-0 w-full h-full object-cover"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
							<div className="right-0 bottom-0 left-0 absolute p-3">
								<h3 className="font-heading font-bold text-[10px] text-white md:text-[11px] xl:text-xs">
									{item.title}
								</h3>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
