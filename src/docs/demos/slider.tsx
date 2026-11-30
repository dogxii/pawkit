import { Slider } from "@/registry/ui/slider";

export default function SliderDemo() {
	return (
		<div className="w-64 space-y-6">
			<Slider defaultValue={[62]} aria-label="Volume" />
			<Slider defaultValue={[20, 80]} aria-label="Range" />
		</div>
	);
}
