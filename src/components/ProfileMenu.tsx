import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Maximize2,
  Minimize2,
  Moon,
  Search,
  Sun,
  Type,
  User,
} from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

export type FontScale = 'normal' | 'large' | 'xlarge';

interface ProfileMenuProps {
  fontScale: FontScale;
  onChangeFontScale: (scale: FontScale) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  isFocusMode: boolean;
  onToggleFocusMode: () => void;
  onOpenSearch: () => void;
  onOpenGlossary: () => void;
}

const FONT_SCALE_OPTIONS: {
  value: FontScale;
  label: string;
  previewClass: string;
}[] = [
  { value: 'normal', label: 'רגיל', previewClass: 'text-xs' },
  { value: 'large', label: 'גדול', previewClass: 'text-sm' },
  { value: 'xlarge', label: 'ענק', previewClass: 'text-base' },
];

export function ProfileMenu({
  fontScale,
  onChangeFontScale,
  theme,
  onToggleTheme,
  isFocusMode,
  onToggleFocusMode,
  onOpenSearch,
  onOpenGlossary,
}: ProfileMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <Button
        type="button"
        variant={open ? 'gold' : 'outline'}
        size="icon"
        onClick={() => setOpen((v) => !v)}
        title="תפריט פרופיל"
        aria-label="תפריט פרופיל"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <User size={17} />
      </Button>

      {open && (
        <div
          role="menu"
          aria-label="תפריט פרופיל"
          dir="rtl"
          className="absolute left-0 top-full mt-2 w-64 rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-xl z-50 overflow-hidden"
        >
          <div className="flex items-center gap-2.5 px-3.5 py-3 border-b border-[var(--border-subtle)] bg-[var(--secondary)]/40">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-gold)] bg-[var(--card)] text-[var(--accent-gold)]">
              <User size={15} />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold leading-tight">פרופיל</div>
              <div className="text-[11px] text-[var(--muted-foreground)] mt-0.5">
                ניהול כלים ותצוגה
              </div>
            </div>
          </div>

          <div className="p-1.5 flex flex-col gap-0.5">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onOpenSearch();
              }}
              className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--secondary)] transition-colors bg-transparent border-0 cursor-pointer text-right"
            >
              <span className="flex items-center gap-2">
                <Search size={15} className="text-[var(--muted-foreground)]" />
                <span>חיפוש</span>
              </span>
              <kbd className="hidden sm:inline-block text-[10px] px-1.5 py-0.5 rounded bg-[var(--secondary)] text-[var(--muted-foreground)] border border-[var(--border)]">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onOpenGlossary();
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--secondary)] transition-colors bg-transparent border-0 cursor-pointer text-right"
            >
              <BookOpen size={15} className="text-[var(--accent-gold)]" />
              <span>מילון מושגים</span>
            </button>
          </div>

          <div className="border-t border-[var(--border-subtle)] px-3 py-2.5 flex flex-col gap-2.5">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--muted-foreground)] mb-2">
                <Type size={13} />
                <span>גודל גופן לקריאה</span>
              </div>
              <div
                role="group"
                aria-label="גודל גופן לקריאה"
                className="grid grid-cols-3 gap-1 rounded-lg border border-[var(--border)] bg-[var(--secondary)]/50 p-1"
              >
                {FONT_SCALE_OPTIONS.map((option) => {
                  const isActive = fontScale === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => onChangeFontScale(option.value)}
                      aria-pressed={isActive}
                      className={cn(
                        'flex flex-col items-center justify-center rounded-md py-1.5 px-1 transition-colors border cursor-pointer',
                        isActive
                          ? 'bg-[var(--card)] text-[var(--accent-gold)] border-[var(--border-gold)] font-bold shadow-sm'
                          : 'bg-transparent text-[var(--foreground)] border-transparent hover:bg-[var(--card)]/60'
                      )}
                    >
                      <span
                        className={cn(
                          'leading-none font-bold',
                          option.previewClass
                        )}
                      >
                        א
                      </span>
                      <span className="text-[11px] mt-1 leading-none">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5">
              <span className="text-xs font-semibold text-[var(--muted-foreground)]">
                ערכת צבעים
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onToggleTheme}
                className="h-8 gap-1.5 text-xs"
              >
                {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
                <span>{theme === 'dark' ? 'מצב יום' : 'מצב לילה'}</span>
              </Button>
            </div>

            <div className="hidden lg:flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5">
              <span className="text-xs font-semibold text-[var(--muted-foreground)]">
                מצב מיקוד
              </span>
              <Button
                type="button"
                variant={isFocusMode ? 'gold' : 'outline'}
                size="sm"
                onClick={() => {
                  onToggleFocusMode();
                  setOpen(false);
                }}
                className="h-8 gap-1.5 text-xs"
              >
                {isFocusMode ? (
                  <Minimize2 size={14} />
                ) : (
                  <Maximize2 size={14} />
                )}
                <span>{isFocusMode ? 'הצג תפריט' : 'הסתר תפריט'}</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
