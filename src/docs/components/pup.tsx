import * as React from "react";
import type { PupPalette, PupPaletteName, PupSpecies } from "@/registry/ui/pixel-pup";

export interface PupSettings {
	follow: boolean;
	species: PupSpecies;
	palette: PupPaletteName | PupPalette;
	bark: string;
}

export const DEFAULT_PUP: PupSettings = {
	follow: false,
	species: "dog",
	palette: "shiba",
	bark: "",
};
const KEY = "pk-pup-settings";

export const PupContext = React.createContext<
	readonly [PupSettings, (patch: Partial<PupSettings>) => void, () => void]
>([DEFAULT_PUP, () => {}, () => {}]);

export function usePupSettingsState() {
	const [s, setS] = React.useState<PupSettings>(() => {
		try {
			return { ...DEFAULT_PUP, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
		} catch {
			return DEFAULT_PUP;
		}
	});
	React.useEffect(() => {
		try {
			localStorage.setItem(KEY, JSON.stringify(s));
		} catch {}
	}, [s]);
	const patch = React.useCallback((p: Partial<PupSettings>) => setS((v) => ({ ...v, ...p })), []);
	const reset = React.useCallback(() => setS(DEFAULT_PUP), []);
	return [s, patch, reset] as const;
}
