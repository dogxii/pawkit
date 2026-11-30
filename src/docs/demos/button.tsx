import { ArrowUp, Plus } from "lucide-react";
import * as React from "react";
import { Button } from "@/registry/ui/button";
import { tx } from "../i18n";

export default function ButtonDemo() {
	const [loading, setLoading] = React.useState(false);
	return (
		<div className="flex flex-wrap items-center justify-center gap-2">
			<Button
				variant="primary"
				loading={loading}
				onClick={() => {
					setLoading(true);
					setTimeout(() => setLoading(false), 1600);
				}}
			>
				{tx("发布", "Publish")}
			</Button>
			<Button>{tx("草稿", "Draft")}</Button>
			<Button variant="surface">
				<Plus /> {tx("新建", "New")}
			</Button>
			<Button variant="ghost">{tx("取消", "Cancel")}</Button>
			<Button variant="solid" size="icon" aria-label="Send">
				<ArrowUp />
			</Button>
		</div>
	);
}
