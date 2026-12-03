import * as React from "react";
import { cn } from "@/registry/lib/utils";

interface RollingNumberProps extends Omit<React.ComponentProps<"span">, "children" | "prefix"> {
	value: number;
	format?: Intl.NumberFormatOptions;
	prefix?: React.ReactNode;
	suffix?: React.ReactNode;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Each digit sits on its own vertical 0–9 reel, so 1,289 → 1,290 only spins the
 * tens and ones while 1 and 2 stay still.
 */
function RollingNumber({ value, format, prefix, suffix, className, ...props }: RollingNumberProps) {
	const formatted = React.useMemo(
		() => new Intl.NumberFormat(undefined, format).format(value),
		[value, format],
	);

	// Key digits from right to left (ones, tens, hundreds…) so place values stay stable.
	const parts = React.useMemo(() => {
		const chars = [...formatted];
		let place = 0;
		const out: { key: string; ch: string; digit: number | null }[] = [];
		for (let i = chars.length - 1; i >= 0; i--) {
			const ch = chars[i];
			const code = ch.charCodeAt(0) - 48;
			if (code >= 0 && code <= 9) {
				out.push({ key: `d${place++}`, ch, digit: code });
			} else {
				out.push({ key: `s${place}-${ch}`, ch, digit: null });
			}
		}
		return out.reverse();
	}, [formatted]);

	return (
		<span
			data-slot="rolling-number"
			className={cn("inline-flex items-baseline tabular-nums", className)}
			{...props}
		>
			<span className="sr-only">
				{prefix}
				{formatted}
				{suffix}
			</span>
			{prefix && <span aria-hidden>{prefix}</span>}
			<span aria-hidden className="inline-flex items-baseline leading-none">
				{parts.map((p) =>
					p.digit === null ? (
						<span key={p.key} className="inline-block animate-pk-in">
							{p.ch}
						</span>
					) : (
						<span
							key={p.key}
							className="relative inline-block h-[1em] overflow-hidden leading-none"
						>
							<span
								className="flex flex-col transition-[translate] duration-380 ease-spring"
								style={{ translate: `0 ${-p.digit * 10}%` }}
							>
								{DIGITS.map((d) => (
									<span key={d} className="grid h-[1em] place-items-center leading-none">
										{d}
									</span>
								))}
							</span>
						</span>
					),
				)}
			</span>
			{suffix && <span aria-hidden>{suffix}</span>}
		</span>
	);
}

export { RollingNumber };
