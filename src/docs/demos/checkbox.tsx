import * as React from "react";
import { Card } from "@/registry/ui/card";
import { Checkbox } from "@/registry/ui/checkbox";
import { tx } from "../i18n";

export default function CheckboxDemo() {
	const [done, setDone] = React.useState<Record<string, boolean>>({
		tokens: true,
		motion: true,
		ship: false,
	});
	const items = [
		{ id: "tokens", label: tx("整理灰阶与圆角 token", "Refine gray and radius tokens") },
		{ id: "motion", label: tx("调试弹簧曲线手感", "Tune the spring curve") },
		{ id: "ship", label: tx("发布新版组件", "Ship the new release") },
	];

	return (
		<Card className="w-72 space-y-1 p-3">
			{items.map((item) => {
				const checked = !!done[item.id];
				return (
					<label
						key={item.id}
						htmlFor={`cb-${item.id}`}
						className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2 py-1.5 text-[14px] transition-colors hover:bg-fill/60"
					>
						<Checkbox
							id={`cb-${item.id}`}
							checked={checked}
							onCheckedChange={(v) => setDone((s) => ({ ...s, [item.id]: v === true }))}
						/>
						<span
							className={
								checked ? "text-fg-3 line-through transition-colors" : "text-fg transition-colors"
							}
						>
							{item.label}
						</span>
					</label>
				);
			})}
		</Card>
	);
}
