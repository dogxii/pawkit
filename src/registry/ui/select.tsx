import { Check, ChevronDown } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import type * as React from "react";
import { cn } from "@/registry/lib/utils";

const Select = SelectPrimitive.Root;
const SelectGroup = SelectPrimitive.Group;
const SelectValue = SelectPrimitive.Value;

function SelectTrigger({
	className,
	size = "md",
	children,
	...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & { size?: "sm" | "md" }) {
	return (
		<SelectPrimitive.Trigger
			data-slot="select-trigger"
			data-size={size}
			className={cn(
				"inline-flex w-full items-center justify-between gap-2 whitespace-nowrap bg-field text-fg outline-none",
				"transition-[background-color,box-shadow,transform] duration-150 ease-pk hover:bg-field-hover active:scale-[0.99]",
				"data-[placeholder]:text-fg-3",
				"focus-visible:bg-field-focus focus-visible:shadow-[0_0_0_3px_var(--pk-accent-soft),0_0_0_1px_color-mix(in_oklab,var(--pk-accent)_75%,transparent)]",
				"disabled:pointer-events-none disabled:opacity-40 aria-invalid:shadow-[0_0_0_1px_var(--pk-danger)]",
				size === "sm" ? "h-7 rounded-md px-2.5 text-[13px]" : "h-9 rounded-lg px-3 text-sm",
				"[&>span]:line-clamp-1",
				className,
			)}
			{...props}
		>
			{children}
			<SelectPrimitive.Icon asChild>
				<ChevronDown className="size-4 shrink-0 text-fg-3" />
			</SelectPrimitive.Icon>
		</SelectPrimitive.Trigger>
	);
}

function SelectContent({
	className,
	children,
	position = "popper",
	sideOffset = 6,
	...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
	return (
		<SelectPrimitive.Portal>
			<SelectPrimitive.Content
				data-slot="select-content"
				position={position}
				sideOffset={sideOffset}
				className={cn(
					"z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden rounded-xl bg-raised text-[14px] text-fg shadow-float outline-none",
					"origin-(--radix-select-content-transform-origin)",
					"data-[state=open]:animate-[pk-pop-in_220ms_var(--pk-spring)] data-[state=closed]:animate-pk-out",
					className,
				)}
				{...props}
			>
				<SelectPrimitive.Viewport className="p-1">{children}</SelectPrimitive.Viewport>
			</SelectPrimitive.Content>
		</SelectPrimitive.Portal>
	);
}

function SelectItem({
	className,
	children,
	...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
	return (
		<SelectPrimitive.Item
			data-slot="select-item"
			className={cn(
				"relative flex h-8 cursor-default select-none items-center rounded-lg pr-8 pl-2.5 outline-none",
				"transition-colors duration-75 data-[disabled]:pointer-events-none data-[highlighted]:bg-fill data-[disabled]:opacity-40",
				className,
			)}
			{...props}
		>
			<SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
			<SelectPrimitive.ItemIndicator className="absolute right-2">
				<Check className="size-4 text-accent" />
			</SelectPrimitive.ItemIndicator>
		</SelectPrimitive.Item>
	);
}

function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>) {
	return (
		<SelectPrimitive.Label
			className={cn("px-2.5 pt-1.5 pb-1 text-[12px] text-fg-3", className)}
			{...props}
		/>
	);
}

function SelectSeparator({
	className,
	...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
	return (
		<SelectPrimitive.Separator className={cn("mx-2 my-1 h-px bg-hairline", className)} {...props} />
	);
}

export {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectSeparator,
	SelectTrigger,
	SelectValue,
};
