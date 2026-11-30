import { Plus } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Card } from "@/registry/ui/card";
import { EmptyState } from "@/registry/ui/empty-state";
import { tx } from "../i18n";

export default function EmptyStateDemo() {
	return (
		<div className="flex flex-wrap justify-center gap-4">
			<Card className="w-64 p-0">
				<EmptyState
					title={tx("书签文件夹是空的", "No bookmarks yet")}
					description={tx("把喜欢的页面拖进来。", "Drag the pages you love in here.")}
					action={
						<Button size="sm" variant="primary">
							<Plus /> {tx("添加", "Add")}
						</Button>
					}
				/>
			</Card>
			<Card className="w-64 p-0">
				<EmptyState
					illustration="search"
					title={tx("没有找到「蜘蛛」", "No results for “spider”")}
					description={tx("换个关键词试试。", "Try another keyword.")}
				/>
			</Card>
			<Card className="w-64 p-0">
				<EmptyState
					illustration="inbox"
					title={tx("全部处理完了", "All caught up")}
					description={tx("去喝杯水吧。", "Go get a glass of water.")}
				/>
			</Card>
		</div>
	);
}
