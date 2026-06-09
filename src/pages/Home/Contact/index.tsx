import Contact from "../Landing/Contact";
import ContactOffices from "./Address";
import ContactHero from "./Hero";
import ContactMap from "./Map";

const index = () => {
	return (
		<main>
			<ContactHero />
			<ContactOffices />
			<Contact />
			<ContactMap />
		</main>
	);
};

export default index;
