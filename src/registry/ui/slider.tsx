import { Slider as SliderPrimitive } from "radix-ui";
import type * as React from "react";
import { cn } from "@/registry/lib/utils";

/** A thick, calm track with a white thumb that grows a little while dragged. */
function Slider({
	className,
	defaultValue,
	value,
	min = 0,
	max = 100,
	...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
	const values = value ?? defaultValue ?? [min];
	return (
		<SliderPrimitive.Root
			data-slot="slider"
			defaultValue={defaultValue}
			value={value}
			min={min}
			max={max}
			className={cn(
				"relative flex h-5 w-full touch-none select-none items-center data-[disabled]:opacity-40",
				className,
			)}
			{...props}
		>
			<SliderPrimitive.Track className="relative h-1.5 grow overflow-hidden rounded-full bg-fg/10">
				<SliderPrimitive.Range className="absolute h-full rounded-full bg-accent" />
			</SliderPrimitive.Track>
			{values.map((_, i) => (
				<SliderPrimitive.Thumb
					// biome-ignore lint/suspicious/noArrayIndexKey: thumbs are positional
					key={i}
					className={cn(
						"block size-5 cursor-grab rounded-full bg-white shadow-thumb outline-none",
						"transition-[scale,box-shadow] duration-200 ease-spring active:scale-110 active:cursor-grabbing",
						"focus-visible:shadow-[var(--pk-shadow-thumb),0_0_0_4px_var(--pk-accent-soft)]",
					)}
				/>
			))}
		</SliderPrimitive.Root>
	);
}

export { Slider };
