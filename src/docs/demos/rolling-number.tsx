import { ArrowDown, ArrowUp, Shuffle } from "lucide-react";
import * as React from "react";
import { Button } from "@/registry/ui/button";
import { Card } from "@/registry/ui/card";
import { RollingNumber } from "@/registry/ui/rolling-number";
import { SegmentedControl } from "@/registry/ui/segmented-control";
import { tx } from "../i18n";

export default function RollingNumberDemo() {
	const [billing, setBilling] = React.useState<"mo" | "yr">("mo");
	const [count, setCount] = React.useState(1289);

	return (
		<div className="flex flex-col items-center gap-6">
			<Card className="flex w-72 items-center justify-between px-4 py-3.5">
				<div>
					<p className="text-[12px] text-fg-3">{tx("订阅方案", "Plan")}</p>
					<p className="mt-0.5 font-semibold text-[26px] tracking-tight">
						<RollingNumber value={billing === "mo" ? 24 : 19} prefix="$" />
						<span className="ml-1 font-normal text-[13px] text-fg-3">{tx("/ 月", "/ mo")}</span>
					</p>
				</div>
				<SegmentedControl
					size="sm"
					aria-label={tx("周期", "Billing")}
					value={billing}
					onValueChange={setBilling}
					options={[
						{ value: "mo", label: tx("按月", "Monthly") },
						{ value: "yr", label: tx("按年", "Yearly") },
					]}
				/>
			</Card>

			<div className="flex items-center gap-2">
				<Button size="icon-sm" onClick={() => setCount((c) => c - 1)} aria-label="Decrease">
					<ArrowDown />
				</Button>
				<span className="min-w-24 text-center font-semibold text-[22px] tracking-tight">
					<RollingNumber value={count} />
				</span>
				<Button size="icon-sm" onClick={() => setCount((c) => c + 1)} aria-label="Increase">
					<ArrowUp />
				</Button>
				<Button
					size="icon-sm"
					variant="ghost"
					onClick={() => setCount(Math.floor(100 + Math.random() * 9800))}
					aria-label={tx("随机", "Random")}
				>
					<Shuffle />
				</Button>
			</div>
		</div>
	);
}
