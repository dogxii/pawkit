import { ArrowRight, Copy, Footprints, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import { setSoundEnabled, useSoundEnabled } from "@/registry/lib/sounds";
import { components, GROUPS } from "@/registry/registry";
import {
	CommandDialog,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	useCommandHotkey,
} from "@/registry/ui/command";
import { toast } from "@/registry/ui/toast";
import { GithubMark } from "./logo";
import { PupContext } from "./pup";
import { setDark, useDark } from "./theme";

export const PaletteContext = React.createContext<(open: boolean) => void>(() => {});

export function SitePalette({
	open,
	setOpen,
}: {
	open: boolean;
	setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
	useCommandHotkey(setOpen);
	const navigate = useNavigate();
	const dark = useDark();
	const sound = useSoundEnabled();
	const [pup, patchPup] = React.useContext(PupContext);
	const run = (fn: () => void) => () => {
		setOpen(false);
		fn();
	};

	return (
		<CommandDialog open={open} onOpenChange={setOpen} label="搜索 PawKit">
			<CommandInput placeholder="搜索组件或操作…" />
			<CommandList>
				<CommandEmpty>没有找到。小狗也找过了。</CommandEmpty>
				{GROUPS.map((g) => (
					<CommandGroup key={g} heading={g}>
						{components
							.filter((c) => c.group === g)
							.map((c) => (
								<CommandItem
									key={c.name}
									value={`${c.title} ${c.name} ${c.description}`}
									onSelect={run(() => navigate(`/docs/${c.name}`))}
								>
									<ArrowRight />
									{c.title}
									<span className="truncate text-[12px] text-fg-3">{c.description}</span>
								</CommandItem>
							))}
					</CommandGroup>
				))}
				<CommandGroup heading="操作">
					<CommandItem value="theme 主题 深色 浅色 dark light" onSelect={run(() => setDark(!dark))}>
						{dark ? <Sun /> : <Moon />}
						{dark ? "切换到浅色" : "切换到深色"}
					</CommandItem>
					<CommandItem value="sound 音效 声音" onSelect={run(() => setSoundEnabled(!sound))}>
						{sound ? <VolumeX /> : <Volume2 />}
						{sound ? "关闭音效" : "开启音效"}
					</CommandItem>
					<CommandItem
						value="pup dog cat follow 小狗 小猫 跟随"
						onSelect={run(() => patchPup({ follow: !pup.follow }))}
					>
						<Footprints />
						{pup.follow ? "让小狗待着" : "让小狗跟着鼠标"}
					</CommandItem>
					<CommandItem
						value="install theme copy 安装 复制"
						onSelect={run(() => {
							navigator.clipboard.writeText(
								`npx shadcn@latest add ${location.origin}/r/theme.json`,
							);
							toast.success("已复制安装命令");
						})}
					>
						<Copy /> 复制主题安装命令
					</CommandItem>
					<CommandItem
						value="github source 源码"
						onSelect={run(() => window.open("https://github.com/dogxii/pawkit", "_blank"))}
					>
						<GithubMark className="size-4 text-fg-2" /> GitHub
					</CommandItem>
				</CommandGroup>
			</CommandList>
		</CommandDialog>
	);
}
