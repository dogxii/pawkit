import { Check, Minus } from "lucide-react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import type * as React from "react";
import { playSound } from "@/registry/lib/sounds";
import { cn } from "@/registry/lib/utils";

/** Soft rounded checkbox. Gives a small squish on press, then pops the check in. */
function Checkbox({
	className,
	checked,
	sound = true,
	onCheckedChange,
	...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root> & { sound?: boolean }) {
	return (
		<CheckboxPrimitive.Root
			data-slot="checkbox"
			checked={checked}
			onCheckedChange={(v) => {
				if (sound) playSound(v ? "toggleOn" : "toggleOff");
				onCheckedChange?.(v);
			}}
			className={cn(
				"peer inline-flex size-[18px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] outline-none",
				"bg-fill-hover text-on-accent transition-[background-color,transform,box-shadow] duration-150 ease-spring",
				"hover:bg-fg/18 active:scale-90",
				"data-[state=checked]:bg-accent data-[state=indeterminate]:bg-accent",
				"focus-visible:shadow-[0_0_0_3px_var(--pk-accent-soft),0_0_0_1px_var(--pk-accent)]",
				"disabled:cursor-not-allowed disabled:opacity-40 aria-invalid:shadow-[0_0_0_1px_var(--pk-danger)]",
				className,
			)}
			{...props}
		>
			<CheckboxPrimitive.Indicator className="grid animate-pk-in place-items-center">
				{checked === "indeterminate" ? (
					<Minus className="size-3 stroke-[2.6]" />
				) : (
					<Check className="size-3 stroke-[2.6]" />
				)}
			</CheckboxPrimitive.Indicator>
		</CheckboxPrimitive.Root>
	);
}

export { Checkbox };
