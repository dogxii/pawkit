import * as React from "react";
import { Stepper } from "@/registry/ui/stepper";

export default function StepperDemo() {
	const [gap, setGap] = React.useState(24);
	return <Stepper label="Gap" value={gap} onValueChange={setGap} min={0} max={96} step={4} />;
}
