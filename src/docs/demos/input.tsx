import { Input, SearchField, Textarea } from "@/registry/ui/input";
import { Kbd } from "@/registry/ui/kbd";
import { tx } from "../i18n";

export default function InputDemo() {
	return (
		<div className="w-72 space-y-2.5">
			<SearchField placeholder={tx("搜索", "Search")} trailing={<Kbd>⌘K</Kbd>} />
			<Input placeholder={tx("你的名字", "Your name")} />
			<Textarea placeholder={tx("写点备注…", "Leave a note…")} />
		</div>
	);
}
