import { Moon, Search, Sparkles, Sun } from "lucide-react";
import * as React from "react";
import { Button } from "@/registry/ui/button";
import {
	CommandDialog,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from "@/registry/ui/command";
import { toast } from "@/registry/ui/toast";
import { tx } from "../i18n";

export default function CommandDemo() {
	const [open, setOpen] = React.useState(false);
	const run = (msg: string) => {
		setOpen(false);
		toast(msg);
	};
	return (
		<>
			<Button variant="surface" onClick={() => setOpen(true)}>
				<Search /> {tx("打开命令面板", "Open command palette")}
			</Button>
			<CommandDialog open={open} onOpenChange={setOpen}>
				<CommandInput placeholder={tx("输入命令…", "Type a command…")} />
				<CommandList>
					<CommandEmpty>{tx("没有找到。", "Nothing found.")}</CommandEmpty>
					<CommandGroup heading={tx("外观", "Appearance")}>
						<CommandItem onSelect={() => run(tx("浅色", "Light"))}>
							<Sun /> {tx("浅色模式", "Light mode")}
						</CommandItem>
						<CommandItem onSelect={() => run(tx("深色", "Dark"))}>
							<Moon /> {tx("深色模式", "Dark mode")}
						</CommandItem>
					</CommandGroup>
					<CommandGroup heading={tx("其他", "Other")}>
						<CommandItem onSelect={() => run(tx("汪!", "Woof!"))} shortcut="⌘P">
							<Sparkles /> {tx("摸摸小狗", "Pet the pup")}
						</CommandItem>
					</CommandGroup>
				</CommandList>
			</CommandDialog>
		</>
	);
}

// In your app: useCommandHotkey(setOpen) toggles it with ⌘K.
