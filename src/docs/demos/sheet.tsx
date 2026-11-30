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
import { tx } from "../i18n";

function Settings() {
	return (
		<ListSection>
			<ListItem
				icon={
					<ListIcon color="#ff3b30">
						<Bell />
					</ListIcon>
				}
				title={tx("通知", "Notifications")}
				accessory={<Switch defaultChecked aria-label={tx("通知", "Notifications")} />}
			/>
			<ListItem
				icon={
					<ListIcon color="#5e5ce6">
						<Moon />
					</ListIcon>
				}
				title={tx("勿扰模式", "Do Not Disturb")}
				accessory={<Switch aria-label={tx("勿扰模式", "Do Not Disturb")} />}
			/>
			<ListItem
				icon={
					<ListIcon color="#ff2d55">
						<Volume2 />
					</ListIcon>
				}
				title={tx("声音", "Sounds")}
				value={tx("安静", "Quiet")}
			/>
		</ListSection>
	);
}

export default function SheetDemo() {
	return (
		<div className="flex gap-2">
			<Sheet>
				<SheetTrigger asChild>
					<Button variant="surface">{tx("右侧", "Right")}</Button>
				</SheetTrigger>
				<SheetContent>
					<SheetTitle className="font-semibold text-[17px]">{tx("设置", "Settings")}</SheetTitle>
					<SheetDescription className="mt-1 mb-5 text-[13px] text-fg-2">
						{tx("改动会立即生效。", "Changes apply right away.")}
					</SheetDescription>
					<Settings />
				</SheetContent>
			</Sheet>
			<Sheet>
				<SheetTrigger asChild>
					<Button variant="surface">{tx("底部", "Bottom")}</Button>
				</SheetTrigger>
				<SheetContent side="bottom" className="bg-bg">
					<SheetTitle className="mb-4 text-center font-semibold text-[17px]">
						{tx("设置", "Settings")}
					</SheetTitle>
					<SheetDescription className="sr-only">
						{tx("快捷设置", "Quick settings")}
					</SheetDescription>
					<Settings />
				</SheetContent>
			</Sheet>
		</div>
	);
}
