import { Search } from "lucide-react";
import type * as React from "react";
import { cn } from "@/registry/lib/utils";

const base =
	"w-full min-w-0 rounded-lg bg-field px-3 text-sm text-fg outline-none placeholder:text-fg-3 " +
	"transition-[background-color,box-shadow] duration-150 ease-pk hover:bg-field-hover " +
	"focus-visible:bg-field-focus focus-visible:shadow-[0_0_0_3px_var(--pk-accent-soft),0_0_0_1px_color-mix(in_oklab,var(--pk-accent)_75%,transparent)] focus-visible:outline-none " +
	"disabled:opacity-40 aria-invalid:shadow-[0_0_0_1px_var(--pk-danger)]";

const field = `h-9 ${base}`;

function Input({ className, ...props }: React.ComponentProps<"input">) {
	return <input data-slot="input" className={cn(field, className)} {...props} />;
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
	return (
		<textarea
			data-slot="textarea"
			className={cn(
				base,
				"min-h-[88px] resize-y py-2.5 leading-relaxed [field-sizing:content]",
				className,
			)}
			{...props}
		/>
	);
}

interface SearchFieldProps extends React.ComponentProps<"input"> {
	/** Rendered on the right, e.g. <Kbd>⌘K</Kbd>. Hidden while typing. */
	trailing?: React.ReactNode;
}

function SearchField({ className, trailing, placeholder = " ", ...props }: SearchFieldProps) {
	return (
		<label className={cn("group relative flex items-center", className)}>
			<input
				type="search"
				data-slot="search-field"
				placeholder={placeholder}
				className={cn(
					field,
					"peer pl-8 [&::-webkit-search-cancel-button]:hidden",
					trailing && "pr-12",
				)}
				{...props}
			/>
			<Search className="pointer-events-none absolute left-2.5 size-4 text-fg-3 transition-colors peer-focus-visible:text-fg-2" />
			{trailing && (
				<span className="pointer-events-none absolute inset-y-0 right-2 flex items-center transition-opacity duration-150 peer-[:not(:placeholder-shown)]:opacity-0 [&_[data-slot=kbd]]:bg-raised">
					{trailing}
				</span>
			)}
		</label>
	);
}

export { Input, SearchField, Textarea };
