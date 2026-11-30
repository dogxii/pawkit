import { Calendar, Heart, Mail, MapPin, Moon, Wallet } from "lucide-react";
import { ListIcon, ListItem, ListSection } from "@/registry/ui/list";
import { Switch } from "@/registry/ui/switch";
import { tx } from "../i18n";

export default function ListDemo() {
	return (
		<div className="w-80 space-y-5">
			<ListSection title={tx("账户", "Account")}>
				<ListItem
					icon={
						<ListIcon color="#0a7cff">
							<Mail />
						</ListIcon>
					}
					title={tx("邮箱", "Mail")}
					value={tx("已连接", "Connected")}
				/>
				<ListItem
					icon={
						<ListIcon color="#ff3b30">
							<Calendar />
						</ListIcon>
					}
					title={tx("日历", "Calendar")}
					value={tx("已连接", "Connected")}
				/>
				<ListItem
					icon={
						<ListIcon color="#30c25a">
							<Wallet />
						</ListIcon>
					}
					title={tx("钱包", "Wallet")}
					value={tx("即将推出", "Coming soon")}
				/>
			</ListSection>
			<ListSection>
				<ListItem
					icon={
						<ListIcon color="#5e5ce6">
							<Moon />
						</ListIcon>
					}
					title={tx("深色模式", "Dark mode")}
					accessory={<Switch defaultChecked aria-label={tx("深色模式", "Dark mode")} />}
				/>
				<ListItem
					icon={
						<ListIcon color="#ff2d55">
							<Heart />
						</ListIcon>
					}
					title={tx("健康", "Health")}
					value={tx("已连接", "Connected")}
				/>
				<ListItem
					icon={
						<ListIcon color="#8e8e93">
							<MapPin />
						</ListIcon>
					}
					title={tx("定位", "Location")}
					value={tx("精确", "Precise")}
				/>
			</ListSection>
		</div>
	);
}
