import { Check, ChevronRight } from "lucide-react";
import { DropdownMenu as MenuPrimitive } from "radix-ui";
import type * as React from "react";
import { cn } from "@/registry/lib/utils";

const Menu = MenuPrimitive.Root;
const MenuTrigger = MenuPrimitive.Trigger;
const MenuGroup = MenuPrimitive.Group;
const MenuSub = MenuPrimitive.Sub;
const MenuRadioGroup = MenuPrimitive.RadioGroup;

const panel =
	"z-50 min-w-48 rounded-xl bg-raised p-1 text-[14px] text-fg shadow-float outline-none " +
	"origin-(--radix-dropdown-menu-content-transform-origin) " +
	"data-[state=open]:animate-[pk-pop-in_220ms_var(--pk-spring)] data-[state=closed]:animate-pk-out";

const item =
	"relative flex h-8 cursor-default select-none items-center gap-2 rounded-lg px-2 outline-none " +
	"transition-colors duration-75 data-[highlighted]:bg-fill data-[disabled]:opacity-40 " +
	"[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-fg-2";

function MenuContent({
	className,
	sideOffset = 6,
	...props
}: React.ComponentProps<typeof MenuPrimitive.Content>) {
	return (
		<MenuPrimitive.Portal>
			<MenuPrimitive.Content
				data-slot="menu"
				sideOffset={sideOffset}
				className={cn(panel, className)}
				{...props}
			/>
		</MenuPrimitive.Portal>
	);
}

function MenuItem({
	className,
	shortcut,
	destructive,
	children,
	...props
}: React.ComponentProps<typeof MenuPrimitive.Item> & {
	shortcut?: React.ReactNode;
	destructive?: boolean;
}) {
	return (
		<MenuPrimitive.Item
			className={cn(item, destructive && "text-danger [&_svg]:text-danger", className)}
			{...props}
		>
			{children}
			{shortcut && <span className="ml-auto pl-4 text-[12px] text-fg-3">{shortcut}</span>}
		</MenuPrimitive.Item>
	);
}

function MenuCheckboxItem({
	className,
	children,
	...props
}: React.ComponentProps<typeof MenuPrimitive.CheckboxItem>) {
	return (
		<MenuPrimitive.CheckboxItem className={cn(item, "pr-8", className)} {...props}>
			{children}
			<MenuPrimitive.ItemIndicator className="absolute right-2">
				<Check className="!text-accent" />
			</MenuPrimitive.ItemIndicator>
		</MenuPrimitive.CheckboxItem>
	);
}

function MenuRadioItem({
	className,
	children,
	...props
}: React.ComponentProps<typeof MenuPrimitive.RadioItem>) {
	return (
		<MenuPrimitive.RadioItem className={cn(item, "pr-8", className)} {...props}>
			{children}
			<MenuPrimitive.ItemIndicator className="absolute right-2">
				<Check className="!text-accent" />
			</MenuPrimitive.ItemIndicator>
		</MenuPrimitive.RadioItem>
	);
}

function MenuLabel({ className, ...props }: React.ComponentProps<typeof MenuPrimitive.Label>) {
	return (
		<MenuPrimitive.Label
			className={cn("px-2 pt-1.5 pb-1 text-[12px] text-fg-3", className)}
			{...props}
		/>
	);
}

/** Groups are separated by space and a hairline, never a heavy rule. */
function MenuSeparator({
	className,
	...props
}: React.ComponentProps<typeof MenuPrimitive.Separator>) {
	return (
		<MenuPrimitive.Separator className={cn("mx-2 my-1 h-px bg-hairline", className)} {...props} />
	);
}

function MenuSubTrigger({
	className,
	children,
	...props
}: React.ComponentProps<typeof MenuPrimitive.SubTrigger>) {
	return (
		<MenuPrimitive.SubTrigger
			className={cn(item, "data-[state=open]:bg-fill", className)}
			{...props}
		>
			{children}
			<ChevronRight className="ml-auto" />
		</MenuPrimitive.SubTrigger>
	);
}

function MenuSubContent({
	className,
	...props
}: React.ComponentProps<typeof MenuPrimitive.SubContent>) {
	return (
		<MenuPrimitive.Portal>
			<MenuPrimitive.SubContent sideOffset={6} className={cn(panel, className)} {...props} />
		</MenuPrimitive.Portal>
	);
}

export {
	Menu,
	MenuCheckboxItem,
	MenuContent,
	MenuGroup,
	MenuItem,
	MenuLabel,
	MenuRadioGroup,
	MenuRadioItem,
	MenuSeparator,
	MenuSub,
	MenuSubContent,
	MenuSubTrigger,
	MenuTrigger,
};
