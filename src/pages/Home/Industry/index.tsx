import DetailPage from "#/components/ComboDetails";
import Catalog from "#/components/ComboPage";
import { Route } from "#/routes/_home/industry";

const index = () => {
	const search = Route.useSearch();
	const industry = search.sector;

	if (industry === undefined) {
		return <Catalog activeTab="industries" />;
	}

	return <DetailPage type="industries" slug={industry} />;
};

export default index;
