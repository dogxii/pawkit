import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/registry/ui/select";
import { tx } from "../i18n";

export default function SelectDemo() {
	return (
		<div className="w-56">
			<Select defaultValue="system">
				<SelectTrigger aria-label={tx("外观", "Appearance")}>
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					<SelectGroup>
						<SelectLabel>{tx("外观", "Appearance")}</SelectLabel>
						<SelectItem value="light">{tx("浅色", "Light")}</SelectItem>
						<SelectItem value="dark">{tx("深色", "Dark")}</SelectItem>
						<SelectItem value="system">{tx("跟随系统", "System")}</SelectItem>
					</SelectGroup>
				</SelectContent>
			</Select>
		</div>
	);
}
