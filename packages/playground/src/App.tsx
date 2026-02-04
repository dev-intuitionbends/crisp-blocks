import { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Monitor, Settings, ExternalLink, Plus, X } from 'lucide-react';
import { FederalStatusBlock, BillionaireWealthBlock } from '@intuition-bends/crisp-blocks';

type Theme = 'classic' | 'contrast' | 'light';

interface BlockConfig {
  id: string;
  name: string;
  description: string;
  author: string;
  version: string;
  tags: string[];
  component: React.ComponentType<{ onRemove?: () => void }>;
  defaultSize: { w: number; h: number };
}

// Register all community blocks here for preview
const communityBlocks: BlockConfig[] = [
  {
    id: 'federal-status',
    name: 'Federal Status',
    description: 'Live federal government operating status from OPM.gov',
    author: 'crisp-community',
    version: '1.0.0',
    tags: ['government', 'status', 'politics'],
    component: FederalStatusBlock,
    defaultSize: { w: 4, h: 5 },
  },
  {
    id: 'billionaire-wealth',
    name: 'Billionaire Wealth',
    description: 'Real-time billionaire net worth tracker with visual wealth meter',
    author: 'crisp-community',
    version: '1.0.0',
    tags: ['finance', 'wealth', 'billionaires'],
    component: BillionaireWealthBlock,
    defaultSize: { w: 4, h: 5 },
  },
  // Add more community blocks here as they are created
];

// Header Component (matches Crisp's header design)
function Header({
  theme,
  onThemeChange,
  onSettingsClick,
}: {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  onSettingsClick: () => void;
}) {
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        borderBottom: '1px solid var(--crisp-border-primary)',
        backgroundColor: 'var(--crisp-background)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 665 665"
            fill="none"
            style={{ color: 'var(--crisp-accent-cyan)' }}
          >
            <path
              d="M616.94 504.693C578.726 567.817 520.601 616.436 451.718 642.893C382.834 669.35 307.107 672.142 236.463 650.829C165.818 629.516 104.271 585.309 61.5125 525.171C18.7545 465.033 -2.78423 392.38 0.288569 318.654C3.36137 244.929 30.8711 174.32 78.4852 117.948C126.099 61.5765 191.112 22.6447 263.285 7.28434C335.458 -8.07605 410.69 1.00775 477.133 33.1051C543.576 65.2025 597.454 118.49 630.282 184.574L513.148 242.762C493.233 202.672 460.548 170.346 420.241 150.874C379.934 131.402 334.295 125.892 290.511 135.21C246.728 144.528 207.288 168.146 178.403 202.344C149.519 236.541 132.83 279.376 130.966 324.101C129.102 368.826 142.168 412.9 168.107 449.383C194.046 485.866 231.384 512.683 274.24 525.613C317.096 538.542 363.035 536.848 404.823 520.798C446.61 504.748 481.872 475.254 505.054 436.96L616.94 504.693Z"
              fill="currentColor"
            />
            <path
              d="M599.585 279.544C635.571 279.544 664.744 308.717 664.744 344.703C664.744 380.689 635.571 409.862 599.585 409.862C563.599 409.862 534.427 380.689 534.427 344.703C534.427 308.717 563.599 279.545 599.585 279.544Z"
              fill="currentColor"
            />
          </svg>
          <span
            style={{
              fontSize: '16px',
              fontWeight: 600,
              color: 'var(--crisp-text-primary)',
            }}
          >
            Crisp Blocks
          </span>
          <span
            style={{
              fontSize: '11px',
              padding: '2px 6px',
              borderRadius: '4px',
              backgroundColor: 'var(--crisp-accent-cyan)',
              color: 'white',
              fontWeight: 500,
            }}
          >
            Playground
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {/* Theme Switcher */}
        <div
          style={{
            display: 'flex',
            gap: '2px',
            padding: '2px',
            backgroundColor: 'var(--crisp-surface-secondary)',
            borderRadius: '6px',
          }}
        >
          {[
            { id: 'classic' as Theme, icon: <Monitor size={14} /> },
            { id: 'contrast' as Theme, icon: <Moon size={14} /> },
            { id: 'light' as Theme, icon: <Sun size={14} /> },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => onThemeChange(t.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '6px 10px',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                backgroundColor:
                  theme === t.id ? 'var(--crisp-surface-hover)' : 'transparent',
                color:
                  theme === t.id
                    ? 'var(--crisp-text-primary)'
                    : 'var(--crisp-text-muted)',
                transition: 'all 0.15s ease',
              }}
            >
              {t.icon}
            </button>
          ))}
        </div>

        <button
          onClick={onSettingsClick}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '8px',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            backgroundColor: 'transparent',
            color: 'var(--crisp-text-secondary)',
            transition: 'all 0.15s ease',
          }}
        >
          <Settings size={18} />
        </button>

        <a
          href="https://github.com/crisp-markets/crisp-blocks"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            border: '1px solid var(--crisp-border-primary)',
            borderRadius: '6px',
            backgroundColor: 'transparent',
            color: 'var(--crisp-text-secondary)',
            textDecoration: 'none',
            fontSize: '13px',
            fontWeight: 500,
            transition: 'all 0.15s ease',
          }}
        >
          <ExternalLink size={14} />
          Docs
        </a>
      </div>
    </header>
  );
}

// TabBar Component (single tab for the block preview)
function TabBar({
  activeBlock,
  onAddBlockClick,
}: {
  activeBlock: BlockConfig | null;
  onAddBlockClick: () => void;
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        padding: '6px 8px',
        borderBottom: '1px solid var(--crisp-border-primary)',
        backgroundColor: 'var(--crisp-background)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 12px',
          borderRadius: '6px',
          backgroundColor: 'var(--crisp-surface-secondary)',
          color: 'var(--crisp-text-primary)',
          fontSize: '12px',
          fontWeight: 500,
        }}
      >
        <span>{activeBlock ? activeBlock.name : 'Block Preview'}</span>
      </div>

      <button
        onClick={onAddBlockClick}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '32px',
          height: '32px',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          backgroundColor: 'transparent',
          color: 'var(--crisp-text-muted)',
          transition: 'all 0.15s ease',
        }}
      >
        <Plus size={18} />
      </button>
    </div>
  );
}

// Block Picker Panel (similar to BlockDiscovery)
function BlockPicker({
  blocks,
  onSelect,
  onClose,
}: {
  blocks: BlockConfig[];
  onSelect: (block: BlockConfig) => void;
  onClose: () => void;
}) {
  return (
    <div
      style={{
        width: '360px',
        borderLeft: '1px solid var(--crisp-border-primary)',
        backgroundColor: 'var(--crisp-surface-primary)',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          borderBottom: '1px solid var(--crisp-border-primary)',
        }}
      >
        <span
          style={{
            fontSize: '14px',
            fontWeight: 600,
            color: 'var(--crisp-text-primary)',
          }}
        >
          Community Blocks
        </span>
        <button
          onClick={onClose}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            backgroundColor: 'transparent',
            color: 'var(--crisp-text-muted)',
          }}
        >
          <X size={16} />
        </button>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '12px' }}>
        {blocks.map((block) => (
          <button
            key={block.id}
            onClick={() => onSelect(block)}
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '8px',
              border: '1px solid var(--crisp-border-primary)',
              borderRadius: '8px',
              backgroundColor: 'var(--crisp-surface-secondary)',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s ease',
            }}
          >
            <div
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--crisp-text-primary)',
                marginBottom: '4px',
              }}
            >
              {block.name}
            </div>
            <div
              style={{
                fontSize: '12px',
                color: 'var(--crisp-text-secondary)',
                marginBottom: '8px',
              }}
            >
              {block.description}
            </div>
            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
              {block.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: '10px',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    backgroundColor: 'var(--crisp-surface-hover)',
                    color: 'var(--crisp-text-muted)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </button>
        ))}

        {blocks.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: '32px 16px',
              color: 'var(--crisp-text-muted)',
            }}
          >
            <p style={{ fontSize: '14px', marginBottom: '8px' }}>
              No blocks registered
            </p>
            <p style={{ fontSize: '12px' }}>
              Add your block to App.tsx to preview it
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Resizable Block Container
function ResizableBlock({
  children,
  defaultWidth,
  defaultHeight,
  minWidth = 200,
  minHeight = 150,
}: {
  children: React.ReactNode;
  defaultWidth: number;
  defaultHeight: number;
  minWidth?: number;
  minHeight?: number;
}) {
  const [size, setSize] = useState({ width: defaultWidth, height: defaultHeight });
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const startPos = useRef({ x: 0, y: 0, width: 0, height: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
    startPos.current = {
      x: e.clientX,
      y: e.clientY,
      width: size.width,
      height: size.height,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;
      const deltaX = e.clientX - startPos.current.x;
      const deltaY = e.clientY - startPos.current.y;
      setSize({
        width: Math.max(minWidth, startPos.current.width + deltaX),
        height: Math.max(minHeight, startPos.current.height + deltaY),
      });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, minWidth, minHeight]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: `${size.width}px`,
        height: `${size.height}px`,
        minWidth: `${minWidth}px`,
        minHeight: `${minHeight}px`,
      }}
    >
      {children}
      {/* Resize Handle */}
      <div
        onMouseDown={handleMouseDown}
        style={{
          position: 'absolute',
          right: 0,
          bottom: 0,
          width: '20px',
          height: '20px',
          cursor: 'se-resize',
          zIndex: 10,
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: '4px',
            bottom: '4px',
            width: '8px',
            height: '8px',
            borderRight: '2px solid var(--crisp-text-muted)',
            borderBottom: '2px solid var(--crisp-text-muted)',
            opacity: isResizing ? 1 : 0.6,
            transition: 'opacity 0.15s ease',
          }}
        />
      </div>
      {/* Size indicator while resizing */}
      {isResizing && (
        <div
          style={{
            position: 'absolute',
            bottom: '8px',
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '4px 8px',
            backgroundColor: 'var(--crisp-surface-secondary)',
            border: '1px solid var(--crisp-border-primary)',
            borderRadius: '4px',
            fontSize: '11px',
            color: 'var(--crisp-text-secondary)',
            fontFamily: 'monospace',
            zIndex: 20,
          }}
        >
          {Math.round(size.width)} × {Math.round(size.height)}
        </div>
      )}
    </div>
  );
}

// Main Workspace (similar to GridWorkspace)
function Workspace({
  activeBlock,
  onRemoveBlock,
}: {
  activeBlock: BlockConfig | null;
  onRemoveBlock: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setContainerSize({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  if (!activeBlock) {
    return (
      <div
        ref={containerRef}
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--crisp-background)',
          padding: '48px',
        }}
      >
        <div
          style={{
            textAlign: 'center',
            maxWidth: '400px',
          }}
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              margin: '0 auto 24px',
              borderRadius: '12px',
              backgroundColor: 'var(--crisp-surface-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Plus size={32} style={{ color: 'var(--crisp-text-muted)' }} />
          </div>
          <h2
            style={{
              fontSize: '20px',
              fontWeight: 600,
              color: 'var(--crisp-text-primary)',
              marginBottom: '8px',
            }}
          >
            Select a Block to Preview
          </h2>
          <p
            style={{
              fontSize: '14px',
              color: 'var(--crisp-text-secondary)',
              lineHeight: 1.5,
            }}
          >
            Click the <strong>+</strong> button in the tab bar to add a community
            block and see how it looks across different themes.
          </p>
        </div>
      </div>
    );
  }

  const Component = activeBlock.component;
  const ROW_HEIGHT = 40;
  const defaultWidth = Math.min(
    activeBlock.defaultSize.w * (containerSize.width / 12),
    containerSize.width - 32
  );
  const defaultHeight = activeBlock.defaultSize.h * ROW_HEIGHT;

  return (
    <div
      ref={containerRef}
      style={{
        flex: 1,
        overflow: 'auto',
        padding: '16px',
        backgroundColor: 'var(--crisp-background)',
      }}
    >
      <ResizableBlock
        defaultWidth={defaultWidth > 0 ? defaultWidth : 400}
        defaultHeight={Math.max(defaultHeight, 200)}
        minWidth={200}
        minHeight={150}
      >
        <div style={{ width: '100%', height: '100%' }}>
          <Component onRemove={onRemoveBlock} />
        </div>
      </ResizableBlock>
    </div>
  );
}

// Settings Dialog
function SettingsDialog({
  isOpen,
  onClose,
  activeBlock,
}: {
  isOpen: boolean;
  onClose: () => void;
  activeBlock: BlockConfig | null;
}) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '400px',
          backgroundColor: 'var(--crisp-surface-primary)',
          borderRadius: '12px',
          border: '1px solid var(--crisp-border-primary)',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px',
            borderBottom: '1px solid var(--crisp-border-primary)',
          }}
        >
          <span
            style={{
              fontSize: '16px',
              fontWeight: 600,
              color: 'var(--crisp-text-primary)',
            }}
          >
            Block Info
          </span>
          <button
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '4px',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              backgroundColor: 'transparent',
              color: 'var(--crisp-text-muted)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '16px' }}>
          {activeBlock ? (
            <div>
              <div style={{ marginBottom: '16px' }}>
                <div
                  style={{
                    fontSize: '12px',
                    color: 'var(--crisp-text-muted)',
                    marginBottom: '4px',
                  }}
                >
                  Block ID
                </div>
                <code
                  style={{
                    fontSize: '13px',
                    color: 'var(--crisp-accent-cyan)',
                    backgroundColor: 'var(--crisp-surface-secondary)',
                    padding: '4px 8px',
                    borderRadius: '4px',
                  }}
                >
                  {activeBlock.id}
                </code>
              </div>
              <div style={{ marginBottom: '16px' }}>
                <div
                  style={{
                    fontSize: '12px',
                    color: 'var(--crisp-text-muted)',
                    marginBottom: '4px',
                  }}
                >
                  Author
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: 'var(--crisp-text-primary)',
                  }}
                >
                  {activeBlock.author}
                </div>
              </div>
              <div style={{ marginBottom: '16px' }}>
                <div
                  style={{
                    fontSize: '12px',
                    color: 'var(--crisp-text-muted)',
                    marginBottom: '4px',
                  }}
                >
                  Version
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: 'var(--crisp-text-primary)',
                  }}
                >
                  {activeBlock.version}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '12px',
                    color: 'var(--crisp-text-muted)',
                    marginBottom: '4px',
                  }}
                >
                  Default Size
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: 'var(--crisp-text-primary)',
                  }}
                >
                  {activeBlock.defaultSize.w} x {activeBlock.defaultSize.h} grid
                  units
                </div>
              </div>
            </div>
          ) : (
            <p
              style={{
                fontSize: '14px',
                color: 'var(--crisp-text-muted)',
                textAlign: 'center',
                padding: '24px',
              }}
            >
              No block selected
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>('classic');
  const [activeBlock, setActiveBlock] = useState<BlockConfig | null>(
    communityBlocks[0] || null
  );
  const [showPicker, setShowPicker] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleSelectBlock = (block: BlockConfig) => {
    setActiveBlock(block);
    setShowPicker(false);
  };

  const handleRemoveBlock = () => {
    setActiveBlock(null);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        backgroundColor: 'var(--crisp-background)',
      }}
    >
      <Header
        theme={theme}
        onThemeChange={handleThemeChange}
        onSettingsClick={() => setShowSettings(true)}
      />
      <TabBar
        activeBlock={activeBlock}
        onAddBlockClick={() => setShowPicker(!showPicker)}
      />

      <main style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        <Workspace activeBlock={activeBlock} onRemoveBlock={handleRemoveBlock} />
        {showPicker && (
          <BlockPicker
            blocks={communityBlocks}
            onSelect={handleSelectBlock}
            onClose={() => setShowPicker(false)}
          />
        )}
      </main>

      <SettingsDialog
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        activeBlock={activeBlock}
      />
    </div>
  );
}
