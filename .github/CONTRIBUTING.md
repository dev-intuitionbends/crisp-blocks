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
'use client';

import { useState, useEffect } from 'react';
import { Block, BlockComponent } from '@crisp-blocks/core';
import { Sparkles } from 'lucide-react';
import type { MyBlockProps } from './types';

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
    setData('Hello World!');
  }, []);

  return (
    <Block
      title="My Block"
      icon={<Sparkles size={14} />}
      onRemove={onRemove}
    >
      <div className="space-y-3">
        {/* Loading State */}
        {isLoading && (
          <div
            className="p-4 text-center"
            style={{ color: 'var(--crisp-text-muted)' }}
          >
            Loading...
          </div>
        )}

        {/* Error State */}
        {error && (
          <div
            className="p-4 text-center"
            style={{ color: 'var(--crisp-accent-red)' }}
          >
            {error}
          </div>
        )}

        {/* Content */}
        {data && !isLoading && !error && (
          <div
            className="p-4 rounded-lg"
            style={{
              backgroundColor: 'var(--crisp-surface-secondary)',
              color: 'var(--crisp-text-primary)',
            }}
          >
            {data}
          </div>
        )}
      </div>
    </Block>
  );
};

// Required: Block metadata
MyBlock.metadata = {
  id: 'my-block',
  name: 'My Block',
  description: 'A brief description of what this block does',
  author: 'your-github-username',
  version: '1.0.0',
  category: 'community',
  tags: ['example', 'starter'],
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
export { MyBlock } from './MyBlock';
export type { MyBlockProps } from './types';
```

### 2.5 Export from the community package

Edit `packages/community/src/index.ts`:

```tsx
// Existing exports
export { FederalStatusBlock } from './federal-status';

// Add your block
export { MyBlock } from './my-block';
export type { MyBlockProps } from './my-block';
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
import { FederalStatusBlock, MyBlock } from '@crisp-blocks/community';

const communityBlocks: BlockConfig[] = [
  {
    id: 'federal-status',
    name: 'Federal Status',
    // ... existing config
  },
  // Add your block here
  {
    id: 'my-block',
    name: 'My Block',
    description: 'A brief description of what this block does',
    author: 'your-github-username',
    version: '1.0.0',
    tags: ['example', 'starter'],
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
3. **Test all 3 themes** using the theme switcher (Classic, Contrast, Light)
4. Resize the block to make sure it looks good at different sizes
5. Verify loading and error states work correctly

### 3.4 Checklist before submitting

- [ ] Block renders correctly in all 3 themes
- [ ] Loading state is handled
- [ ] Error state is handled
- [ ] Block is responsive (looks good when resized)
- [ ] No console errors
- [ ] Uses CSS variables for all colors (no hardcoded colors)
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

## Styling Rules

### Use inline styles for colors

```tsx
// ✅ Good - inline styles with CSS variables
<div
  className="p-4 rounded-lg"
  style={{
    backgroundColor: 'var(--crisp-surface-secondary)',
    color: 'var(--crisp-text-primary)',
  }}
>

// ❌ Bad - hardcoded colors
<div className="bg-gray-900 text-white">

// ❌ Bad - Tailwind arbitrary values (breaks in host apps)
<div className="bg-[var(--crisp-surface-secondary)]">
```

### Available CSS Variables

| Variable | Use For |
|----------|---------|
| `--crisp-surface-primary` | Card/block background |
| `--crisp-surface-secondary` | Nested sections |
| `--crisp-surface-hover` | Hover states |
| `--crisp-text-primary` | Headings, important text |
| `--crisp-text-secondary` | Body text |
| `--crisp-text-muted` | Labels, hints |
| `--crisp-border-primary` | Borders |
| `--crisp-accent-green` | Success, positive values |
| `--crisp-accent-red` | Errors, negative values |
| `--crisp-accent-cyan` | Links, primary actions |
| `--crisp-accent-yellow` | Warnings |

### Tailwind classes you CAN use

Layout and spacing classes work fine:

```tsx
// ✅ These are fine
className="flex items-center gap-2"
className="p-4 rounded-lg"
className="space-y-3"
className="grid grid-cols-2"
className="text-sm font-semibold"
```

---

## Common Patterns

### Fetching Data

```tsx
const [data, setData] = useState(null);
const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState<string | null>(null);

useEffect(() => {
  fetch('https://api.example.com/data')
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
      className="p-1 rounded transition-colors"
      style={{ color: 'var(--crisp-text-muted)' }}
    >
      <RefreshCw size={12} className={isRefreshing ? 'animate-spin' : ''} />
    </button>
  }
>
```

### Hover States

```tsx
const [isHovered, setIsHovered] = useState(false);

<button
  onMouseEnter={() => setIsHovered(true)}
  onMouseLeave={() => setIsHovered(false)}
  style={{
    backgroundColor: isHovered
      ? 'var(--crisp-surface-hover)'
      : 'var(--crisp-surface-secondary)',
    color: isHovered
      ? 'var(--crisp-text-primary)'
      : 'var(--crisp-text-muted)',
  }}
>
```

---

## Questions?

- **Discord:** [Join our community](https://discord.gg/crisp)
- **Issues:** [GitHub Issues](https://github.com/crisp-markets/crisp-blocks/issues)
