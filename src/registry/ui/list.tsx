import { ChevronRight } from "lucide-react";
import * as React from "react";
import { cn } from "@/registry/lib/utils";

/** iOS-style grouped list. Rows are separated by an inset hairline that starts after the icon. */
function List({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="list"
			className={cn("overflow-hidden rounded-xl bg-surface shadow-card", className)}
			{...props}
		/>
	);
}

function ListSection({
	title,
	footer,
	className,
	children,
}: {
	title?: React.ReactNode;
	footer?: React.ReactNode;
	className?: string;
	children: React.ReactNode;
}) {
	return (
		<section className={cn("space-y-1.5", className)}>
			{title && <h4 className="px-4 font-medium text-[12px] text-fg-3">{title}</h4>}
			<List>{children}</List>
			{footer && <p className="px-4 text-[12px] text-fg-3">{footer}</p>}
		</section>
	);
}

interface ListItemProps extends Omit<React.ComponentProps<"button">, "title" | "value"> {
	/** A small rounded tile, e.g. <ListIcon color="#0a7cff"><Mail/></ListIcon> */
	icon?: React.ReactNode;
	title: React.ReactNode;
	/** Secondary value on the right, e.g. "Connected". */
	value?: React.ReactNode;
	/** Any control on the right (Switch…). Rows with an accessory are not buttons. */
	accessory?: React.ReactNode;
	chevron?: boolean;
	href?: string;
	asChild?: boolean;
}

function ListItem({
	icon,
	title,
	value,
	accessory,
	chevron = !accessory,
	href,
	asChild,
	children,
	className,
	...props
}: ListItemProps) {
	const inner = (
		<>
			{icon}
			<span className="flex min-h-11 flex-1 items-center gap-2 py-2.5 pr-4 shadow-[inset_0_-0.5px_0_var(--pk-hairline)] group-last/item:shadow-none">
				<span className="flex-1 truncate text-left text-fg">{title}</span>
				{value && <span className="text-fg-2">{value}</span>}
				{accessory}
				{chevron && <ChevronRight className="-mr-1 size-4 text-fg-3" />}
			</span>
		</>
	);
	const cls = cn(
		"group/item flex w-full items-center gap-3 pl-4 text-[14px]",
		!accessory && "transition-colors duration-100 hover:bg-fill/60 active:bg-fill",
		className,
	);
	if (asChild && React.isValidElement<{ className?: string }>(children)) {
		return React.cloneElement(
			children,
			{
				"data-slot": "list-item",
				className: cn(cls, children.props.className),
			} as React.HTMLAttributes<HTMLElement>,
			inner,
		);
	}
	if (accessory) {
		return (
			<div data-slot="list-item" className={cls}>
				{inner}
			</div>
		);
	}
	if (href) {
		return (
			<a href={href} data-slot="list-item" className={cls}>
				{inner}
			</a>
		);
	}
	return (
		<button type="button" data-slot="list-item" className={cls} {...props}>
			{inner}
		</button>
	);
}

function ListIcon({
	color = "var(--pk-accent)",
	className,
	...props
}: React.ComponentProps<"span"> & { color?: string }) {
	return (
		<span
			className={cn(
				"grid size-[26px] shrink-0 place-items-center rounded-[7px] text-white [&_svg]:size-[15px]",
				className,
			)}
			style={{ background: color }}
			{...props}
		/>
	);
}

export { List, ListIcon, ListItem, ListSection };
