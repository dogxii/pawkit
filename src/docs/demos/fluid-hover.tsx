import { Archive, File, Inbox, Send, Trash2 } from "lucide-react";
import * as React from "react";
import { FluidHover, FluidItem } from "@/registry/ui/fluid-hover";

const items = [
	{ icon: Inbox, label: "收件箱" },
	{ icon: File, label: "草稿" },
	{ icon: Send, label: "已发送" },
	{ icon: Archive, label: "归档" },
	{ icon: Trash2, label: "废纸篓" },
];

export default function FluidHoverDemo() {
	const [active, setActive] = React.useState("收件箱");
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
