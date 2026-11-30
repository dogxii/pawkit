import { Kbd } from "@/registry/ui/kbd";
import { tx } from "../i18n";

export default function KbdDemo() {
	return (
		<p className="flex items-center gap-1.5 text-[14px] text-fg-2">
			{tx("按", "Press")} <Kbd>⌘</Kbd>
			<Kbd>K</Kbd> {tx("打开搜索", "to search")}
		</p>
	);
}
