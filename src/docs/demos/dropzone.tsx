import { Dropzone } from "@/registry/ui/dropzone";
import { toast } from "@/registry/ui/toast";

export default function DropzoneDemo() {
	return (
		<Dropzone
			className="w-80"
			title="拖一张图片进来"
			hint="或点击选择 · 没有真的上传"
			onComplete={(f) => toast.success("上传完成", { description: f.name })}
		/>
	);
}
