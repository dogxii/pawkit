import {
	ArrowRight,
	Copy,
	Footprints,
	Languages,
	Moon,
	Sparkles,
	Sun,
	Volume2,
	VolumeX,
} from "lucide-react";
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
import { describe, groupName, setLang, tx, useLang } from "../i18n";
import { copyUrlText } from "./code";
import { GithubMark } from "./logo";
import { PupContext } from "./pup";
import { setDark, useDark } from "./theme";

/** Substring match, ranked: start of text > start of a word > anywhere. Fuzzy matching feels random over long descriptions. */
function filter(value: string, search: string) {
	const v = value.toLowerCase();
	const q = search.toLowerCase().trim();
	if (!q) return 1;
	const i = v.indexOf(q);
	if (i === 0) return 1;
	if (i > 0) return /\s/.test(v[i - 1]) ? 0.8 : 0.5;
	return q.split(/\s+/).every((w) => v.includes(w)) ? 0.3 : 0;
}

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
	const lang = useLang();
	const sound = useSoundEnabled();
	const [pup, patchPup] = React.useContext(PupContext);
	const run = (fn: () => void) => () => {
		setOpen(false);
		fn();
	};

	return (
		<CommandDialog
			open={open}
			onOpenChange={setOpen}
			filter={filter}
			label={tx("搜索 PawKit", "Search PawKit")}
		>
			<CommandInput placeholder={tx("搜索组件或操作…", "Search components or actions…")} />
			<CommandList>
				<CommandEmpty>
					{tx("没有找到。小狗也找过了。", "Nothing found. The pup looked too.")}
				</CommandEmpty>
				{GROUPS.map((g) => (
					<CommandGroup key={g} heading={groupName(g)}>
						{components
							.filter((c) => c.group === g)
							.map((c) => (
								<CommandItem
									key={c.name}
									value={`${c.title} ${c.name} ${c.description} ${c.descriptionZh ?? ""}`}
									onSelect={run(() => navigate(`/docs/${c.name}`))}
								>
									<ArrowRight />
									<span className="shrink-0">{c.title}</span>
									<span className="truncate text-[12px] text-fg-3">{describe(c)}</span>
								</CommandItem>
							))}
					</CommandGroup>
				))}
				<CommandGroup heading={tx("操作", "Actions")}>
					<CommandItem value="theme 主题 深色 浅色 dark light" onSelect={run(() => setDark(!dark))}>
						{dark ? <Sun /> : <Moon />}
						{dark ? tx("切换到浅色", "Switch to light") : tx("切换到深色", "Switch to dark")}
					</CommandItem>
					<CommandItem
						value="language 语言 english 中文 i18n"
						onSelect={run(() => setLang(lang === "zh" ? "en" : "zh"))}
					>
						<Languages />
						{lang === "zh" ? "Switch to English" : "切换到中文"}
					</CommandItem>
					<CommandItem value="sound 音效 声音" onSelect={run(() => setSoundEnabled(!sound))}>
						{sound ? <VolumeX /> : <Volume2 />}
						{sound ? tx("关闭音效", "Turn sounds off") : tx("开启音效", "Turn sounds on")}
					</CommandItem>
					<CommandItem
						value="pup dog cat follow 小狗 小猫 跟随"
						onSelect={run(() => patchPup({ follow: !pup.follow }))}
					>
						<Footprints />
						{pup.follow
							? tx("让小狗待着", "Let the pup stay")
							: tx("让小狗跟着鼠标", "Let the pup follow the cursor")}
					</CommandItem>
					<CommandItem
						value="ai agent llms prompt skill 复制给 AI 提示词"
						onSelect={run(() => {
							copyUrlText("/llms.txt");
							toast.success(tx("已复制 AI 文档 (llms.txt)", "Copied llms.txt for AI"));
						})}
					>
						<Sparkles /> {tx("复制给 AI (llms.txt)", "Copy for AI (llms.txt)")}
					</CommandItem>
					<CommandItem
						value="skill agent claude cursor install 安装技能"
						onSelect={run(() => {
							navigator.clipboard.writeText("npx skills add dogxii/pawkit");
							toast.success(tx("已复制 Skill 安装命令", "Skill command copied"));
						})}
					>
						<Copy /> {tx("复制 Skill 安装命令", "Copy skill install command")}
					</CommandItem>
					<CommandItem
						value="install theme copy 安装 复制"
						onSelect={run(() => {
							navigator.clipboard.writeText(
								`npx shadcn@latest add ${location.origin}/r/theme.json`,
							);
							toast.success(tx("已复制安装命令", "Install command copied"));
						})}
					>
						<Copy /> {tx("复制主题安装命令", "Copy theme install command")}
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
