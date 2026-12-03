<div align="center">

<img src="./.github/assets/pup.gif" width="360" alt="Pixel Pup" />

# PawKit

Dogxi 的 UI 组件库 · **[ui.dogxi.me](https://ui.dogxi.me)**

安静、柔软、有手感的界面组件。npm 装包即用，也能用 shadcn 把源码拷进项目。

Quiet, soft, tactile UI components. Install from npm, or copy the source in with shadcn.

[English](#english) · 中文

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/home-dark.png" />
  <img src="./.github/assets/home-light.png" alt="PawKit" />
</picture>

## 安装

需要 React 19 + Tailwind CSS v4。

```bash
npm i @pawkit/ui
```

```css
@import "tailwindcss";
@import "@pawkit/ui/styles.css";
```

```tsx
import { Button, Switch } from "@pawkit/ui";
```

想改源码？用 shadcn 复制进项目，代码归你：

```bash
npx shadcn@latest add https://ui.dogxi.me/r/theme.json    # 设计 token
npx shadcn@latest add https://ui.dogxi.me/r/switch.json   # 任意组件
```

不用 React（Astro、原生 HTML、Vue、Svelte…）？用 [`@pawkit/elements`](./packages/elements)：

```bash
npm i @pawkit/elements
```

## 组件

| 分组 | 组件 |
| --- | --- |
| 控件 | Button · Juicy Button · Switch · Checkbox · Segmented Control · Stepper · Slider · Input · Select · Kbd |
| 展示 | Card · List · Tabs · Avatar · Empty State |
| 浮层 | Tooltip · Toast · Popover · Menu · Dialog · Sheet · Command |
| 手感 | Fluid Hover · Rolling Number · Dropzone · Tuner · Sounds · Pixel Pup |

## Pixel Pup

一只安静地住在网站角落的像素小狗（或小猫）。会眨眼、转头看你的鼠标，靠近时站起来摇尾巴，太久没人理会睡着。可以点，可以拖，位置会记住。

```tsx
<PixelPup />
<PixelPup species="cat" palette="midnight" bark="喵" />
<PixelPup palette={{ body: "#8c95a1", belly: "#fff", ear: "#5e6670", eye: "#111" }} follow />
```

<img src="./.github/assets/customize.png" alt="Pixel Pup 定制" />

## 设计原则

PawKit 的设计品味来自我 X 上 175 条收藏，蒸馏成了 [DESIGN.md](./DESIGN.md)：能删就删、用灰阶分层而不是边框、只用一个强调色、动效有重量、尊重指针。

给 Agent 用：每个组件页都有「复制给 AI」；[`llms.txt`](https://ui.dogxi.me/llms.txt) / [`llms-full.txt`](https://ui.dogxi.me/llms-full.txt)；shadcn MCP + `@pawkit` 命名空间；Claude Code skill 见 [`skills/pawkit`](./skills/pawkit/SKILL.md)。

## 开发

```bash
bun install
bun dev                 # 文档站
bun run build           # registry → public/r，文档站 → dist
bun run package:build   # npm 包 → packages/ui/dist
bun run elements:build  # 无框架包 → packages/elements/dist
```

```
src/
  styles/pawkit.css     设计 token（随 theme 一起分发）
  registry/ui/*.tsx     组件源码，即用户拿到的代码
  registry/lib/         cn、sounds
  registry/registry.ts  组件清单
  elements/             无框架 CSS 类与自定义元素
  docs/                 文档站 ui.dogxi.me
scripts/build-registry.ts   registry、Markdown 文档、llms.txt、skill
scripts/build-package.ts    npm 包 @pawkit/ui（同一份源码）
scripts/build-elements.ts   npm 包 @pawkit/elements
```

新增组件：写 `src/registry/ui/x.tsx` → 在 `registry.ts` 登记 → 写 `src/docs/demos/x.tsx`。

## English

PawKit is Dogxi's UI kit: 28 components for React 19 + Tailwind CSS v4, built on Radix — plus [`@pawkit/elements`](./packages/elements) (~4 KB gzipped) for Astro, plain HTML, Vue, Svelte, or anywhere without React. Use it from npm or copy the source in with shadcn. Its taste was distilled from 175 bookmarked UI posts into [DESIGN.md](./DESIGN.md): remove what can be removed, layer with gray instead of borders, one accent color, motion with weight, no slop.

```bash
npm i @pawkit/ui
```

```css
@import "tailwindcss";
@import "@pawkit/ui/styles.css";
```

```tsx
import { PixelPup } from "@pawkit/ui";

<PixelPup species="cat" palette="midnight" bark="Meow" />
```

Prefer owning the code? `npx shadcn@latest add https://ui.dogxi.me/r/pixel-pup.json`

Docs (English / 中文): **[ui.dogxi.me](https://ui.dogxi.me)** · For agents: [`llms.txt`](https://ui.dogxi.me/llms.txt)

## License

MIT
