export interface RegistryEntry {
	name: string;
	type: "registry:ui" | "registry:lib" | "registry:style";
	title: string;
	/** One line, Chinese, shown in docs. */
	description: string;
	files: { path: string; target?: string }[];
	dependencies?: string[];
	registryDependencies?: string[];
}

export const registry: RegistryEntry[] = [
	{
		name: "theme",
		type: "registry:style",
		title: "Theme",
		description: "设计 token：灰阶、单一强调色、阴影、圆角与弹簧曲线。",
		files: [{ path: "styles/pawkit.css", target: "styles/pawkit.css" }],
	},
	{
		name: "utils",
		type: "registry:lib",
		title: "cn",
		description: "合并 className 的小工具。",
		files: [{ path: "registry/lib/utils.ts" }],
		dependencies: ["clsx", "tailwind-merge"],
	},
	{
		name: "button",
		type: "registry:ui",
		title: "Button",
		description: "按下会轻轻缩一下的按钮，loading 时宽度不跳。",
		files: [{ path: "registry/ui/button.tsx" }],
		dependencies: ["class-variance-authority", "radix-ui"],
		registryDependencies: ["utils"],
	},
	{
		name: "switch",
		type: "registry:ui",
		title: "Switch",
		description: "iOS 风格开关，按住时滑块会被拉长。",
		files: [{ path: "registry/ui/switch.tsx" }],
		dependencies: ["radix-ui"],
		registryDependencies: ["utils"],
	},
	{
		name: "segmented-control",
		type: "registry:ui",
		title: "Segmented Control",
		description: "一颗白色药丸滑向你的选择。",
		files: [{ path: "registry/ui/segmented-control.tsx" }],
		registryDependencies: ["utils"],
	},
	{
		name: "stepper",
		type: "registry:ui",
		title: "Stepper",
		description: "数字顺着你按的方向滚动，长按会加速连发。",
		files: [{ path: "registry/ui/stepper.tsx" }],
		dependencies: ["lucide-react"],
		registryDependencies: ["utils"],
	},
	{
		name: "slider",
		type: "registry:ui",
		title: "Slider",
		description: "粗一点的轨道，拖动时滑块微微放大。",
		files: [{ path: "registry/ui/slider.tsx" }],
		dependencies: ["radix-ui"],
		registryDependencies: ["utils"],
	},
	{
		name: "input",
		type: "registry:ui",
		title: "Input",
		description: "填充式输入框，无边框；附带带快捷键提示的搜索框。",
		files: [{ path: "registry/ui/input.tsx" }],
		dependencies: ["lucide-react"],
		registryDependencies: ["utils"],
	},
	{
		name: "card",
		type: "registry:ui",
		title: "Card",
		description: "安静的表面，用阴影和一阶灰度分层，而不是边框。",
		files: [{ path: "registry/ui/card.tsx" }],
		registryDependencies: ["utils"],
	},
	{
		name: "list",
		type: "registry:ui",
		title: "List",
		description: "iOS 设置页式分组列表，分隔线从图标之后开始。",
		files: [{ path: "registry/ui/list.tsx" }],
		dependencies: ["lucide-react"],
		registryDependencies: ["utils"],
	},
	{
		name: "tooltip",
		type: "registry:ui",
		title: "Tooltip",
		description: "第一次等一下，之后立刻出现 —— 像原生工具栏。",
		files: [{ path: "registry/ui/tooltip.tsx" }],
		dependencies: ["radix-ui"],
		registryDependencies: ["utils"],
	},
	{
		name: "fluid-hover",
		type: "registry:ui",
		title: "Fluid Hover",
		description: "一块高亮跟着指针滑行，不在每个缝隙里闪烁。",
		files: [{ path: "registry/ui/fluid-hover.tsx" }],
		registryDependencies: ["utils"],
	},
	{
		name: "dropzone",
		type: "registry:ui",
		title: "Dropzone",
		description: "上传进度不是一根条，而是看着照片从上到下清晰起来。",
		files: [{ path: "registry/ui/dropzone.tsx" }],
		dependencies: ["lucide-react"],
		registryDependencies: ["utils"],
	},
	{
		name: "toast",
		type: "registry:ui",
		title: "Toast",
		description: "叠在底部的通知，鼠标移上去会展开。",
		files: [{ path: "registry/ui/toast.tsx" }],
		dependencies: ["lucide-react"],
		registryDependencies: ["utils"],
	},
	{
		name: "tuner",
		type: "registry:ui",
		title: "Tuner",
		description: "实时调参面板。数字可以直接拖动，按住 Shift ×10。",
		files: [{ path: "registry/ui/tuner.tsx" }],
		dependencies: ["lucide-react"],
		registryDependencies: ["utils"],
	},
	{
		name: "kbd",
		type: "registry:ui",
		title: "Kbd",
		description: "键盘按键提示。",
		files: [{ path: "registry/ui/kbd.tsx" }],
		registryDependencies: ["utils"],
	},
	{
		name: "pixel-pup",
		type: "registry:ui",
		title: "Pixel Pup",
		description: "一只跟着鼠标跑的像素小狗，追上了会坐下，没人理会睡着。点它。",
		files: [{ path: "registry/ui/pixel-pup.tsx" }],
	},
];

export const components = registry.filter((r) => r.type === "registry:ui");
