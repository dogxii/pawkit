import { Input, SearchField } from "@/registry/ui/input";
import { Kbd } from "@/registry/ui/kbd";

export default function InputDemo() {
	return (
		<div className="w-72 space-y-2.5">
			<SearchField placeholder="搜索" trailing={<Kbd>⌘K</Kbd>} />
			<Input placeholder="你的名字" />
		</div>
	);
}
