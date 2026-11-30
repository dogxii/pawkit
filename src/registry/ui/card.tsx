import type * as React from "react";
import { cn } from "@/registry/lib/utils";

/** A quiet surface. Layered by shadow and a step of gray — never a border. */
function Card({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="card"
			className={cn("rounded-2xl bg-surface p-4 shadow-card", className)}
			{...props}
		/>
	);
}

function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
	return <h3 className={cn("font-semibold text-[15px] text-fg", className)} {...props} />;
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
	return <p className={cn("text-[13px] text-fg-2", className)} {...props} />;
}

export { Card, CardDescription, CardTitle };
