import type * as React from "react";
import { cn } from "@/registry/lib/utils";

/** A shrunken, honest piece of product UI — not clip art. */
function Wireframe({ kind }: { kind: "list" | "search" | "inbox" }) {
	const line = "var(--pk-fill-hover)";
	return (
		<svg viewBox="0 0 120 84" className="h-[84px] w-[120px]" aria-hidden>
			<rect x="10" y="6" width="100" height="72" rx="12" fill="var(--pk-surface)" />
			<rect x="10" y="6" width="100" height="72" rx="12" fill="none" stroke="var(--pk-hairline)" />
			{kind === "list" && (
				<>
					<rect
						x="22"
						y="20"
						width="76"
						height="12"
						rx="4"
						fill="none"
						stroke={line}
						strokeDasharray="3 3"
					/>
					<rect
						x="22"
						y="38"
						width="76"
						height="12"
						rx="4"
						fill="none"
						stroke={line}
						strokeDasharray="3 3"
					/>
					<rect
						x="22"
						y="56"
						width="44"
						height="12"
						rx="4"
						fill="none"
						stroke={line}
						strokeDasharray="3 3"
					/>
					<circle cx="92" cy="62" r="9" fill="var(--pk-accent)" />
					<path d="M92 58v8M88 62h8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
				</>
			)}
			{kind === "search" && (
				<>
					<rect x="22" y="18" width="76" height="14" rx="7" fill={line} />
					<circle cx="31" cy="25" r="3" fill="none" stroke="var(--pk-fg-3)" strokeWidth="1.4" />
					<rect x="38" y="23.5" width="22" height="3" rx="1.5" fill="var(--pk-fg-3)" opacity=".5" />
					<circle
						cx="60"
						cy="56"
						r="11"
						fill="none"
						stroke="var(--pk-fg-3)"
						strokeWidth="1.6"
						opacity=".7"
					/>
					<path
						d="M68 64l7 7"
						stroke="var(--pk-fg-3)"
						strokeWidth="1.8"
						strokeLinecap="round"
						opacity=".7"
					/>
					<path
						d="M56 53l8 6M64 53l-8 6"
						stroke="var(--pk-fg-3)"
						strokeWidth="1.4"
						strokeLinecap="round"
						opacity=".5"
					/>
				</>
			)}
			{kind === "inbox" && (
				<>
					<path
						d="M30 40h60l-7-16H37z"
						fill="none"
						stroke={line}
						strokeWidth="1.6"
						strokeLinejoin="round"
					/>
					<path d="M30 40v20a4 4 0 0 0 4 4h52a4 4 0 0 0 4-4V40H74l-4 6H50l-4-6z" fill={line} />
					<path
						d="M54 18l3 3 6-7"
						stroke="var(--pk-success)"
						strokeWidth="1.8"
						fill="none"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</>
			)}
		</svg>
	);
}

interface EmptyStateProps extends Omit<React.ComponentProps<"div">, "title"> {
	/** A built-in wireframe, or your own node. */
	illustration?: "list" | "search" | "inbox" | React.ReactNode;
	title: React.ReactNode;
	description?: React.ReactNode;
	action?: React.ReactNode;
}

function EmptyState({
	illustration = "list",
	title,
	description,
	action,
	className,
	...props
}: EmptyStateProps) {
	return (
		<div
			data-slot="empty-state"
			className={cn("flex flex-col items-center px-6 py-8 text-center", className)}
			{...props}
		>
			<div className="mb-4">
				{typeof illustration === "string" ? (
					<Wireframe kind={illustration as "list" | "search" | "inbox"} />
				) : (
					illustration
				)}
			</div>
			<p className="font-medium text-[15px] text-fg">{title}</p>
			{description && (
				<p className="mt-1 max-w-64 text-[13px] text-fg-2 leading-relaxed">{description}</p>
			)}
			{action && <div className="mt-4">{action}</div>}
		</div>
	);
}

export { EmptyState };
