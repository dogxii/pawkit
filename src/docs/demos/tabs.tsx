import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/ui/tabs";
import { tx } from "../i18n";

export default function TabsDemo() {
	return (
		<div className="flex w-80 flex-col items-center gap-10">
			<Tabs defaultValue="overview" className="w-full">
				<TabsList>
					<TabsTrigger value="overview">{tx("概览", "Overview")}</TabsTrigger>
					<TabsTrigger value="activity">{tx("动态", "Activity")}</TabsTrigger>
					<TabsTrigger value="settings">{tx("设置", "Settings")}</TabsTrigger>
				</TabsList>
				<TabsContent value="overview" className="pt-4 text-[14px] text-fg-2">
					{tx("本周新增 3 个组件。", "3 new components this week.")}
				</TabsContent>
				<TabsContent value="activity" className="pt-4 text-[14px] text-fg-2">
					{tx("小狗睡了 42 次。", "The pup napped 42 times.")}
				</TabsContent>
				<TabsContent value="settings" className="pt-4 text-[14px] text-fg-2">
					{tx("一切都很安静。", "All quiet.")}
				</TabsContent>
			</Tabs>
			<Tabs defaultValue="all">
				<TabsList variant="pill">
					<TabsTrigger value="all">{tx("全部", "All")}</TabsTrigger>
					<TabsTrigger value="unread">{tx("未读", "Unread")}</TabsTrigger>
					<TabsTrigger value="starred">{tx("星标", "Starred")}</TabsTrigger>
				</TabsList>
			</Tabs>
		</div>
	);
}
