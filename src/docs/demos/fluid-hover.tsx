import { Archive, File, Inbox, Send, Trash2 } from "lucide-react";
import * as React from "react";
import { FluidHover, FluidItem } from "@/registry/ui/fluid-hover";
import { tx } from "../i18n";

export default function FluidHoverDemo() {
	const items = [
		{ icon: Inbox, label: tx("收件箱", "Inbox") },
		{ icon: File, label: tx("草稿", "Drafts") },
		{ icon: Send, label: tx("已发送", "Sent") },
		{ icon: Archive, label: tx("归档", "Archive") },
		{ icon: Trash2, label: tx("废纸篓", "Trash") },
	];
	const [active, setActive] = React.useState(items[0].label);
	return (
		<FluidHover activeValue={active} className="w-48">
			{items.map(({ icon: Icon, label }) => (
				<FluidItem
					key={label}
					value={label}
					active={active === label}
					onClick={() => setActive(label)}
				>
					<Icon className="size-4" />
					{label}
				</FluidItem>
			))}
		</FluidHover>
	);
}
