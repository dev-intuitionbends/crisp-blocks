# Crisp Blocks - Implementation Plan

## Executive Summary

This document outlines the technical strategy for creating an open-source community blocks ecosystem (`crisp-blocks`). The goal is to enable community contributions while maintaining code quality and security standards.

**Important:** This repository is for **community-contributed blocks only**. Official Crisp blocks (Leaderboard, Portfolio, Trading, etc.) remain proprietary and are maintained in the main Crisp web repository.

---

## 1. Scope

### 1.1 What's Open Source

| Package | Description |
|---------|-------------|
| `@crisp-blocks/core` | SDK for building blocks - base `<Block>` component, types, theming, context |
| `@crisp-blocks/community` | Collection of community-contributed blocks |
| `create-crisp-block` | CLI tool for scaffolding new blocks |

### 1.2 What Remains Proprietary

- Official blocks (LeaderboardBlock, PortfolioBlock, TradingBlock, etc.)
- Internal hooks (useLeaderboard, usePortfolio, useOrders, etc.)
- Internal stores (useTabStore, useWalletWatchlistStore, etc.)
- Crisp web application

### 1.3 Integration Strategy

Community blocks integrate into Crisp via:
1. **Props-based data** - Crisp passes data to community blocks as props
2. **Navigation callbacks** - Blocks use `useCrisp()` context for navigation
3. **Theme inheritance** - CSS variables ensure visual consistency

---

## 2. Proposed Architecture

### 2.1 Package Structure

```
crisp-blocks/
├── packages/
│   ├── core/                    # SDK for building blocks
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   └── Block.tsx    # Base Block component
│   │   │   ├── context/
│   │   │   │   └── CrispProvider.tsx
│   │   │   ├── types/
│   │   │   │   ├── block.ts
│   │   │   │   ├── market.ts
│   │   │   │   └── trading.ts
│   │   │   ├── theme/
│   │   │   │   └── variables.css
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── community/               # Community blocks collection
│   │   ├── src/
│   │   │   ├── whale-tracker/
│   │   │   │   ├── WhaleTrackerBlock.tsx
│   │   │   │   ├── types.ts
│   │   │   │   └── index.ts
│   │   │   ├── sentiment/
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   └── create-block/            # CLI scaffolding tool
│       ├── src/
│       │   └── index.ts
│       ├── templates/
│       │   ├── basic/
│       │   └── data-fetching/
│       └── package.json
│
├── examples/
│   ├── basic-block/             # Minimal block example
│   └── data-fetching/           # Block with external data
│
├── docs/
│   ├── getting-started.md
│   ├── creating-blocks.md
│   ├── theming.md
│   └── api-reference.md
│
├── .github/
│   ├── CONTRIBUTING.md
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/
│       ├── ci.yml
│       └── publish.yml
│
├── package.json                 # Monorepo root
├── turbo.json                   # Turborepo config
├── tsconfig.json
└── README.md
```

### 2.2 Core Package Design

#### CrispProvider Context

```typescript
// packages/core/src/context/CrispProvider.tsx

interface CrispContextValue {
  // Theme
  theme: 'dark' | 'light' | 'system';

  // Navigation callbacks
  navigation: {
    openMarket: (marketId: string, name: string, slug?: string) => void;
    openTrader: (traderId: string, name: string) => void;
  };

  // Data providers (optional - blocks can work without them)
  dataProviders?: {
    markets?: MarketDataProvider;
    portfolio?: PortfolioDataProvider;
    leaderboard?: LeaderboardDataProvider;
  };

  // Feature flags
  features: {
    trading: boolean;
    alerts: boolean;
  };
}

export function CrispProvider({
  children,
  config
}: {
  children: ReactNode;
  config: CrispConfig
}) {
  // Implementation
}
```

#### Block Interface Contract

```typescript
// packages/core/src/types/block.ts

export interface BlockMetadata {
  id: string;
  name: string;
  description: string;
  author: string;
  version: string;
  category: 'official' | 'community';
  tags: string[];

  // Dependencies declaration
  dependencies: {
    dataProviders?: ('markets' | 'portfolio' | 'leaderboard' | 'trading')[];
    features?: ('trading' | 'alerts')[];
  };

  // Layout hints
  layout: {
    minWidth: number;
    minHeight: number;
    defaultWidth: number;
    defaultHeight: number;
  };
}

export interface BlockProps {
  onRemove?: () => void;
  className?: string;
}

export interface BlockComponent<P extends BlockProps = BlockProps> {
  (props: P): JSX.Element;
  metadata: BlockMetadata;
}
```

### 2.3 Theme Contract

```css
/* packages/core/src/theme/variables.css */

:root {
  /* Surface colors */
  --crisp-surface-primary: #0a0a0a;
  --crisp-surface-secondary: #141414;
  --crisp-surface-hover: #1a1a1a;

  /* Text colors */
  --crisp-text-primary: #ffffff;
  --crisp-text-secondary: #a0a0a0;
  --crisp-text-muted: #666666;

  /* Border colors */
  --crisp-border-primary: #262626;
  --crisp-border-secondary: #333333;

  /* Accent colors */
  --crisp-accent-green: #4ade80;
  --crisp-accent-red: #f87171;
  --crisp-accent-cyan: #22d3ee;
  --crisp-accent-pink: #f472b6;

  /* Background */
  --crisp-background: #000000;
  --crisp-background-content: #0a0a0a;
}

/* Light theme override */
[data-theme="light"] {
  --crisp-surface-primary: #ffffff;
  --crisp-surface-secondary: #f5f5f5;
  /* ... */
}
```

---

## 3. Data Abstraction Strategy

### 3.1 Props-Based Data (Recommended for Community)

Community blocks should receive data via props, making them pure presentation components:

```typescript
// Community block example
interface CryptoNewsBlockProps extends BlockProps {
  news: NewsItem[];
  isLoading?: boolean;
  error?: string;
  onNewsClick?: (newsId: string) => void;
}

export const CryptoNewsBlock: BlockComponent<CryptoNewsBlockProps> = ({
  news,
  isLoading,
  error,
  onNewsClick,
  onRemove,
}) => {
  // Pure presentation - no data fetching
};

CryptoNewsBlock.metadata = {
  id: 'crypto-news',
  name: 'Crypto News',
  // ...
};
```

### 3.2 Context-Based Integration

Community blocks can access Crisp's navigation and optional data providers via context:

```typescript
import { useCrisp } from '@crisp-blocks/core';

function MyBlock() {
  const { navigation, dataProviders } = useCrisp();

  const handleTraderClick = (traderId: string, name: string) => {
    // Opens trader profile in Crisp
    navigation.openTrader(traderId, name);
  };

  // Optional: Use provided data if available
  const marketData = dataProviders?.markets?.useMarkets();
}
```

### 3.3 Data Provider Interface (Optional)

```typescript
// packages/core/src/types/providers.ts

export interface MarketDataProvider {
  useMarket(id: string): {
    data: Market | null;
    isLoading: boolean;
    error: Error | null;
  };
  useMarkets(params: MarketQuery): {
    data: Market[];
    isLoading: boolean;
    error: Error | null;
  };
}

export interface PortfolioDataProvider {
  usePositions(): {
    data: Position[];
    isLoading: boolean;
    error: Error | null;
  };
  useOrders(): {
    data: Order[];
    isLoading: boolean;
    cancelOrder: (id: string) => Promise<void>;
  };
}
```

---

## 4. Security Considerations

### 4.1 Block Sandboxing

Community blocks should be reviewed before inclusion. Consider:

1. **Static Analysis**: ESLint rules to prevent dangerous patterns
2. **CSP Headers**: Restrict what blocks can do in the browser
3. **Review Process**: All community blocks require maintainer approval

### 4.2 Prohibited Patterns

```typescript
// .eslintrc - crisp-blocks rules

module.exports = {
  rules: {
    'no-eval': 'error',
    'no-new-func': 'error',
    'no-implied-eval': 'error',
    // No direct DOM manipulation
    'crisp/no-direct-dom': 'error',
    // No external script loading
    'crisp/no-external-scripts': 'error',
    // No localStorage/sessionStorage direct access
    'crisp/no-direct-storage': 'error',
  },
};
```

### 4.3 API Key Protection

- Blocks should NEVER handle API keys directly
- All authenticated requests go through Crisp's backend
- Data providers handle authentication transparently

---

## 5. Build & Distribution

### 5.1 Build Configuration

```typescript
// turbo.json
{
  "$schema": "https://turbo.build/schema.json",
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**"]
    },
    "lint": {},
    "test": {
      "dependsOn": ["build"]
    }
  }
}
```

### 5.2 Package Exports

```json
// packages/blocks/package.json
{
  "name": "@crisp-blocks/blocks",
  "version": "0.1.0",
  "exports": {
    ".": {
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs",
      "types": "./dist/index.d.ts"
    },
    "./leaderboard": {
      "import": "./dist/leaderboard/index.mjs",
      "require": "./dist/leaderboard/index.cjs",
      "types": "./dist/leaderboard/index.d.ts"
    }
  },
  "peerDependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "@crisp-blocks/core": "^0.1.0"
  }
}
```

### 5.3 Tree-Shaking Support

Each community block should be independently importable:

```typescript
// Consumer usage
import { WhaleTrackerBlock } from '@crisp-blocks/community/whale-tracker';
import { SentimentBlock } from '@crisp-blocks/community/sentiment';
```

---

## 6. Community Contribution Workflow

### 6.1 Block Submission Process

1. **Fork & Clone**: Contributor forks the repo
2. **Scaffold**: Use `npx create-crisp-block my-block`
3. **Develop**: Build block following guidelines
4. **Test**: Run test suite and storybook
5. **Submit PR**: Create PR with block in `packages/community/src/` folder
6. **Review**: Maintainers review for security and quality
7. **Merge**: Block added to community collection and published to npm

### 6.2 Block Registry

```typescript
// registry.json - tracks all community blocks
{
  "blocks": [
    {
      "id": "whale-tracker",
      "name": "Whale Tracker",
      "package": "@crisp-blocks/community",
      "author": "contributor123",
      "description": "Track large transactions",
      "tags": ["trading", "alerts"],
      "verified": true,  // Passed security review
      "featured": false
    },
    {
      "id": "sentiment-analysis",
      "name": "Sentiment Analysis",
      "package": "@crisp-blocks/community",
      "author": "anotherdev",
      "description": "Social sentiment for markets",
      "tags": ["social", "analysis"],
      "verified": true,
      "featured": true  // Highlighted in Crisp UI
    }
  ]
}
```

---

## 7. Implementation Phases

### 7.1 Phase 1: Core SDK (Week 1-2)

- [ ] Create monorepo structure with Turborepo
- [ ] Implement base `Block` component
- [ ] Define theme CSS variables contract
- [ ] Create `CrispProvider` context
- [ ] Define TypeScript types (BlockMetadata, BlockProps, etc.)
- [ ] Set up build pipeline with tsup

### 7.2 Phase 2: Tooling & Documentation (Week 3-4)

- [ ] Create `create-crisp-block` CLI scaffolding tool
- [ ] Write getting started documentation
- [ ] Write block development guide
- [ ] Set up Storybook for block development/preview
- [ ] Create example blocks (basic, data-fetching)

### 7.3 Phase 3: Integration & Launch (Week 5-6)

- [ ] Integrate community blocks into Crisp web app
- [ ] Create block picker UI in Crisp
- [ ] Set up CI/CD for publishing to npm
- [ ] Security review tooling (ESLint rules)
- [ ] Open source and announce

---

## 8. Testing Strategy

### 8.1 Unit Tests

```typescript
// packages/community/src/whale-tracker/__tests__/WhaleTrackerBlock.test.tsx

import { render, screen } from '@testing-library/react';
import { CrispProvider } from '@crisp-blocks/core';
import { WhaleTrackerBlock } from '../WhaleTrackerBlock';

const mockConfig = {
  theme: 'dark',
  navigation: {
    openTrader: jest.fn(),
    openMarket: jest.fn(),
  },
};

const mockWhales = [
  { id: '1', address: '0x123...', amount: 50000, timestamp: Date.now() },
];

describe('WhaleTrackerBlock', () => {
  it('renders whale transactions', () => {
    render(
      <CrispProvider config={mockConfig}>
        <WhaleTrackerBlock whales={mockWhales} />
      </CrispProvider>
    );
    expect(screen.getByText(/\$50,000/)).toBeInTheDocument();
  });

  it('renders empty state', () => {
    render(
      <CrispProvider config={mockConfig}>
        <WhaleTrackerBlock whales={[]} />
      </CrispProvider>
    );
    expect(screen.getByText(/No whale activity/)).toBeInTheDocument();
  });
});
```

### 8.2 Visual Regression Tests

Use Chromatic/Storybook for visual testing across themes.

### 8.3 Integration Tests

Test community blocks work correctly when integrated into the Crisp web app.

---

## 9. Documentation Requirements

- **Getting Started Guide**: How to install and use blocks
- **Block Development Guide**: How to create custom blocks
- **API Reference**: All exported types and components
- **Theming Guide**: How to customize appearance
- **Security Guidelines**: What's allowed in community blocks

---

## 10. Success Metrics

- Number of community block submissions
- Block adoption rate in Crisp app
- Community contributor retention
- Documentation completeness
- Test coverage > 80%

---

## Appendix: Type Definitions

```typescript
// Full type definitions for reference

export interface Market {
  id: string;
  name: string;
  slug: string;
  image?: string;
  price: number;
  volume: number;
  volume24h?: number;
  outcomes: string[];
  outcomePrices: number[];
  isClosed: boolean;
  clobTokenIds?: string[];
}

export interface Position {
  conditionId: string;
  title: string;
  outcome: string;
  outcomeIndex: number;
  size: number;
  avgPrice: number;
  curPrice: number;
  currentValue: number;
  cashPnl: number;
  percentPnl: number;
  eventSlug: string;
  endDate: string;
  icon?: string;
}

export interface Order {
  id: string;
  tokenId: string;
  side: 'BUY' | 'SELL';
  type: 'market' | 'limit';
  price: number;
  size: number;
  filledSize: number;
  status: string;
  outcome?: string;
}

export interface Trader {
  proxyWallet: string;
  userName?: string;
  profileImage?: string;
  pnl: number;
  vol: number;
  rank: string;
  verifiedBadge?: boolean;
}
```
