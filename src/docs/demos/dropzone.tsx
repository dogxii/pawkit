import { Dropzone, simulateUpload } from "@/registry/ui/dropzone";
import { toast } from "@/registry/ui/toast";
import { tx } from "../i18n";

export default function DropzoneDemo() {
	return (
		<Dropzone
			className="w-80"
			// Pretend upload for the demo. In your app: (file, onProgress, signal) => upload it.
			upload={simulateUpload}
			title={tx("拖一张图片进来", "Drop an image here")}
			hint={tx("或点击选择 · 仅本地演示，不会上传", "or click to choose · stays in your browser")}
			errorLabel={tx("失败", "Failed")}
			removeLabel={tx("移除", "Remove")}
			onComplete={(f) => toast.success(tx("上传完成", "Uploaded"), { description: f.name })}
			onReject={(f) => toast.error(tx("只支持图片", "Images only"), { description: f.name })}
		/>
	);
}
