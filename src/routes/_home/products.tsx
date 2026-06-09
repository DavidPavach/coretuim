import { createFileRoute } from "@tanstack/react-router";
import Product from "@/pages/Home/Products";
import { APP_NAME } from "../__root";

export const Route = createFileRoute("/_home/products")({
	head: () => ({
		meta: [
			{
				title: `Products | ${APP_NAME}`,
			},
		],
	}),
	validateSearch: (search: Record<string, string | undefined>) => ({
		product: search.product,
	}),
	component: RouteComponent,
});

function RouteComponent() {
	return <Product />;
}
