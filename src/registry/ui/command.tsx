import { Command as CommandPrimitive } from "cmdk";
import { Search } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import * as React from "react";
import { playSound } from "@/registry/lib/sounds";
import { cn } from "@/registry/lib/utils";

function Command({ className, ...props }: React.ComponentProps<typeof CommandPrimitive>) {
	return (
		<CommandPrimitive
			data-slot="command"
			className={cn("flex w-full flex-col overflow-hidden text-fg", className)}
			{...props}
		/>
	);
}

function CommandInput({
	className,
	...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
	return (
		<div className="flex items-center gap-2.5 px-4 shadow-[inset_0_-1px_0_var(--pk-hairline)]">
			<Search className="size-4 shrink-0 text-fg-3" />
			<CommandPrimitive.Input
				className={cn(
					"h-12 w-full bg-transparent text-[15px] text-fg outline-none placeholder:text-fg-3",
					className,
				)}
				{...props}
			/>
		</div>
	);
}

function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
	return (
		<CommandPrimitive.List
			className={cn(
				"max-h-[min(376px,60dvh)] scroll-py-2 overflow-y-auto overscroll-contain [&>[cmdk-list-sizer]]:p-2",
				"h-[calc(var(--cmdk-list-height)+16px)] transition-[height] duration-200 ease-pk",
				className,
			)}
			{...props}
		/>
	);
}

function CommandEmpty({
	className,
	...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
	return (
		<CommandPrimitive.Empty
			className={cn("py-10 text-center text-[14px] text-fg-3", className)}
			{...props}
		/>
	);
}

function CommandGroup({
	className,
	...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
	return (
		<CommandPrimitive.Group
			className={cn(
				"[&:not(:first-child)]:mt-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pt-1 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:text-[12px] [&_[cmdk-group-heading]]:text-fg-3",
				className,
			)}
			{...props}
		/>
	);
}

function CommandItem({
	className,
	shortcut,
	children,
	...props
}: React.ComponentProps<typeof CommandPrimitive.Item> & { shortcut?: React.ReactNode }) {
	return (
		<CommandPrimitive.Item
			className={cn(
				"flex h-10 cursor-default select-none items-center gap-2.5 rounded-lg px-2.5 text-[14px] outline-none",
				"transition-colors duration-75 data-[disabled=true]:opacity-40 data-[selected=true]:bg-fill",
				"[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-fg-2",
				className,
			)}
			{...props}
		>
			{children}
			{shortcut && <span className="ml-auto text-[12px] text-fg-3">{shortcut}</span>}
		</CommandPrimitive.Item>
	);
}

/** Toggle with ⌘K / Ctrl+K. */
function useCommandHotkey(setOpen: React.Dispatch<React.SetStateAction<boolean>>, key = "k") {
	React.useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key.toLowerCase() === key && (e.metaKey || e.ctrlKey)) {
				e.preventDefault();
				setOpen((o) => !o);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [setOpen, key]);
}

function CommandDialog({
	open,
	onOpenChange,
	label = "Command menu",
	children,
	...props
}: React.ComponentProps<typeof CommandPrimitive> & {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}) {
	React.useEffect(() => {
		if (open) playSound("whoosh");
	}, [open]);

	return (
		<DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
			<DialogPrimitive.Portal>
				<DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/15 data-[state=closed]:animate-[pk-fade-out_120ms_ease-in_forwards] data-[state=open]:animate-[pk-fade-in_160ms_var(--pk-ease)] dark:bg-black/45" />
				<DialogPrimitive.Content
					aria-describedby={undefined}
					className="-translate-x-1/2 fixed top-[16dvh] left-1/2 z-50 w-[min(560px,calc(100vw-24px))] overflow-hidden rounded-2xl bg-surface shadow-float outline-none data-[state=closed]:animate-[pk-pop-out_120ms_ease-in_forwards] data-[state=open]:animate-[pk-pop-in_240ms_var(--pk-spring)]"
				>
					<DialogPrimitive.Title className="sr-only">{label}</DialogPrimitive.Title>
					<Command label={label} {...props}>
						{children}
					</Command>
				</DialogPrimitive.Content>
			</DialogPrimitive.Portal>
		</DialogPrimitive.Root>
	);
}

export {
	Command,
	CommandDialog,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	useCommandHotkey,
};
