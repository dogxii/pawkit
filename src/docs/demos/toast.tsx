import { Button } from "@/registry/ui/button";
import { toast } from "@/registry/ui/toast";
import { tx } from "../i18n";

export default function ToastDemo() {
	return (
		<div className="flex flex-wrap justify-center gap-2">
			<Button onClick={() => toast(tx("已复制链接", "Link copied"))}>
				{tx("默认", "Default")}
			</Button>
			<Button
				onClick={() =>
					toast.success(tx("已保存", "Saved"), {
						description: tx("更改已同步至云端", "Changes synced to the cloud"),
					})
				}
			>
				{tx("成功", "Success")}
			</Button>
			<Button variant="danger" onClick={() => toast.error(tx("网络断开了", "You’re offline"))}>
				{tx("失败", "Error")}
			</Button>
			<Button
				onClick={() =>
					toast(tx("已移到废纸篓", "Moved to Trash"), {
						action: {
							label: tx("撤销", "Undo"),
							onClick: () => toast(tx("已恢复", "Restored")),
						},
					})
				}
			>
				{tx("带操作", "With action")}
			</Button>
		</div>
	);
}
