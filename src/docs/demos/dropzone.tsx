import { Dropzone } from "@/registry/ui/dropzone";
import { toast } from "@/registry/ui/toast";
import { tx } from "../i18n";

export default function DropzoneDemo() {
	return (
		<Dropzone
			className="w-80"
			title={tx("拖一张图片进来", "Drop an image here")}
			hint={tx("或点击选择 · 没有真的上传", "or click to choose · nothing is really uploaded")}
			onComplete={(f) => toast.success(tx("上传完成", "Uploaded"), { description: f.name })}
		/>
	);
}
