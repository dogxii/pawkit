import * as React from "react";
import { SegmentedControl } from "@/registry/ui/segmented-control";

export default function SegmentedControlDemo() {
	const [range, setRange] = React.useState("Week");
	return (
		<SegmentedControl
			aria-label="Range"
			value={range}
			onValueChange={setRange}
			options={["Day", "Week", "Month", "Year"]}
		/>
	);
}
