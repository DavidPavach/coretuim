// UIs
import Footer from "#/components/Footer";
import Navbar from "#/components/Nav";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<main className="flex flex-col min-h-dvh overflow-x-hidden">
			<Navbar />
			<span className="flex-1">{children}</span>
			<Footer />
		</main>
	);
};

export default HomeLayout;
