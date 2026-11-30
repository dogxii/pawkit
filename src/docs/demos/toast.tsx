import { Button } from "@/registry/ui/button";
import { toast } from "@/registry/ui/toast";

export default function ToastDemo() {
	return (
		<div className="flex flex-wrap justify-center gap-2">
			<Button onClick={() => toast("已复制链接")}>默认</Button>
			<Button onClick={() => toast.success("已保存", { description: "所有更改已同步到云端" })}>
				成功
			</Button>
			<Button variant="danger" onClick={() => toast.error("网络断开了")}>
				失败
			</Button>
		</div>
	);
}
