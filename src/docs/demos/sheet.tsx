import { Bell, Moon, Volume2 } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { ListIcon, ListItem, ListSection } from "@/registry/ui/list";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetTitle,
	SheetTrigger,
} from "@/registry/ui/sheet";
import { Switch } from "@/registry/ui/switch";

function Settings() {
	return (
		<ListSection>
			<ListItem
				icon={
					<ListIcon color="#ff3b30">
						<Bell />
					</ListIcon>
				}
				title="通知"
				accessory={<Switch defaultChecked aria-label="通知" />}
			/>
			<ListItem
				icon={
					<ListIcon color="#5e5ce6">
						<Moon />
					</ListIcon>
				}
				title="勿扰模式"
				accessory={<Switch aria-label="勿扰模式" />}
			/>
			<ListItem
				icon={
					<ListIcon color="#ff2d55">
						<Volume2 />
					</ListIcon>
				}
				title="声音"
				value="安静"
			/>
		</ListSection>
	);
}

export default function SheetDemo() {
	return (
		<div className="flex gap-2">
			<Sheet>
				<SheetTrigger asChild>
					<Button variant="surface">右侧</Button>
				</SheetTrigger>
				<SheetContent>
					<SheetTitle className="font-semibold text-[17px]">设置</SheetTitle>
					<SheetDescription className="mt-1 mb-5 text-[13px] text-fg-2">
						改动会立即生效。
					</SheetDescription>
					<Settings />
				</SheetContent>
			</Sheet>
			<Sheet>
				<SheetTrigger asChild>
					<Button variant="surface">底部</Button>
				</SheetTrigger>
				<SheetContent side="bottom" className="bg-bg">
					<SheetTitle className="mb-4 text-center font-semibold text-[17px]">设置</SheetTitle>
					<SheetDescription className="sr-only">快捷设置</SheetDescription>
					<Settings />
				</SheetContent>
			</Sheet>
		</div>
	);
}
