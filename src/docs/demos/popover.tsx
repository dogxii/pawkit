import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/registry/ui/popover";
import { tx } from "../i18n";

export default function PopoverDemo() {
	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button variant="surface">{tx("重命名", "Rename")}</Button>
			</PopoverTrigger>
			<PopoverContent className="space-y-2.5">
				<Input defaultValue="PawKit" aria-label={tx("名称", "Name")} autoFocus />
				<div className="flex justify-end gap-1.5">
					<PopoverClose asChild>
						<Button size="sm" variant="ghost">
							{tx("取消", "Cancel")}
						</Button>
					</PopoverClose>
					<PopoverClose asChild>
						<Button size="sm" variant="primary">
							{tx("保存", "Save")}
						</Button>
					</PopoverClose>
				</div>
			</PopoverContent>
		</Popover>
	);
}
