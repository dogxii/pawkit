import * as React from "react";
import { SegmentedControl } from "@/registry/ui/segmented-control";
import { tx } from "../i18n";

export default function SegmentedControlDemo() {
	const [range, setRange] = React.useState(tx("周", "Week"));
	return (
		<SegmentedControl
			aria-label={tx("时间范围", "Range")}
			value={range}
			onValueChange={setRange}
			options={[tx("日", "Day"), tx("周", "Week"), tx("月", "Month"), tx("年", "Year")]}
		/>
	);
}
