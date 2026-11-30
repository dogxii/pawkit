import { Popover as PopoverPrimitive } from "radix-ui";
import type * as React from "react";
import { cn } from "@/registry/lib/utils";

const Popover = PopoverPrimitive.Root;
const PopoverTrigger = PopoverPrimitive.Trigger;
const PopoverClose = PopoverPrimitive.Close;

/** Grows out of its trigger. */
function PopoverContent({
	className,
	sideOffset = 8,
	align = "center",
	...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
	return (
		<PopoverPrimitive.Portal>
			<PopoverPrimitive.Content
				data-slot="popover"
				sideOffset={sideOffset}
				align={align}
				className={cn(
					"z-50 w-64 rounded-xl bg-raised p-3 text-[14px] text-fg shadow-float outline-none",
					"origin-(--radix-popover-content-transform-origin)",
					"data-[state=open]:animate-[pk-pop-in_260ms_var(--pk-spring)] data-[state=closed]:animate-pk-out",
					className,
				)}
				{...props}
			/>
		</PopoverPrimitive.Portal>
	);
}

export { Popover, PopoverClose, PopoverContent, PopoverTrigger };
