import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge PawKit's own theme values, so `ease-pk` overrides `ease-spring`
// and `animate-pk-out` overrides `animate-pk-in` instead of both sticking around.
const twMerge = extendTailwindMerge({
	extend: {
		theme: {
			ease: ["pk", "spring"],
			animate: ["pk-in", "pk-out", "pk-spin"],
		},
	},
});

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}
