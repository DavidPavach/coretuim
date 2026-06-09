import WhyChooseUs from "./ChooseUs";
import CompanyOverview from "./Company";
import Contact from "./Contact";
import FeaturedEquipment from "./Equipments";
import ProjectsGallery from "./Gallery";
import HeroSection from "./HeroSection";
import IndustriesServed from "./Industries";
import Testimonials from "./Testimonial";
import QuoteVerification from "./Verify";

const index = () => {
	return (
		<>
			<HeroSection />
			<CompanyOverview />
			<FeaturedEquipment />
			<IndustriesServed />
			<QuoteVerification />
			<WhyChooseUs />
			<ProjectsGallery />
			<Testimonials />
			<Contact />
		</>
	);
};

export default index;
