import * as React from "react";
import { Switch } from "@/registry/ui/switch";
import { PupFollow } from "../components/pup";

export default function PixelPupDemo() {
	const [follow, setFollow] = React.useContext(PupFollow);
	return (
		<div className="flex flex-col items-center gap-6">
			<p className="max-w-72 text-center text-[14px] text-fg-2 leading-relaxed">
				它在右下角。靠近它，点它，或者把它拖到你喜欢的地方。
			</p>
			<label className="flex items-center gap-3 rounded-xl bg-surface py-2.5 pr-3 pl-4 text-[14px] shadow-card">
				跟着鼠标
				<Switch checked={follow} onCheckedChange={setFollow} />
			</label>
		</div>
	);
}

// Usage: mount once near your app root.
// <PixelPup />            quiet, rests in a corner
// <PixelPup follow />     chases the cursor
