import { Button } from "@/registry/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogTitle,
	DialogTrigger,
} from "@/registry/ui/dialog";
import { toast } from "@/registry/ui/toast";

export default function DialogDemo() {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="surface">删除项目</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogTitle>删除「PawKit」？</DialogTitle>
				<DialogDescription>项目里的 25 个组件会一起消失。这个操作无法撤销。</DialogDescription>
				<DialogFooter>
					<DialogClose asChild>
						<Button variant="ghost">取消</Button>
					</DialogClose>
					<DialogClose asChild>
						<Button variant="danger" onClick={() => toast("骗你的，没删 🐕")}>
							删除
						</Button>
					</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
