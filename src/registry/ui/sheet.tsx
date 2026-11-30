import { Dialog as SheetPrimitive } from "radix-ui";
import type * as React from "react";
import { cn } from "@/registry/lib/utils";

const Sheet = SheetPrimitive.Root;
const SheetTrigger = SheetPrimitive.Trigger;
const SheetClose = SheetPrimitive.Close;
const SheetTitle = SheetPrimitive.Title;
const SheetDescription = SheetPrimitive.Description;

/** A panel that slides in from the right, or rises from the bottom like an iOS sheet. */
function SheetContent({
	side = "right",
	className,
	children,
	...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & { side?: "right" | "bottom" }) {
	return (
		<SheetPrimitive.Portal>
			<SheetPrimitive.Overlay className="fixed inset-0 z-50 bg-black/20 data-[state=closed]:animate-[pk-fade-out_200ms_ease-in_forwards] data-[state=open]:animate-[pk-fade-in_240ms_var(--pk-ease)] dark:bg-black/50" />
			<SheetPrimitive.Content
				data-slot="sheet"
				data-side={side}
				className={cn(
					"fixed z-50 bg-surface shadow-float outline-none",
					side === "right" &&
						"top-2 right-2 bottom-2 w-[min(380px,calc(100vw-16px))] rounded-2xl p-5 data-[state=closed]:animate-[pk-sheet-right-out_200ms_ease-in_forwards] data-[state=open]:animate-[pk-sheet-right-in_380ms_var(--pk-ease)]",
					side === "bottom" &&
						"right-0 bottom-0 left-0 mx-auto max-h-[85dvh] w-full max-w-[560px] rounded-t-3xl px-5 pt-2.5 pb-[max(20px,env(safe-area-inset-bottom))] data-[state=closed]:animate-[pk-sheet-up-out_200ms_ease-in_forwards] data-[state=open]:animate-[pk-sheet-up-in_400ms_var(--pk-ease)]",
					className,
				)}
				{...props}
			>
				{side === "bottom" && (
					<div aria-hidden className="mx-auto mb-4 h-1 w-9 rounded-full bg-fg/15" />
				)}
				{children}
			</SheetPrimitive.Content>
		</SheetPrimitive.Portal>
	);
}

export { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger };
