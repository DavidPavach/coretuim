import DetailPage from "#/components/ComboDetails";
import Catalog from "#/components/ComboPage";
import { Route } from "#/routes/_home/products";

const index = () => {
	const search = Route.useSearch();
	const product = search.product;

	if (product === undefined) {
		return <Catalog activeTab="equipment" />;
	}

	return <DetailPage type="equipment" slug={product} />;
};

export default index;
