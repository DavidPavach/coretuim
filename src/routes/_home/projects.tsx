import { createFileRoute } from "@tanstack/react-router";
import Projects from "@/pages/Home/Projects";
import { APP_NAME } from "../__root";

export const Route = createFileRoute("/_home/projects")({
	head: () => ({
		meta: [
			{
				title: `Projects | ${APP_NAME}`,
			},
		],
	}),
	component: RouteComponent,
});

function RouteComponent() {
	return <Projects />;
}
