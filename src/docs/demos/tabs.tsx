import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/ui/tabs";

export default function TabsDemo() {
	return (
		<div className="flex w-80 flex-col items-center gap-10">
			<Tabs defaultValue="overview" className="w-full">
				<TabsList>
					<TabsTrigger value="overview">概览</TabsTrigger>
					<TabsTrigger value="activity">动态</TabsTrigger>
					<TabsTrigger value="settings">设置</TabsTrigger>
				</TabsList>
				<TabsContent value="overview" className="pt-4 text-[14px] text-fg-2">
					本周新增 3 个组件。
				</TabsContent>
				<TabsContent value="activity" className="pt-4 text-[14px] text-fg-2">
					小狗睡了 42 次。
				</TabsContent>
				<TabsContent value="settings" className="pt-4 text-[14px] text-fg-2">
					一切都很安静。
				</TabsContent>
			</Tabs>
			<Tabs defaultValue="all">
				<TabsList variant="pill">
					<TabsTrigger value="all">全部</TabsTrigger>
					<TabsTrigger value="unread">未读</TabsTrigger>
					<TabsTrigger value="starred">星标</TabsTrigger>
				</TabsList>
			</Tabs>
		</div>
	);
}
