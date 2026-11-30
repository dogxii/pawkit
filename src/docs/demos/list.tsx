import { Calendar, Heart, Mail, MapPin, Moon, Wallet } from "lucide-react";
import { ListIcon, ListItem, ListSection } from "@/registry/ui/list";
import { Switch } from "@/registry/ui/switch";

export default function ListDemo() {
	return (
		<div className="w-80 space-y-5">
			<ListSection title="账户">
				<ListItem
					icon={
						<ListIcon color="#0a7cff">
							<Mail />
						</ListIcon>
					}
					title="邮箱"
					value="已连接"
				/>
				<ListItem
					icon={
						<ListIcon color="#ff3b30">
							<Calendar />
						</ListIcon>
					}
					title="日历"
					value="已连接"
				/>
				<ListItem
					icon={
						<ListIcon color="#30c25a">
							<Wallet />
						</ListIcon>
					}
					title="钱包"
					value="即将推出"
				/>
			</ListSection>
			<ListSection>
				<ListItem
					icon={
						<ListIcon color="#5e5ce6">
							<Moon />
						</ListIcon>
					}
					title="深色模式"
					accessory={<Switch defaultChecked aria-label="深色模式" />}
				/>
				<ListItem
					icon={
						<ListIcon color="#ff2d55">
							<Heart />
						</ListIcon>
					}
					title="健康"
					value="已连接"
				/>
				<ListItem
					icon={
						<ListIcon color="#8e8e93">
							<MapPin />
						</ListIcon>
					}
					title="定位"
					value="精确"
				/>
			</ListSection>
		</div>
	);
}
