import { Switch } from "@/registry/ui/switch";

export default function SwitchDemo() {
	return (
		<div className="flex items-center gap-6">
			<Switch defaultChecked aria-label="Wi-Fi" />
			<Switch aria-label="Bluetooth" />
			<Switch disabled aria-label="Disabled" />
		</div>
	);
}
