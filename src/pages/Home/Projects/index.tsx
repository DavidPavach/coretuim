import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "iconsax-reactjs";
import QuoteVerification from "../Landing/Verify";
import ProjectsGrid from "./Grid";

const index = () => {
	return (
		<main>
			{/* Header */}
			<header className="relative bg-secondary py-20 md:py-24 xl:py-28 overflow-hidden">
				<div className="absolute inset-0 opacity-20">
					<img
						src="/projects.png"
						alt=""
						className="w-full h-full object-cover"
					/>
					<div className="absolute inset-0 bg-linear-to-r from-secondary via-secondary/80 to-transparent" />
				</div>
				<div className="relative mx-auto px-4 max-w-7xl">
					<Link
						to="/"
						className="inline-flex items-center gap-2 my-6 text-[11px] text-secondary-foreground/50 hover:text-primary md:text-xs xl:text-sm transition-colors"
					>
						<ArrowLeft className="size-3 md:size-3.5 xl:size-4" /> Back to Home
					</Link>
					<p className="font-semibold text-[10px] text-primary md:text-[11px] xl:text-xs uppercase tracking-[0.2em]">
						Portfolio
					</p>
					<h1 className="mt-2 mb-4 font-heading font-black text-secondary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight">
						Our <span className="text-primary">Projects</span>
					</h1>
					<p className="max-w-2xl text-secondary-foreground/60 text-sm md:text-base xl:text-lg">
						Decades of engineering excellence across oil & gas, marine,
						petrochemical, and energy infrastructure — delivered on time, to
						spec, worldwide.
					</p>

					{/* Stats row */}
					<div className="flex flex-wrap gap-10 mt-10">
						{[
							{ value: "500+", label: "Projects Completed" },
							{ value: "45+", label: "Countries" },
							{ value: "25 Yrs", label: "Experience" },
							{ value: "$2B+", label: "Equipment Supplied" },
						].map((s) => (
							<div key={s.label}>
								<div className="font-heading font-black text-primary text-xl md:text-2xl xl:text-3xl">
									{s.value}
								</div>
								<div className="mt-0.5 text-[10px] text-secondary-foreground/40 md:text-[11px] xl:text-xs">
									{s.label}
								</div>
							</div>
						))}
					</div>
				</div>
			</header>
			<ProjectsGrid />
			<QuoteVerification />
		</main>
	);
};

export default index;
