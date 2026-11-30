import { ArrowUp, Plus } from "lucide-react";
import * as React from "react";
import { Button } from "@/registry/ui/button";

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
				发布
			</Button>
			<Button>草稿</Button>
			<Button variant="surface">
				<Plus /> 新建
			</Button>
			<Button variant="ghost">取消</Button>
			<Button variant="solid" size="icon" aria-label="Send">
				<ArrowUp />
			</Button>
		</div>
	);
}
