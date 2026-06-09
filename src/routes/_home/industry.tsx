import { createFileRoute } from "@tanstack/react-router";
import Industry from "@/pages/Home/Industry";
import { APP_NAME } from "../__root";

export const Route = createFileRoute("/_home/industry")({
	head: () => ({
		meta: [
			{
				title: `Industry | ${APP_NAME}`,
			},
		],
	}),
	validateSearch: (search: Record<string, string | undefined>) => ({
		sector: search.sector,
	}),
	component: RouteComponent,
});

function RouteComponent() {
	return <Industry />;
}
