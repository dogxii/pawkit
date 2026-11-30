<div align="center">

<img src="./.github/assets/pup.gif" width="360" alt="Pixel Pup" />

# PawKit

Dogxi 的 UI 组件库 · **[ui.dogxi.me](https://ui.dogxi.me)**

安静、柔软、有手感的 React 组件。不是 npm 包：通过 shadcn CLI 把代码复制进你的项目，代码归你。

Quiet, soft, tactile React components. Not an npm package — the shadcn CLI copies the code into your project, and it's yours.

[English](#english) · 中文

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/home-dark.png" />
  <img src="./.github/assets/home-light.png" alt="PawKit" />
</picture>

## 安装

```bash
npx shadcn@latest add https://ui.dogxi.me/r/theme.json    # 设计 token
npx shadcn@latest add https://ui.dogxi.me/r/switch.json   # 任意组件
```

```css
@import "tailwindcss";
@import "./styles/pawkit.css";
```

需要 React 19 + Tailwind CSS v4。

## 组件

| 分组 | 组件 |
| --- | --- |
| 控件 | Button · Juicy Button · Switch · Segmented Control · Stepper · Slider · Input · Kbd |
| 展示 | Card · List · Tabs · Avatar · Empty State |
| 浮层 | Tooltip · Toast · Popover · Menu · Dialog · Sheet · Command |
| 手感 | Fluid Hover · Dropzone · Tuner · Sounds · Pixel Pup |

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

给 Agent 用：把 [`ui.dogxi.me/llms.txt`](https://ui.dogxi.me/llms.txt) 丢给它。

## 开发

```bash
bun install
bun dev              # 文档站
bun run build        # registry → public/r，文档站 → dist
```

```
src/
  styles/pawkit.css     设计 token（随 theme 一起分发）
  registry/ui/*.tsx     组件源码，即用户拿到的代码
  registry/lib/         cn、sounds
  registry/registry.ts  组件清单
  docs/                 文档站 ui.dogxi.me
scripts/build-registry.ts
```

新增组件：写 `src/registry/ui/x.tsx` → 在 `registry.ts` 登记 → 写 `src/docs/demos/x.tsx`。

## English

PawKit is Dogxi's UI kit: 25 components for React 19 + Tailwind CSS v4, built on Radix, distributed as a shadcn registry. Its taste was distilled from 175 bookmarked UI posts into [DESIGN.md](./DESIGN.md): remove what can be removed, layer with gray instead of borders, one accent color, motion with weight, no slop.

```bash
npx shadcn@latest add https://ui.dogxi.me/r/theme.json    # design tokens
npx shadcn@latest add https://ui.dogxi.me/r/pixel-pup.json # or any component
```

```tsx
<PixelPup species="cat" palette="midnight" bark="Meow" />
```

Docs (English / 中文): **[ui.dogxi.me](https://ui.dogxi.me)** · For agents: [`llms.txt`](https://ui.dogxi.me/llms.txt)

## License

MIT
