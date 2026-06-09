import { Refresh, SearchStatus } from "iconsax-reactjs";
import { Button } from "#/components/ui/button";

const QuoteNotFound = ({ refetch }: { refetch: () => void }) => {
	return (
		<div className="flex flex-col justify-center items-center py-10 text-center">
			<div className="flex justify-center items-center bg-destructive/10 mb-4 rounded-xl size-12">
				<SearchStatus variant="Bulk" className="size-6 text-destructive" />
			</div>

			<h3 className="font-semibold text-sm md:text-base">Quote Not Found</h3>

			<p className="mt-1 max-w-xs text-[11px] text-muted-foreground md:text-xs xl:text-sm">
				We couldn't find a quotation matching the provided quote number. Please
				verify the number and try again.
			</p>

			<Button onClick={refetch} variant="outline" className="mt-5">
				<Refresh className="mr-2 size-4" />
				Retry Search
			</Button>
		</div>
	);
};

export default QuoteNotFound;
