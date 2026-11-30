import { Plus } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Card } from "@/registry/ui/card";
import { EmptyState } from "@/registry/ui/empty-state";

export default function EmptyStateDemo() {
	return (
		<div className="flex flex-wrap justify-center gap-4">
			<Card className="w-64 p-0">
				<EmptyState
					title="书签文件夹是空的"
					description="把喜欢的页面拖进来。"
					action={
						<Button size="sm" variant="primary">
							<Plus /> 添加
						</Button>
					}
				/>
			</Card>
			<Card className="w-64 p-0">
				<EmptyState illustration="search" title="没有找到「蜘蛛」" description="换个关键词试试。" />
			</Card>
			<Card className="w-64 p-0">
				<EmptyState illustration="inbox" title="全部处理完了" description="去喝杯水吧。" />
			</Card>
		</div>
	);
}
