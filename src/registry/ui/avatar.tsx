import { Avatar as AvatarPrimitive } from "radix-ui";
import * as React from "react";
import { cn } from "@/registry/lib/utils";

const TINTS = ["#0a7cff", "#30c25a", "#ff9f0a", "#ff375f", "#5e5ce6", "#64d2ff", "#bf5af2"];
const tint = (s: string) => TINTS[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % TINTS.length];
const initials = (name: string) =>
	/[一-鿿]/.test(name)
		? name.slice(-1)
		: name
				.split(/\s+/)
				.map((w) => w[0])
				.join("")
				.slice(0, 2)
				.toUpperCase();

interface AvatarProps extends React.ComponentProps<typeof AvatarPrimitive.Root> {
	src?: string;
	name: string;
	size?: number;
}

/** Falls back to tinted initials (the last character for Chinese names). */
function Avatar({ src, name, size = 32, className, style, ...props }: AvatarProps) {
	return (
		<AvatarPrimitive.Root
			data-slot="avatar"
			className={cn(
				"relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full",
				className,
			)}
			style={{ width: size, height: size, ...style }}
			{...props}
		>
			{src && <AvatarPrimitive.Image src={src} alt={name} className="size-full object-cover" />}
			<AvatarPrimitive.Fallback
				delayMs={src ? 400 : 0}
				className="grid size-full place-items-center font-semibold text-white"
				style={{ background: tint(name), fontSize: size * 0.4 }}
			>
				{initials(name)}
			</AvatarPrimitive.Fallback>
		</AvatarPrimitive.Root>
	);
}

/** Overlapping stack. Hover fans it out a little. */
function AvatarGroup({
	className,
	children,
	max,
	size = 32,
}: {
	className?: string;
	children: React.ReactNode;
	max?: number;
	size?: number;
}) {
	const all = React.Children.toArray(children).filter(React.isValidElement<Partial<AvatarProps>>);
	const shown = max ? all.slice(0, max) : all;
	const rest = all.length - shown.length;
	return (
		<div data-slot="avatar-group" className={cn("group/av flex items-center", className)}>
			{shown.map((child, i) => (
				<span
					key={child.key ?? i}
					className="ml-(--ov) flex rounded-full shadow-[0_0_0_2px_var(--pk-surface)] transition-[margin] duration-300 ease-spring first:ml-0 group-hover/av:ml-[calc(var(--ov)+8px)] group-hover/av:first:ml-0"
					style={{ "--ov": `${-size * 0.3}px`, zIndex: shown.length - i } as React.CSSProperties}
				>
					{child.props.size === undefined ? React.cloneElement(child, { size }) : child}
				</span>
			))}
			{rest > 0 && (
				<span
					className="ml-(--ov) grid place-items-center rounded-full bg-fill font-medium text-fg-2 shadow-[0_0_0_2px_var(--pk-surface)] transition-[margin] duration-300 ease-spring group-hover/av:ml-[calc(var(--ov)+8px)]"
					style={
						{
							width: size,
							height: size,
							"--ov": `${-size * 0.3}px`,
							fontSize: size * 0.34,
						} as React.CSSProperties
					}
				>
					+{rest}
				</span>
			)}
		</div>
	);
}

export { Avatar, AvatarGroup };
