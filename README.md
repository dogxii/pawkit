# PawKit

Dogxi 的 UI 组件库 · [ui.dogxi.me](https://ui.dogxi.me)

安静、柔软、有手感的 React 组件。不是 npm 包 —— 通过 shadcn CLI 把代码复制进你的项目，代码归你。

```bash
npx shadcn@latest add https://ui.dogxi.me/r/theme.json   # 设计 token
npx shadcn@latest add https://ui.dogxi.me/r/switch.json  # 任意组件
```

```css
@import "tailwindcss";
@import "./styles/pawkit.css";
```

## 组件

Button · Switch · Segmented Control · Stepper · Slider · Input · Card · List · Tooltip · Fluid Hover · Dropzone · Toast · Tuner · Kbd · Pixel Pup

## 设计原则

见 [DESIGN.md](./DESIGN.md)。给 Agent 用：[`/llms.txt`](https://ui.dogxi.me/llms.txt)。

## 开发

```bash
bun install
bun dev              # 文档站 http://localhost:5173
bun run build        # registry → public/r，文档站 → dist
```

```
src/
  styles/pawkit.css     设计 token（随 theme 一起分发）
  registry/ui/*.tsx     组件源码（即用户拿到的代码）
  registry/registry.ts  组件清单
  docs/                 文档站 ui.dogxi.me
scripts/build-registry.ts
```

新增组件：写 `src/registry/ui/x.tsx` → 在 `registry.ts` 登记 → 写 `src/docs/demos/x.tsx`。
