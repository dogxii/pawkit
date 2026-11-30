import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/registry/ui/popover";

export default function PopoverDemo() {
	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button variant="surface">重命名</Button>
			</PopoverTrigger>
			<PopoverContent className="space-y-2.5">
				<Input defaultValue="PawKit" aria-label="名称" autoFocus />
				<div className="flex justify-end gap-1.5">
					<PopoverClose asChild>
						<Button size="sm" variant="ghost">
							取消
						</Button>
					</PopoverClose>
					<PopoverClose asChild>
						<Button size="sm" variant="primary">
							保存
						</Button>
					</PopoverClose>
				</div>
			</PopoverContent>
		</Popover>
	);
}
