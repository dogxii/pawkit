import { Moon, Search, Sun, Volume2, VolumeX } from "lucide-react";
import * as React from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { setSoundEnabled, useSoundEnabled } from "@/registry/lib/sounds";
import { components, GROUPS } from "@/registry/registry";
import { Button } from "@/registry/ui/button";
import { FluidHover, FluidItem } from "@/registry/ui/fluid-hover";
import { Kbd } from "@/registry/ui/kbd";
import { PixelPup } from "@/registry/ui/pixel-pup";
import { Toaster } from "@/registry/ui/toast";
import { Tooltip, TooltipProvider } from "@/registry/ui/tooltip";
import { GithubMark, PawMark } from "./components/logo";
import { PaletteContext, SitePalette } from "./components/palette";
import { PupContext, usePupSettingsState } from "./components/pup";
import { setDark, useDark } from "./components/theme";
import { groupName, setLang, tx, useLang } from "./i18n";
import { ComponentPage } from "./pages/component";
import { GettingStarted } from "./pages/getting-started";
import { Home } from "./pages/home";

function Header() {
	const dark = useDark();
	const lang = useLang();
	const sound = useSoundEnabled();
	const { pathname } = useLocation();
	const section =
		pathname === "/docs" ? "intro" : pathname.startsWith("/docs/") ? "components" : undefined;
	return (
		<header className="sticky top-0 z-40 bg-bg/80 backdrop-blur-xl">
			<div className="mx-auto flex h-14 max-w-[1160px] items-center gap-1 px-5">
				<Link to="/" className="mr-auto flex items-center gap-2 font-semibold text-[15px]">
					<PawMark className="size-5" />
					PawKit
				</Link>
				<FluidHover key={lang} orientation="horizontal" className="gap-0.5" activeValue={section}>
					<FluidItem asChild value="intro" active={section === "intro"}>
						<NavLink to="/docs" className="whitespace-nowrap">
							{tx("开始使用", "Get started")}
						</NavLink>
					</FluidItem>
					<FluidItem asChild value="components" active={section === "components"}>
						<NavLink to={`/docs/${components[0].name}`} className="whitespace-nowrap">
							{tx("组件", "Components")}
						</NavLink>
					</FluidItem>
				</FluidHover>
				<SearchButton />
				<Tooltip content="GitHub" side="bottom">
					<Button variant="ghost" size="icon" asChild className="hidden sm:inline-flex">
						<a href="https://github.com/dogxii/pawkit" aria-label="GitHub">
							<GithubMark />
						</a>
					</Button>
				</Tooltip>
				<Tooltip
					content={sound ? tx("关闭音效", "Mute sounds") : tx("开启音效", "Enable sounds")}
					side="bottom"
				>
					<Button
						variant="ghost"
						size="icon"
						onClick={() => setSoundEnabled(!sound)}
						aria-label={sound ? tx("关闭音效", "Mute sounds") : tx("开启音效", "Enable sounds")}
						className="hidden sm:inline-flex"
					>
						<span className="relative size-4">
							<Volume2
								className={`absolute inset-0 transition-[scale,opacity] duration-300 ease-spring ${sound ? "" : "scale-50 opacity-0"}`}
							/>
							<VolumeX
								className={`absolute inset-0 transition-[scale,opacity] duration-300 ease-spring ${sound ? "scale-50 opacity-0" : "opacity-60"}`}
							/>
						</span>
					</Button>
				</Tooltip>
				<Tooltip content={lang === "zh" ? "English" : "中文"} side="bottom">
					<Button
						variant="ghost"
						size="icon"
						onClick={() => setLang(lang === "zh" ? "en" : "zh")}
						aria-label={lang === "zh" ? "Switch to English" : "切换到中文"}
						className="font-medium text-[13px]"
					>
						{lang === "zh" ? "EN" : "中"}
					</Button>
				</Tooltip>
				<Tooltip content={dark ? tx("浅色", "Light") : tx("深色", "Dark")} side="bottom">
					<Button
						variant="ghost"
						size="icon"
						onClick={() => setDark(!dark)}
						aria-label={tx("切换主题", "Toggle theme")}
					>
						<span className="relative size-4">
							<Sun
								className={`absolute inset-0 transition-[rotate,scale,opacity] duration-400 ease-spring ${dark ? "" : "-rotate-90 scale-50 opacity-0"}`}
							/>
							<Moon
								className={`absolute inset-0 transition-[rotate,scale,opacity] duration-400 ease-spring ${dark ? "rotate-90 scale-50 opacity-0" : ""}`}
							/>
						</span>
					</Button>
				</Tooltip>
			</div>
		</header>
	);
}

function SearchButton() {
	const open = React.useContext(PaletteContext);
	return (
		<>
			<button
				type="button"
				onClick={() => open(true)}
				className="mx-2 hidden h-8 w-44 items-center gap-2 rounded-lg bg-fill px-2.5 text-[13px] text-fg-3 transition-colors hover:bg-fill-hover sm:flex"
			>
				<Search className="size-3.5" />
				{tx("搜索", "Search")}
				<Kbd className="ml-auto bg-raised">⌘K</Kbd>
			</button>
			<Button
				variant="ghost"
				size="icon"
				aria-label={tx("搜索", "Search")}
				onClick={() => open(true)}
				className="sm:hidden"
			>
				<Search />
			</Button>
		</>
	);
}

function Sidebar() {
	const { pathname } = useLocation();
	const current = pathname.split("/")[2] ?? "";
	return (
		<nav className="sticky top-14 hidden h-[calc(100dvh-56px)] w-52 shrink-0 overflow-y-auto py-8 pr-4 [scrollbar-color:transparent_transparent] hover:[scrollbar-color:color-mix(in_srgb,var(--pk-fg)_18%,transparent)_transparent] md:block">
			<FluidHover activeValue={current || "intro"}>
				<FluidItem asChild value="intro" active={!current}>
					<Link to="/docs">{tx("开始使用", "Get started")}</Link>
				</FluidItem>
			</FluidHover>
			{GROUPS.map((g) => (
				<div key={g}>
					<p className="mt-6 mb-1.5 px-2.5 text-[12px] text-fg-3">{groupName(g)}</p>
					<FluidHover activeValue={current}>
						{components
							.filter((c) => c.group === g)
							.map((c) => (
								<FluidItem asChild key={c.name} value={c.name} active={current === c.name}>
									<Link to={`/docs/${c.name}`}>{c.title}</Link>
								</FluidItem>
							))}
					</FluidHover>
				</div>
			))}
		</nav>
	);
}

function MobileNav() {
	const { pathname } = useLocation();
	const current = pathname.split("/")[2] ?? "intro";
	const ref = React.useRef<HTMLDivElement>(null);
	React.useEffect(() => {
		ref.current
			?.querySelector<HTMLElement>(`[data-value="${current}"]`)
			?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
	}, [current]);
	return (
		<div
			ref={ref}
			className="-mx-5 sticky top-14 z-30 overflow-x-auto bg-bg/80 px-5 py-2 backdrop-blur-xl [scrollbar-width:none] md:hidden"
		>
			<FluidHover orientation="horizontal" activeValue={current} className="w-max gap-0.5">
				<FluidItem asChild value="intro" active={current === "intro"}>
					<Link to="/docs">{tx("开始使用", "Get started")}</Link>
				</FluidItem>
				{components.map((c) => (
					<FluidItem asChild key={c.name} value={c.name} active={current === c.name}>
						<Link to={`/docs/${c.name}`}>{c.title}</Link>
					</FluidItem>
				))}
			</FluidHover>
		</div>
	);
}

function DocsLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="mx-auto flex max-w-[1160px] gap-10 px-5">
			<Sidebar />
			<main className="min-w-0 max-w-[760px] flex-1 pb-10 md:py-10">
				<MobileNav />
				<div className="pt-6 md:pt-0">{children}</div>
			</main>
		</div>
	);
}

function NotFound() {
	return (
		<main className="flex min-h-[70dvh] flex-col items-center justify-center gap-5 text-center">
			<p className="font-semibold text-[56px] tracking-tight">404</p>
			<p className="text-fg-2">
				{tx("小狗也没找到这一页。", "Even the pup couldn’t find this page.")}
			</p>
			<Button variant="solid" asChild>
				<Link to="/">{tx("回到首页", "Back home")}</Link>
			</Button>
		</main>
	);
}

function ScrollToTop() {
	const { pathname } = useLocation();
	const lang = useLang();
	// biome-ignore lint/correctness/useExhaustiveDependencies: retitle on language change
	React.useEffect(() => {
		const c = components.find((x) => pathname === `/docs/${x.name}`);
		document.title = c
			? `${c.title} — PawKit`
			: pathname === "/docs"
				? tx("开始使用 — PawKit", "Get started — PawKit")
				: tx("PawKit — Dogxi 的 UI 组件库", "PawKit — Dogxi’s UI kit");
	}, [pathname, lang]);
	// biome-ignore lint/correctness/useExhaustiveDependencies: scroll on route change
	React.useEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);
	return null;
}

export function App() {
	const lang = useLang();
	const pup = usePupSettingsState();
	const [p] = pup;
	const [paletteOpen, setPaletteOpen] = React.useState(false);
	return (
		<PupContext.Provider value={pup}>
			<PaletteContext.Provider value={setPaletteOpen}>
				<TooltipProvider>
					<ScrollToTop />
					<Header />
					<Routes key={lang}>
						<Route path="/" element={<Home />} />
						<Route
							path="/docs"
							element={
								<DocsLayout>
									<GettingStarted />
								</DocsLayout>
							}
						/>
						<Route
							path="/docs/:name"
							element={
								<DocsLayout>
									<ComponentPage />
								</DocsLayout>
							}
						/>
						<Route path="*" element={<NotFound />} />
					</Routes>
					<SitePalette open={paletteOpen} setOpen={setPaletteOpen} />
					<Toaster />
					<PixelPup
						size={4}
						follow={p.follow}
						species={p.species}
						palette={p.palette}
						bark={p.bark || (lang === "en" ? (p.species === "cat" ? "Meow~" : "Woof!") : undefined)}
					/>
				</TooltipProvider>
			</PaletteContext.Provider>
		</PupContext.Provider>
	);
}
