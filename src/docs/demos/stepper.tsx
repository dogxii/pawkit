import * as React from "react";
import { Stepper } from "@/registry/ui/stepper";
import { tx } from "../i18n";

export default function StepperDemo() {
	const [gap, setGap] = React.useState(24);
	return (
		<Stepper
			label={tx("间距", "Gap")}
			value={gap}
			onValueChange={setGap}
			min={0}
			max={96}
			step={4}
		/>
	);
}
