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

export default function CommandDemo() {
	const [open, setOpen] = React.useState(false);
	const run = (msg: string) => {
		setOpen(false);
		toast(msg);
	};
	return (
		<>
			<Button variant="surface" onClick={() => setOpen(true)}>
				<Search /> 打开命令面板
			</Button>
			<CommandDialog open={open} onOpenChange={setOpen}>
				<CommandInput placeholder="输入命令…" />
				<CommandList>
					<CommandEmpty>没有找到。</CommandEmpty>
					<CommandGroup heading="外观">
						<CommandItem onSelect={() => run("浅色")}>
							<Sun /> 浅色模式
						</CommandItem>
						<CommandItem onSelect={() => run("深色")}>
							<Moon /> 深色模式
						</CommandItem>
					</CommandGroup>
					<CommandGroup heading="其他">
						<CommandItem onSelect={() => run("汪!")} shortcut="⌘P">
							<Sparkles /> 摸摸小狗
						</CommandItem>
					</CommandGroup>
				</CommandList>
			</CommandDialog>
		</>
	);
}

// In your app: useCommandHotkey(setOpen) toggles it with ⌘K.
