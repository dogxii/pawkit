import { Kbd } from "@/registry/ui/kbd";

export default function KbdDemo() {
	return (
		<p className="flex items-center gap-1.5 text-[14px] text-fg-2">
			按 <Kbd>⌘</Kbd>
			<Kbd>K</Kbd> 打开搜索
		</p>
	);
}
