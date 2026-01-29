# Contributing to Crisp Blocks

A step-by-step guide to creating and submitting a community block.

---

## Quick Overview

```
1. Setup    →  Clone repo, install deps, run playground
2. Create   →  Add your block in packages/community/src/
3. Test     →  Preview in playground, verify all themes work
4. Submit   →  Open a Pull Request
```

---

## Step 1: Setup

### Prerequisites

- Node.js 18+
- pnpm 8+ (`npm install -g pnpm`)
- Git

### Clone and Install

```bash
# Fork the repo on GitHub first, then:
git clone https://github.com/YOUR_USERNAME/crisp-blocks.git
cd crisp-blocks

# Install dependencies
pnpm install

# Build all packages
pnpm build

# Start the playground
pnpm playground
```

Open **http://localhost:3333** - you should see the playground with the existing Federal Status block.

---

## Step 2: Create Your Block

### 2.1 Create the folder structure

```bash
mkdir -p packages/community/src/my-block
```

Your block needs 3 files:

```
packages/community/src/my-block/
├── MyBlock.tsx      # Your component
├── types.ts         # TypeScript types
└── index.ts         # Exports
```

### 2.2 Create `types.ts`

```tsx
export interface MyBlockProps {
  // Your custom props here
  refreshInterval?: number;
  onRemove?: () => void;
}
```

### 2.3 Create `MyBlock.tsx`

```tsx
"use client";

import { useState, useEffect } from "react";
import { Block, BlockComponent } from "@intuition-bends/crisp-blocks";
import { Sparkles, Loader2, AlertTriangle } from "lucide-react";
import type { MyBlockProps } from "./types";

export const MyBlock: BlockComponent<MyBlockProps> = ({
  refreshInterval = 60000,
  onRemove,
}) => {
  const [data, setData] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch your data here
    setIsLoading(false);
    setData("Hello World!");
  }, []);

  return (
    <Block title="My Block" icon={<Sparkles size={14} />} onRemove={onRemove}>
      <div className="space-y-3">
        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 size={24} className="animate-spin text-muted" />
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <AlertTriangle size={24} className="mb-2 text-accent-red" />
            <p className="text-sm text-accent-red">Failed to load data</p>
            <p className="text-xs mt-1 text-muted">{error}</p>
          </div>
        )}

        {/* Content */}
        {data && !isLoading && !error && (
          <div className="p-4 rounded-lg bg-surface-secondary text-primary">
            {data}
          </div>
        )}
      </div>
    </Block>
  );
};

// Required: Block metadata
MyBlock.metadata = {
  id: "my-block",
  name: "My Block",
  description: "A brief description of what this block does",
  author: "your-github-username",
  version: "1.0.0",
  category: "community",
  tags: ["example", "starter"],
  dependencies: {
    dataProviders: [],
    features: [],
  },
  layout: {
    minWidth: 2,
    minHeight: 2,
    defaultWidth: 4,
    defaultHeight: 3,
  },
  // Optional: Auto-show for specific events
  // targeting: {
  //   eventTags: ['politics'],
  //   eventSlugs: ['specific-event-slug'],
  // },
};
```

### 2.4 Create `index.ts`

```tsx
export { MyBlock } from "./MyBlock";
export type { MyBlockProps } from "./types";
```

### 2.5 Export from the community package

Edit `packages/community/src/index.ts`:

```tsx
// Existing exports
export { FederalStatusBlock } from "./federal-status";

// Add your block
export { MyBlock } from "./my-block";
export type { MyBlockProps } from "./my-block";
```

---

## Step 3: Test Your Block

### 3.1 Rebuild the packages

```bash
pnpm build
```

### 3.2 Register in the playground

Edit `packages/playground/src/App.tsx`:

```tsx
import { FederalStatusBlock, MyBlock } from "@intuition-bends/crisp-blocks";

const communityBlocks: BlockConfig[] = [
  {
    id: "federal-status",
    name: "Federal Status",
    // ... existing config
  },
  // Add your block here
  {
    id: "my-block",
    name: "My Block",
    description: "A brief description of what this block does",
    author: "your-github-username",
    version: "1.0.0",
    tags: ["example", "starter"],
    component: MyBlock,
    defaultSize: { w: 4, h: 3 },
  },
];
```

### 3.3 Test in the playground

```bash
pnpm playground
```

Open **http://localhost:3333** and:

1. Click the **+** button to see your block in the picker
2. Select your block to preview it
3. **Test all 3 themes** using the theme switcher (Dark, Classic, Light)
4. Resize the block to make sure it looks good at different sizes
5. Verify loading and error states work correctly

### 3.4 Checklist before submitting

- [ ] Block renders correctly in all 3 themes
- [ ] Loading state is handled
- [ ] Error state is handled
- [ ] Block is responsive (looks good when resized)
- [ ] No console errors
- [ ] Uses Tailwind semantic color classes (no hardcoded colors)
- [ ] TypeScript types are included
- [ ] Metadata is complete and accurate

---

## Step 4: Submit Your PR

### 4.1 Create a branch

```bash
git checkout -b feature/my-block
```

### 4.2 Commit your changes

```bash
git add .
git commit -m "feat: add MyBlock community block"
```

### 4.3 Push and open a PR

```bash
git push origin feature/my-block
```

Then open a Pull Request on GitHub with:

- **Title:** `feat: add MyBlock community block`
- **Description:**
  - What your block does
  - Screenshot of the block
  - Any external APIs it uses

---

## Styling with Tailwind v4

Crisp Blocks use Tailwind v4 with a semantic color system. Use the provided utility classes to ensure your block automatically works with all themes (Dark, Classic, Light).

### Semantic Color Classes

```tsx
// ✅ Recommended - Tailwind semantic classes
<div className="p-4 rounded-lg bg-surface-secondary text-primary">
  <span className="text-muted">Label:</span>
  <span className="text-accent-green">+5.2%</span>
</div>

// ❌ Bad - hardcoded Tailwind colors (won't respect themes)
<div className="bg-gray-900 text-white">
```

### Available Utility Classes

| Class                     | Use For                  |
| ------------------------- | ------------------------ |
| `bg-surface-primary`      | Block/card background    |
| `bg-surface-secondary`    | Nested sections          |
| `bg-surface-hover`        | Hover states             |
| `text-primary`            | Headings, important text |
| `text-secondary`          | Body text                |
| `text-muted`              | Labels, hints            |
| `border-border-primary`   | Primary borders          |
| `border-border-secondary` | Subtle borders           |
| `text-accent-green`       | Success, positive values |
| `text-accent-red`         | Errors, negative values  |
| `text-accent-cyan`        | Links, primary actions   |
| `text-accent-yellow`      | Warnings                 |
| `text-accent-pink`        | Highlights               |

### Opacity Modifiers

Use Tailwind's opacity modifier for transparent accent backgrounds:

```tsx
// Status badges with transparent backgrounds
<div className="px-2 py-1 rounded bg-accent-green/10 text-accent-green">
  Open
</div>
<div className="px-2 py-1 rounded bg-accent-red/10 text-accent-red">
  Closed
</div>
<div className="px-2 py-1 rounded bg-accent-yellow/10 text-accent-yellow">
  Delayed
</div>
```

### Layout Classes (Always Allowed)

Standard Tailwind layout/spacing classes work without restriction:

```tsx
// ✅ These are always fine
className = "flex items-center gap-2";
className = "p-4 rounded-lg";
className = "space-y-3";
className = "grid grid-cols-2";
className = "text-sm font-semibold";
```

### Custom Colors (Escape Hatch)

For truly custom colors that don't fit the semantic system (e.g., brand colors, chart colors), you can still use inline styles:

```tsx
// For specific brand or data visualization colors
<div style={{ backgroundColor: "#FF6B35" }}>Custom brand color</div>
```

---

## Common Patterns

### Fetching Data

```tsx
const [data, setData] = useState(null);
const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState<string | null>(null);

useEffect(() => {
  fetch("https://api.example.com/data")
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(setData)
    .catch((err) => setError(err.message))
    .finally(() => setIsLoading(false));
}, []);
```

### Refresh Button in Header

```tsx
<Block
  title="My Block"
  icon={<Sparkles size={14} />}
  onRemove={onRemove}
  headerRight={
    <button
      onClick={handleRefresh}
      disabled={isRefreshing}
      className="p-1 rounded transition-colors text-muted hover:text-primary hover:bg-surface-hover disabled:opacity-50"
    >
      <RefreshCw size={12} className={isRefreshing ? 'animate-spin' : ''} />
    </button>
  }
>
```

### Hover States with Tailwind

```tsx
// Simple hover with Tailwind
<button className="text-muted hover:text-primary bg-surface-secondary hover:bg-surface-hover transition-colors">
  Click me
</button>

// For more complex hover logic (conditional classes)
const [isHovered, setIsHovered] = useState(false);

<button
  onMouseEnter={() => setIsHovered(true)}
  onMouseLeave={() => setIsHovered(false)}
  className={`transition-colors ${
    isHovered ? 'text-accent-cyan border-border-secondary' : 'text-primary border-border-primary'
  }`}
>
```

### Status Indicators

```tsx
function getStatusClasses(status: "open" | "closed" | "delayed") {
  switch (status) {
    case "open":
      return { bg: "bg-accent-green/10", text: "text-accent-green" };
    case "closed":
      return { bg: "bg-accent-red/10", text: "text-accent-red" };
    case "delayed":
      return { bg: "bg-accent-yellow/10", text: "text-accent-yellow" };
  }
}

const { bg, text } = getStatusClasses(status);
<span className={`px-2 py-1 rounded ${bg} ${text}`}>{status}</span>;
```

---

## Questions?

- **Discord:** [Join our community](https://discord.gg/crisp)
- **Issues:** [GitHub Issues](https://github.com/crisp-markets/crisp-blocks/issues)
