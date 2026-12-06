import { X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import type * as React from "react";
import { cn } from "@/registry/lib/utils";

const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogClose = DialogPrimitive.Close;

function DialogOverlay({
	className,
	...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
	return (
		<DialogPrimitive.Overlay
			className={cn(
				"fixed inset-0 z-50 bg-black/20 backdrop-blur-[2px] dark:bg-black/50",
				"data-[state=open]:animate-[pk-fade-in_200ms_var(--pk-ease)] data-[state=closed]:animate-[pk-fade-out_150ms_ease-in_forwards]",
				className,
			)}
			{...props}
		/>
	);
}

/** A centered card that springs in. Title is required for screen readers; hide it with `sr-only` if needed. */
function DialogContent({
	className,
	children,
	showClose = true,
	closeLabel = "Close",
	...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
	showClose?: boolean;
	/** Accessible name of the close button. */
	closeLabel?: string;
}) {
	return (
		<DialogPrimitive.Portal>
			<DialogOverlay />
			<DialogPrimitive.Content
				data-slot="dialog"
				className={cn(
					"-translate-x-1/2 -translate-y-1/2 fixed top-1/2 left-1/2 z-50 w-[min(420px,calc(100vw-32px))]",
					"rounded-2xl bg-surface p-5 shadow-float outline-none",
					"data-[state=open]:animate-[pk-pop-in_320ms_var(--pk-spring)] data-[state=closed]:animate-[pk-pop-out_140ms_ease-in_forwards]",
					className,
				)}
				{...props}
			>
				{children}
				{showClose && (
					<DialogPrimitive.Close
						aria-label={closeLabel}
						className="absolute top-3.5 right-3.5 grid size-7 place-items-center rounded-full text-fg-3 transition hover:bg-fill hover:text-fg active:scale-90"
					>
						<X className="size-4" />
					</DialogPrimitive.Close>
				)}
			</DialogPrimitive.Content>
		</DialogPrimitive.Portal>
	);
}

function DialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
	return (
		<DialogPrimitive.Title
			className={cn("pr-8 font-semibold text-[17px] text-fg", className)}
			{...props}
		/>
	);
}

function DialogDescription({
	className,
	...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
	return (
		<DialogPrimitive.Description
			className={cn("mt-1.5 text-[14px] text-fg-2 leading-relaxed", className)}
			{...props}
		/>
	);
}

function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
	return <div className={cn("mt-5 flex justify-end gap-2", className)} {...props} />;
}

export {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogOverlay,
	DialogTitle,
	DialogTrigger,
};
