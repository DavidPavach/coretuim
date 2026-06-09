import { Building, Flash, GasStation, Ship } from "iconsax-reactjs";
import { FlaskConical, HardHat, Mountain, Power } from "lucide-react";

const PRODUCTS = [
	{
		slug: "valves",
		title: "Valves",
		tagline: "Industrial-Grade Flow Control Solutions",
		desc: "Gate, ball, globe, check, and butterfly valves from leading manufacturers.",
		heroImg: "/valves/hero.png",
		images: ["/valves/1.png", "/valves/hero.png", "/valves/3.png"],
		overview: `Our comprehensive valve solutions cover every flow control requirement in oil & gas, petrochemical, and industrial processing environments. We supply and distribute a complete range of valve types sourced from globally certified manufacturers who meet API, ASME, and ISO quality standards.

From manual gate valves handling high-pressure crude oil lines to automated butterfly valves in chemical processing plants, we have the expertise to specify, supply, and support the right valve for every application.`,
		highlights: [
			"Full range: gate, ball, globe, check, butterfly, needle, plug valves",
			"Materials: carbon steel, stainless steel, duplex, super duplex, inconel",
			"Pressure ratings up to ANSI Class 2500 / PN 420",
			"Fire-safe, anti-static, and fugitive emission certified options",
			"End connections: flanged, butt-weld, socket-weld, threaded",
			"Actuation: manual, pneumatic, hydraulic, electric actuators",
		],
		specs: [
			{ label: "Size Range", value: '½" to 60"' },
			{ label: "Pressure Class", value: "ANSI 150 – 2500" },
			{ label: "Temperature Range", value: "-196°C to +650°C" },
			{ label: "Standards", value: "API 6D, API 608, ASME B16.34" },
			{ label: "Testing", value: "API 598, API 6FA fire-safe" },
			{ label: "Certifications", value: "ISO 9001, PED, ATEX" },
		],
		relatedProducts: ["Pipes & Fittings", "Pumps", "Safety Equipment"],
	},
	{
		slug: "pipes-fittings",
		title: "Pipes & Fittings",
		tagline: "Complete Piping Systems for Every Application",
		desc: "Carbon steel, stainless steel, alloy pipes, flanges, and fittings.",
		heroImg: "/pipes/hero.png",
		images: ["/pipes/1.png", "/pipes/hero.png", "/pipes/3.png"],
		overview: `We supply a comprehensive inventory of pipes, fittings, and flanges to meet the most demanding piping system requirements. Our stock includes seamless and welded pipes in carbon steel, stainless steel, duplex, and alloy materials, all manufactured and tested to international standards.

Our technical team can assist with material selection, specification review, and ensuring full traceability from mill certificate to delivery, giving your projects full material compliance confidence.`,
		highlights: [
			"Seamless and ERW/EFW welded pipes in all grades",
			"Flanges: weld neck, slip-on, blind, spectacle, orifice",
			"Fittings: elbows, tees, reducers, caps, crosses — butt-weld and socket-weld",
			"Full material traceability with certified mill test reports",
			"Grades: A106, A333, A312, A790, Incoloy, Hastelloy",
			"Pipe supports, clamps, hangers, and structural attachments",
		],
		specs: [
			{ label: "Pipe Range", value: '½" to 60" OD' },
			{ label: "Wall Thickness", value: "SCH 5 to SCH 160 / XXS" },
			{ label: "Grades", value: "CS, SS 304/316, Duplex 2205" },
			{ label: "Standards", value: "ASTM, ASME B16.9, B16.5" },
			{ label: "Testing", value: "Hydrostatic, UT, RT, PMI" },
			{ label: "Certifications", value: "EN 10204 3.1 / 3.2 MTC" },
		],
		relatedProducts: ["Valves", "Pumps", "Offshore Equipment"],
	},
	{
		slug: "pumps",
		title: "Pumps",
		tagline: "Reliable Fluid Handling for Industrial Operations",
		desc: "Centrifugal, reciprocating, and submersible pumps for all applications.",
		heroImg: "/pumps/hero.png",
		images: ["/pumps/1.png", "/pumps/hero.png", "/pumps/2.png"],
		overview: `Our pump supply division covers the full spectrum of industrial pumping technology — from light-duty centrifugal process pumps to high-pressure reciprocating metering pumps and heavy-duty submersible dewatering units.

We represent leading global pump manufacturers and maintain a stock of common pump configurations for rapid mobilization. Our engineering team provides pump selection, system curve analysis, and technical support throughout the equipment lifecycle.`,
		highlights: [
			"Centrifugal pumps: single and multi-stage, horizontal and vertical",
			"Positive displacement: gear, screw, progressive cavity, diaphragm",
			"High-pressure reciprocating and plunger pumps",
			"Submersible dewatering and slurry pumps",
			"Sealless magnetic drive and canned motor pumps",
			"API 610, API 675, API 676 compliant units",
		],
		specs: [
			{ label: "Flow Range", value: "Up to 15,000 m³/hr" },
			{ label: "Head", value: "Up to 3,000m differential" },
			{ label: "Pressure", value: "Up to 700 bar" },
			{ label: "Standards", value: "API 610, ISO 13709" },
			{ label: "Drive", value: "Electric motor, diesel, gas turbine" },
			{ label: "Materials", value: "Cast iron, SS, duplex, bronze" },
		],
		relatedProducts: ["Compressors", "Valves", "Power Systems"],
	},
	{
		slug: "compressors",
		title: "Compressors",
		tagline: "High-Performance Gas & Air Compression Systems",
		desc: "Air compressors, gas compressors, and complete compression systems.",
		heroImg: "/compressor/hero.png",
		images: ["/compressor/1.png", "/compressor/hero.png", "/compressor/2.png"],
		overview: `From portable air compressors on construction sites to massive natural gas compression trains on export pipelines, we supply, package, and commission the full range of compression technology. Our package engineering team can design complete skid-mounted compression systems to your process specifications.

We offer vendor-neutral technical advisory services to help you select the optimum compressor type and configuration for your application, ensuring long-term reliability and lowest total cost of ownership.`,
		highlights: [
			"Reciprocating compressors for high-pressure gas service",
			"Rotary screw and centrifugal air and gas compressors",
			"Complete gas compression skid packages with instrumentation",
			"Instrument air packages with drying and filtration systems",
			"Nitrogen generation and compression units",
			"API 618, API 617, API 619 compliant designs",
		],
		specs: [
			{ label: "Pressure Range", value: "Atmospheric to 700 bar" },
			{ label: "Capacity", value: "Up to 100,000 Nm³/hr" },
			{ label: "Power", value: "1 kW to 10 MW drive power" },
			{ label: "Standards", value: "API 617, 618, 619" },
			{ label: "Gas Types", value: "Air, natural gas, CO₂, H₂, N₂" },
			{ label: "Packages", value: "ATEX / NEC certified skids" },
		],
		relatedProducts: ["Pumps", "Power Systems", "Valves"],
	},
	{
		slug: "safety-equipment",
		title: "Safety Equipment",
		tagline: "Protecting People in Hazardous Environments",
		desc: "PPE, fire safety, gas detection, and emergency response equipment.",
		heroImg: "/safety/hero.png",
		images: ["/safety/1.png", "/safety/hero.png", "/safety/2.png"],
		overview: `Safety is non-negotiable in the industrial and energy sectors. We supply a comprehensive range of personal protective equipment, fire suppression systems, gas detection instruments, and emergency response equipment to protect workers and assets across all hazardous environments.

Our safety equipment portfolio meets the most stringent international standards, including ATEX, IECEx, NFPA, and EN certifications, ensuring compliance in explosive atmospheres, offshore environments, and high-risk industrial facilities.`,
		highlights: [
			"Full PPE: helmets, gloves, boots, FR coveralls, face shields",
			"Self-contained breathing apparatus (SCBA) and supplied air systems",
			"Portable and fixed gas detection: H₂S, LEL, O₂, toxic gas",
			"Fire suppression: CO₂, dry powder, foam, water mist systems",
			"Safety harnesses, fall arrest, and rescue equipment",
			"First aid, eyewash stations, and emergency shower systems",
		],
		specs: [
			{ label: "PPE Standards", value: "EN 397, EN 388, EN ISO 20345" },
			{ label: "Gas Detection", value: "ATEX, IECEx certified sensors" },
			{ label: "SCBA Standard", value: "EN 137, NFPA 1981" },
			{ label: "Fire Systems", value: "NFPA 12, 11, 750 compliant" },
			{ label: "Harnesses", value: "EN 361, ANSI Z359" },
			{ label: "Shelf Life", value: "Regular certification & recertification" },
		],
		relatedProducts: ["Drilling Tools", "Offshore Equipment", "Valves"],
	},
	{
		slug: "drilling-tools",
		title: "Drilling Tools",
		tagline: "Precision Downhole Tools for Oil & Gas Drilling",
		desc: "Drill bits, drill pipes, downhole tools, and BOP equipment.",
		heroImg: "/drilling/hero.png",
		images: ["/drilling/1.png", "/drilling/hero.png", "/drilling/2.png"],
		overview: `We supply a complete suite of drilling tools and downhole equipment for oil and gas well operations. Whether you are drilling exploration wells, development wells, or conducting well intervention and workover operations, our product range covers every phase of the drilling program.

Our technical team includes experienced drilling engineers who can assist with bottom hole assembly design, tool selection, and troubleshooting — ensuring maximum drilling performance and wellbore integrity.`,
		highlights: [
			"PDC, tricone, and diamond-impregnated drill bits",
			"Drill pipe, heavy-weight drill pipe (HWDP), and drill collars",
			"Downhole motors (PDMs), MWD/LWD tools",
			"Blowout preventers (BOP), wellhead equipment and spools",
			"Stabilizers, reamers, jars, and shock tools",
			"Completion tools: packers, perforating guns, tubing accessories",
		],
		specs: [
			{ label: "Bit Sizes", value: '3-7/8" to 26"' },
			{ label: "Pipe Grade", value: "G105, S135, V150" },
			{ label: "Connection Type", value: "API, Grant Prideco, VAM" },
			{ label: "BOP Rating", value: "Up to 15,000 PSI WP" },
			{ label: "Standards", value: "API Spec 5DP, API 7-1" },
			{ label: "Inspection", value: "DS-1, API RP 7G compliant" },
		],
		relatedProducts: ["Safety Equipment", "Offshore Equipment", "Valves"],
	},
	{
		slug: "offshore-equipment",
		title: "Offshore Equipment",
		tagline: "Marine-Grade Equipment for Offshore Operations",
		desc: "Platform equipment, subsea systems, and marine-grade hardware.",
		heroImg: "/offshore/hero.png",
		images: ["/offshore/1.png", "/offshore/hero.png", "/offshore/2.png"],
		overview: `Offshore operations demand equipment that can withstand the harshest marine environments — high salinity, extreme temperatures, wave loading, and continuous exposure to corrosive conditions. Our offshore equipment range is engineered specifically for these challenges, meeting the most rigorous classification society and industry standards.

We work closely with operators, drilling contractors, and EPC companies to supply, test, and certify all offshore-critical equipment, with full documentation packages and traceability.`,
		highlights: [
			"Subsea wellhead and Christmas tree equipment",
			"Umbilicals, flexible risers, and subsea control systems",
			"Marine cranes, winches, and lifting equipment",
			"Mooring systems: anchors, chains, hawsers, buoys",
			"Corrosion protection: coating systems, sacrificial anodes, ICCP",
			"Offshore structural steel, grating, handrails, and deck equipment",
		],
		specs: [
			{ label: "Water Depth", value: "Shallow to ultra-deepwater 3,000m" },
			{ label: "Standards", value: "DNV, ABS, Lloyd's, API 17D" },
			{ label: "Corrosion Prot.", value: "NORSOK M-501, ISO 12944" },
			{ label: "Lifting", value: "DNV 2.7-1, EN 13852 certified" },
			{ label: "Subsea Pressure", value: "Up to 15,000 PSI rated" },
			{ label: "Documentation", value: "Full DOSSIER packages" },
		],
		relatedProducts: ["Drilling Tools", "Safety Equipment", "Pipes & Fittings"],
	},
	{
		slug: "power-systems",
		title: "Power Systems",
		tagline: "Reliable Power Generation & Distribution Equipment",
		desc: "Generators, transformers, switchgear, and power distribution units.",
		heroImg: "/power/hero.png",
		images: ["/power/1.png", "/power/hero.png", "/power/2.png"],
		overview: `Power generation and distribution is the backbone of every industrial facility. We supply diesel generator sets, gas turbine generators, transformers, switchgear, and UPS systems from globally certified manufacturers, engineered for continuous, reliable power delivery in remote and demanding environments.

From a 20kVA standby generator for a temporary site office to a multi-megawatt power station package for an offshore platform, we have the capability to specify, supply, and commission complete power solutions.`,
		highlights: [
			"Diesel and gas generator sets from 10 kVA to 10 MVA",
			"Gas turbine generator packages for continuous power",
			"Transformers: distribution, power, step-up/step-down",
			"Medium and low-voltage switchgear, MCCs, and PLCs",
			"UPS systems and battery banks for critical load protection",
			"Complete power station packages with fuel systems and enclosures",
		],
		specs: [
			{ label: "Generator Range", value: "10 kVA to 10,000 kVA" },
			{ label: "Voltage", value: "400V to 33kV output" },
			{ label: "Frequency", value: "50 Hz / 60 Hz" },
			{ label: "Standards", value: "IEC 60034, ISO 8528" },
			{ label: "Fuel", value: "Diesel, HFO, natural gas, dual-fuel" },
			{ label: "Environment", value: "ATEX Zone 1/2, tropical rated" },
		],
		relatedProducts: ["Compressors", "Pumps", "Safety Equipment"],
	},
];

export const INDUSTRIES = [
	{
		slug: "oil-gas",
		title: "Oil & Gas",
		icon: GasStation,
		tagline: "End-to-End Solutions for Upstream, Midstream & Downstream",
		desc: "Upstream, midstream, and downstream operations",
		heroImg: "/oil/hero.png",
		images: ["/oil/1.png", "/oil/hero.png", "/oil/2.png"],
		overview: `The oil and gas industry is our primary market. With over 25 years of dedicated service to operators, drilling contractors, EPC firms, and service companies, we understand the unique procurement challenges, quality requirements, and logistical complexities that define this sector.

Our oil & gas team includes engineers with hands-on field experience in exploration, drilling, production, and refining operations — giving us the technical depth to support your projects from FEED through to commissioning and beyond.`,
		keyServices: [
			"Complete drilling equipment packages (BHA, casing, wellhead)",
			"Process equipment for production facilities and FPSOs",
			"Refinery turnaround and shutdown supply programs",
			"Emergency breakdown response with 24/7 support",
			"Material management and vendor documentation",
			"Inspection and expediting services worldwide",
		],
		stats: [
			{ value: "500+", label: "O&G Projects" },
			{ value: "30+", label: "Countries" },
			{ value: "15,000+", label: "Parts Supplied" },
			{ value: "24/7", label: "Emergency Line" },
		],
		relatedEquipment: [
			"Valves",
			"Pipes & Fittings",
			"Drilling Tools",
			"Safety Equipment",
		],
	},
	{
		slug: "marine",
		title: "Marine",
		icon: Ship,
		tagline: "Marine-Certified Equipment for Demanding Sea Environments",
		desc: "Shipbuilding, offshore, and port infrastructure",
		heroImg: "/marine/hero.png",
		images: ["/marine/1.png", "/marine/hero.png", "/marine/2.png"],
		overview: `Marine and offshore environments present unique engineering challenges — equipment must be corrosion-resistant, vibration-tolerant, space-efficient, and certified by recognized classification societies. We specialize in supplying marine-approved equipment that meets DNV, ABS, Bureau Veritas, and Lloyd's Register requirements.

Our marine division serves shipyards, vessel operators, port authorities, and offshore installation contractors with a full range of deck machinery, marine piping, navigation, and safety systems.`,
		keyServices: [
			"Class-certified marine piping systems and valves",
			"Deck equipment: cranes, winches, mooring systems",
			"Marine diesel generators and propulsion support",
			"Corrosion protection coatings and cathodic protection",
			"Navigation, communication, and fire detection systems",
			"Port and terminal infrastructure equipment",
		],
		stats: [
			{ value: "200+", label: "Vessels Served" },
			{ value: "15+", label: "Shipyards" },
			{ value: "4", label: "Class Societies" },
			{ value: "99%", label: "On-Time Delivery" },
		],
		relatedEquipment: [
			"Offshore Equipment",
			"Safety Equipment",
			"Pumps",
			"Power Systems",
		],
	},
	{
		slug: "petrochemical",
		title: "Petrochemical",
		icon: FlaskConical,
		tagline: "Precision Equipment for Chemical Processing Facilities",
		desc: "Chemical processing and refining facilities",
		heroImg: "/petrochemical/hero.png",
		images: [
			"/petrochemical/1.png",
			"/petrochemical/hero.png",
			"/petrochemical/2.png",
		],
		overview: `Petrochemical and chemical processing plants demand the highest levels of material compatibility, process safety, and equipment reliability. We supply equipment specifically selected and certified for use in chemical environments — from corrosive acids to high-temperature hydrocarbons.

Our technical team's knowledge of process chemistry and equipment metallurgy ensures that every component we supply is compatible with your process medium, operating conditions, and applicable design codes.`,
		keyServices: [
			"Corrosion-resistant alloy equipment (duplex, Hastelloy, Inconel)",
			"Pressure vessels, heat exchangers, and reactors",
			"Process instrumentation and control valve packages",
			"Chemical injection systems and metering pumps",
			"High-purity piping systems for specialty chemicals",
			"Hazardous area certified electrical equipment (ATEX/IECEx)",
		],
		stats: [
			{ value: "150+", label: "Plant Projects" },
			{ value: "25+", label: "Chemical Types" },
			{ value: "98%", label: "Spec Compliance" },
			{ value: "50+", label: "Global Plants" },
		],
		relatedEquipment: ["Valves", "Pumps", "Compressors", "Safety Equipment"],
	},
	{
		slug: "construction",
		title: "Construction",
		icon: HardHat,
		tagline: "Heavy Construction Equipment & Materials Supply",
		desc: "Infrastructure and commercial development",
		heroImg: "/construction/hero.png",
		images: [
			"/construction/1.png",
			"/construction/hero.png",
			"/construction/2.png",
		],
		overview: `The construction industry relies on a steady supply of quality materials, tools, and equipment to keep projects on schedule. We supply structural steel, piping materials, mechanical equipment, safety systems, and site power solutions to construction contractors across the Middle East, Africa, and Asia.

Our construction supply team understands the fast-paced, deadline-driven nature of construction projects and maintains dedicated stockholding and expediting capability to meet urgent site requirements.`,
		keyServices: [
			"Structural steel sections, plates, and profiles",
			"Civil and mechanical materials for EPC projects",
			"Site power: portable generators and distribution boards",
			"Temporary utilities: water pumps, compressors, lighting towers",
			"Safety equipment and site welfare products",
			"Heavy lifting equipment and rigging gear",
		],
		stats: [
			{ value: "300+", label: "Sites Supplied" },
			{ value: "20+", label: "GCC Countries" },
			{ value: "48hr", label: "Emergency Delivery" },
			{ value: "5000+", label: "Line Items" },
		],
		relatedEquipment: [
			"Safety Equipment",
			"Power Systems",
			"Pumps",
			"Pipes & Fittings",
		],
	},
	{
		slug: "energy",
		title: "Energy",
		icon: Flash,
		tagline: "Equipment Solutions for Power Generation & Renewables",
		desc: "Power generation and renewable energy",
		heroImg: "/energy/hero.png",
		images: ["/power/1.png", "/energy/hero.png", "/power/2.png"],
		overview: `The global energy transition is reshaping industrial infrastructure requirements. We support both conventional power generation and renewable energy projects with equipment supply, procurement, and engineering services tailored to each technology's specific demands.

From gas turbine support equipment to solar mounting systems and wind turbine maintenance tools, our energy division bridges the gap between traditional power industries and the rapidly evolving clean energy sector.`,
		keyServices: [
			"Gas turbine, steam turbine, and diesel power plant equipment",
			"Solar PV balance-of-plant components and structures",
			"Wind energy installation and maintenance tools",
			"High-voltage switchgear and transformer supply",
			"Battery energy storage system (BESS) components",
			"Grid infrastructure: cables, protection systems, meters",
		],
		stats: [
			{ value: "2GW+", label: "Projects Supported" },
			{ value: "40+", label: "Countries" },
			{ value: "100+", label: "Power Plants" },
			{ value: "15+", label: "OEM Partners" },
		],
		relatedEquipment: [
			"Power Systems",
			"Compressors",
			"Safety Equipment",
			"Pumps",
		],
	},
	{
		slug: "manufacturing",
		title: "Manufacturing",
		icon: Building,
		tagline: "Industrial Supply for Heavy & Precision Manufacturing",
		desc: "Heavy and precision manufacturing plants",
		heroImg: "/manufacturing/hero.png",
		images: [
			"/manufacturing/1.png",
			"/manufacturing/hero.png",
			"/manufacturing/2.png",
		],
		overview: `Manufacturing facilities require a reliable, cost-effective supply of industrial components, consumables, and capital equipment. We serve heavy manufacturing plants, steel mills, automotive fabricators, and precision engineering facilities with comprehensive product sourcing and supply chain management.

Our manufacturing supply program includes bulk blanket order agreements, vendor-managed inventory, and just-in-time delivery arrangements to minimize your production downtime and inventory costs.`,
		keyServices: [
			"Industrial fasteners, gaskets, and mechanical consumables",
			"Hydraulic and pneumatic systems and components",
			"MRO supplies and planned maintenance materials",
			"Material handling equipment and conveyor systems",
			"Industrial tooling and cutting tools",
			"Compressed air systems and distribution networks",
		],
		stats: [
			{ value: "250+", label: "Manufacturing Plants" },
			{ value: "50,000+", label: "SKUs Available" },
			{ value: "24hr", label: "Standard Lead Time" },
			{ value: "99.2%", label: "Fill Rate" },
		],
		relatedEquipment: [
			"Compressors",
			"Pumps",
			"Power Systems",
			"Safety Equipment",
		],
	},
	{
		slug: "mining",
		title: "Mining",
		icon: Mountain,
		tagline: "Heavy-Duty Equipment for Surface & Underground Mining",
		desc: "Surface and underground mining operations",
		heroImg: "/mining/hero.png",
		images: ["/mining/1.png", "/mining/hero.png", "/mining/2.png"],
		overview: `Mining operations demand extreme durability, high reliability, and rapid parts availability to minimize costly production stoppages. We supply heavy-duty pumps, compressors, valves, and electrical equipment engineered to withstand the abrasive, dusty, and often explosive environments found in mining operations.

Our mining team understands the remote location challenges and strict lead time requirements of mining projects, maintaining strategic stock of high-wear items and emergency spares programs.`,
		keyServices: [
			"Heavy-duty slurry and dewatering pumps",
			"Mine ventilation fans and air handling systems",
			"Explosives handling and blasting equipment",
			"Mine safety and gas monitoring systems",
			"Conveyor belting, idlers, and drive systems",
			"Emergency power and backup systems for mine sites",
		],
		stats: [
			{ value: "100+", label: "Mine Sites" },
			{ value: "20+", label: "Minerals Types" },
			{ value: "72hr", label: "Emergency Parts" },
			{ value: "10+", label: "Countries" },
		],
		relatedEquipment: [
			"Pumps",
			"Compressors",
			"Safety Equipment",
			"Power Systems",
		],
	},
	{
		slug: "power-utilities",
		title: "Power & Utilities",
		icon: Power,
		tagline: "Infrastructure Equipment for Transmission & Distribution",
		desc: "Transmission and distribution networks",
		heroImg: "/energy/hero.png",
		images: ["/energy/2.png", "/energy/hero.png", "/power/1.png"],
		overview: `Power utilities and grid operators require the highest-specification electrical equipment to ensure safe, reliable power transmission and distribution. We supply transmission cables, transformers, switchgear, protection systems, and substation components that meet IEC, IEEE, and regional grid standards.

Our utilities supply team works directly with national grid operators, independent power producers, and T&D contractors to ensure correct specification, timely delivery, and full documentation compliance for every major grid project.`,
		keyServices: [
			"High-voltage cables and cable accessories (up to 400kV)",
			"Power transformers, distribution transformers, auto-transformers",
			"GIS and AIS switchgear for substation projects",
			"Protection and control systems (relays, RTUs, SCADA)",
			"Metering systems and power quality equipment",
			"Civil and structural materials for substation construction",
		],
		stats: [
			{ value: "180+", label: "Grid Projects" },
			{ value: "400kV", label: "Max Voltage Class" },
			{ value: "25+", label: "Utilities Clients" },
			{ value: "30+", label: "Countries" },
		],
		relatedEquipment: [
			"Power Systems",
			"Safety Equipment",
			"Pipes & Fittings",
			"Compressors",
		],
	},
];

export default PRODUCTS;
