# Crisp Blocks

Community-built data blocks for the [Crisp](https://crisp.trade) prediction market terminal.

[![npm version](https://img.shields.io/npm/v/@crisp-blocks/community.svg)](https://www.npmjs.com/package/@crisp-blocks/community)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](.github/CONTRIBUTING.md)

---

## What is this?

Crisp has a modular dashboard with drag-and-drop data blocks. This repo lets you:

- **Build** custom blocks using our SDK
- **Test** blocks locally in the playground
- **Share** blocks with the Crisp community

---

## Community Blocks

Browse all available blocks: **[BLOCKS.md](BLOCKS.md)**

Want to add yours? See [Contributing](#contributing).

---

## Using Blocks

```bash
npm install @crisp-blocks/community
```

```tsx
import { FederalStatusBlock } from "@crisp-blocks/community";

<FederalStatusBlock onRemove={handleRemove} />;
```

---

## Contributing

### Quick Start

```bash
# Clone and setup
git clone https://github.com/crisp-markets/crisp-blocks.git
cd crisp-blocks
pnpm install
pnpm build

# Start the playground
pnpm playground
```

Open http://localhost:3333 to preview blocks with theme switching.

### Create a Block

**See the full guide:** [CONTRIBUTING.md](.github/CONTRIBUTING.md)

```
1. Setup    →  Clone repo, install deps, run playground
2. Create   →  Add your block in packages/community/src/
3. Test     →  Preview in playground, verify all themes work
4. Submit   →  Open a Pull Request
```

---

## Block Example

```tsx
import { Block, BlockComponent } from "@crisp-blocks/core";
import { Star } from "lucide-react";

export const MyBlock: BlockComponent<MyBlockProps> = ({ onRemove }) => {
  return (
    <Block title="My Block" icon={<Star size={14} />} onRemove={onRemove}>
      <div className="p-4 rounded-lg bg-surface-secondary text-primary">
        Hello World!
      </div>
    </Block>
  );
};

MyBlock.metadata = {
  id: "my-block",
  name: "My Block",
  description: "Does something cool",
  author: "your-username",
  version: "1.0.0",
  category: "community",
  tags: ["example"],
  layout: { minWidth: 2, minHeight: 2, defaultWidth: 4, defaultHeight: 3 },
};
```

---

## Styling

Use **Tailwind v4 utility classes** with Crisp's semantic color system:

```tsx
// ✅ Recommended - Tailwind classes with semantic colors
<div className="bg-surface-secondary text-primary border border-border-primary">
<span className="text-muted">Label</span>
<span className="text-accent-green">+5.2%</span>

// ❌ Bad - hardcoded Tailwind colors
<div className="bg-gray-900 text-white">
```

### Available Utility Classes

| Class                   | Use                      |
| ----------------------- | ------------------------ |
| `bg-surface-primary`    | Block background         |
| `bg-surface-secondary`  | Nested sections          |
| `bg-surface-hover`      | Hover states             |
| `text-primary`          | Headings, important text |
| `text-secondary`        | Body text                |
| `text-muted`            | Labels, hints            |
| `border-border-primary` | Borders                  |
| `text-accent-green`     | Success, positive values |
| `text-accent-red`       | Errors, negative values  |
| `text-accent-cyan`      | Links, primary actions   |
| `text-accent-yellow`    | Warnings                 |
| `text-accent-pink`      | Highlights               |

### Opacity Modifiers

Use Tailwind's opacity modifier for transparent backgrounds:

```tsx
// 10% opacity background
<div className="bg-accent-green/10 text-accent-green">Success</div>
<div className="bg-accent-red/10 text-accent-red">Error</div>
```

---

## Packages

| Package                   | Description                 |
| ------------------------- | --------------------------- |
| `@crisp-blocks/core`      | SDK for building blocks     |
| `@crisp-blocks/community` | Community blocks collection |

---

## Links

- [Crisp App](https://crisp.trade)
- [Community Blocks](BLOCKS.md)
- [Contributing Guide](.github/CONTRIBUTING.md)
- [Discord](https://discord.gg/crisp)
- [Issues](https://github.com/crisp-markets/crisp-blocks/issues)

---

MIT License
