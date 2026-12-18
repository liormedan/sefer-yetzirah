import React, { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Blocks,
  BookOpen,
  Compass,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

type LetterGroup = 'imot' | 'kefulot' | 'peshutot';
type LabMode = 'wheel' | 'stones';

interface LetterMeta {
  char: string;
  name: string;
  group: LetterGroup;
  groupLabel: string;
  motza: string;
  motzaGroup: string;
}

const LETTERS_22: LetterMeta[] = [
  { char: 'א', name: 'אל״ף', group: 'imot', groupLabel: 'אם — אמ״ש', motza: 'גרון', motzaGroup: 'אחע״ה' },
  { char: 'ב', name: 'בי״ת', group: 'kefulot', groupLabel: 'כפולה — בג״ד כפר״ת', motza: 'שפתיים', motzaGroup: 'בומ״ף' },
  { char: 'ג', name: 'גימ״ל', group: 'kefulot', groupLabel: 'כפולה — בג״ד כפר״ת', motza: 'חך', motzaGroup: 'גיכ״ק' },
  { char: 'ד', name: 'דל״ת', group: 'kefulot', groupLabel: 'כפולה — בג״ד כפר״ת', motza: 'לשון', motzaGroup: 'דטלנ״ת' },
  { char: 'ה', name: 'ה״א', group: 'peshutot', groupLabel: 'פשוטה', motza: 'גרון', motzaGroup: 'אחע״ה' },
  { char: 'ו', name: 'ו״ו', group: 'peshutot', groupLabel: 'פשוטה', motza: 'שפתיים', motzaGroup: 'בומ״ף' },
  { char: 'ז', name: 'זי״ן', group: 'peshutot', groupLabel: 'פשוטה', motza: 'שיניים', motzaGroup: 'זסשר״ץ' },
  { char: 'ח', name: 'חי״ת', group: 'peshutot', groupLabel: 'פשוטה', motza: 'גרון', motzaGroup: 'אחע״ה' },
  { char: 'ט', name: 'טי״ת', group: 'peshutot', groupLabel: 'פשוטה', motza: 'לשון', motzaGroup: 'דטלנ״ת' },
  { char: 'י', name: 'יו״ד', group: 'peshutot', groupLabel: 'פשוטה', motza: 'חך', motzaGroup: 'גיכ״ק' },
  { char: 'כ', name: 'כ״ף', group: 'kefulot', groupLabel: 'כפולה — בג״ד כפר״ת', motza: 'חך', motzaGroup: 'גיכ״ק' },
  { char: 'ל', name: 'למ״ד', group: 'peshutot', groupLabel: 'פשוטה', motza: 'לשון', motzaGroup: 'דטלנ״ת' },
  { char: 'מ', name: 'מ״ם', group: 'imot', groupLabel: 'אם — אמ״ש', motza: 'שפתיים', motzaGroup: 'בומ״ף' },
  { char: 'נ', name: 'נו״ן', group: 'peshutot', groupLabel: 'פשוטה', motza: 'לשון', motzaGroup: 'דטלנ״ת' },
  { char: 'ס', name: 'סמ״ך', group: 'peshutot', groupLabel: 'פשוטה', motza: 'שיניים', motzaGroup: 'זסשר״ץ' },
  { char: 'ע', name: 'עי״ן', group: 'peshutot', groupLabel: 'פשוטה', motza: 'גרון', motzaGroup: 'אחע״ה' },
  { char: 'פ', name: 'פ״א', group: 'kefulot', groupLabel: 'כפולה — בג״ד כפר״ת', motza: 'שפתיים', motzaGroup: 'בומ״ף' },
  { char: 'צ', name: 'צד״י', group: 'peshutot', groupLabel: 'פשוטה', motza: 'שיניים', motzaGroup: 'זסשר״ץ' },
  { char: 'ק', name: 'קו״ף', group: 'peshutot', groupLabel: 'פשוטה', motza: 'חך', motzaGroup: 'גיכ״ק' },
  { char: 'ר', name: 'רי״ש', group: 'kefulot', groupLabel: 'כפולה — בג״ד כפר״ת', motza: 'שיניים', motzaGroup: 'זסשר״ץ' },
  { char: 'ש', name: 'שי״ן', group: 'imot', groupLabel: 'אם — אמ״ש', motza: 'שיניים', motzaGroup: 'זסשר״ץ' },
  { char: 'ת', name: 'ת״ו', group: 'kefulot', groupLabel: 'כפולה — בג״ד כפר״ת', motza: 'לשון', motzaGroup: 'דטלנ״ת' },
];

const LETTER_BY_CHAR: Record<string, LetterMeta> = Object.fromEntries(
  LETTERS_22.map((l) => [l.char, l])
);

const FINAL_TO_REGULAR: Record<string, string> = {
  ך: 'כ',
  ם: 'מ',
  ן: 'נ',
  ף: 'פ',
  ץ: 'צ',
};

const WORD_PRESETS = ['שלום', 'אדם', 'עונג', 'ברכה'] as const;

interface StoneSpec {
  n: number;
  factorial: number;
  formula: string;
  hebrewCount: string;
  quote: string;
  defaultLetters: string;
}

const STONES_SPECS: StoneSpec[] = [
  {
    n: 2,
    factorial: 2,
    formula: '2 × 1 = 2',
    hebrewCount: 'שני בתים',
    quote: '״שתי אבנים בונות שני בתים״',
    defaultLetters: 'אב',
  },
  {
    n: 3,
    factorial: 6,
    formula: '3 × 2 × 1 = 6',
    hebrewCount: 'ששה בתים',
    quote: '״שלש אבנים בונות ששה בתים״',
    defaultLetters: 'ענג',
  },
  {
    n: 4,
    factorial: 24,
    formula: '4 × 3 × 2 × 1 = 24',
    hebrewCount: 'עשרים וארבעה בתים',
    quote: '״ארבע אבנים בונות עשרים וארבעה בתים״',
    defaultLetters: 'שלום',
  },
  {
    n: 5,
    factorial: 120,
    formula: '5 × 4 × 3 × 2 × 1 = 120',
    hebrewCount: 'מאה ועשרים בתים',
    quote: '״חמש אבנים בונות מאה ועשרים בתים״',
    defaultLetters: 'בראשי',
  },
  {
    n: 6,
    factorial: 720,
    formula: '6 × 5 × 4 × 3 × 2 × 1 = 720',
    hebrewCount: 'שבע מאות ועשרים בתים',
    quote: '״שש אבנים בונות שבע מאות ועשרים בתים״',
    defaultLetters: 'בראשית',
  },
  {
    n: 7,
    factorial: 5040,
    formula: '7 × 6 × 5 × 4 × 3 × 2 × 1 = 5,040',
    hebrewCount: 'חמשת אלפים וארבעים בתים',
    quote: '״שבע אבנים בונות חמשת אלפים וארבעים בתים״',
    defaultLetters: 'בגדכפרת',
  },
];

const MAX_DISPLAY_PERMUTATIONS = 24;

function normalizeHebrewLetters(input: string): string[] {
  const result: string[] = [];
  for (const ch of input) {
    const normalized = FINAL_TO_REGULAR[ch] ?? ch;
    if (LETTER_BY_CHAR[normalized]) {
      result.push(normalized);
    }
  }
  return result;
}

function generateBoundedPermutations(letters: string[], limit: number): string[] {
  const results: string[] = [];
  const used = new Array<boolean>(letters.length).fill(false);
  const current: string[] = [];

  const backtrack = () => {
    if (results.length >= limit) return;
    if (current.length === letters.length) {
      results.push(current.join(''));
      return;
    }
    for (let i = 0; i < letters.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      current.push(letters[i]);
      backtrack();
      current.pop();
      used[i] = false;
      if (results.length >= limit) return;
    }
  };

  if (letters.length > 0) {
    backtrack();
  }
  return results;
}

function makePairKey(a: string, b: string): string {
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

const CX = 260;
const CY = 260;
const RADIUS = 204;

interface NodePoint {
  letter: LetterMeta;
  x: number;
  y: number;
}

interface ChordItem {
  key: string;
  a: NodePoint;
  b: NodePoint;
}

export const Gates231Lab: React.FC<{ onOpenTerm: (termId: string) => void }> = ({
  onOpenTerm,
}) => {
  const [mode, setMode] = useState<LabMode>('wheel');

  // Wheel mode state
  const [selectedLetter, setSelectedLetter] = useState<string>('א');
  const [hoveredPartner, setHoveredPartner] = useState<string | null>(null);
  const [direction, setDirection] = useState<'panim' | 'achor'>('panim');
  const [isNegahMode, setIsNegahMode] = useState<boolean>(false);
  const [wordInput, setWordInput] = useState<string>('');

  // Stones & Houses (!n) mode state
  const [stoneCount, setStoneCount] = useState<number>(3);
  const [customStonesInput, setCustomStonesInput] = useState<string>('ענג');

  const nodes: NodePoint[] = useMemo(() => {
    return LETTERS_22.map((letter, idx) => {
      const angle = (idx / LETTERS_22.length) * Math.PI * 2 - Math.PI / 2;
      return {
        letter,
        x: CX + RADIUS * Math.cos(angle),
        y: CY + RADIUS * Math.sin(angle),
      };
    });
  }, []);

  const nodeByChar = useMemo(() => {
    const map: Record<string, NodePoint> = {};
    for (const node of nodes) {
      map[node.letter.char] = node;
    }
    return map;
  }, [nodes]);

  const allChords: ChordItem[] = useMemo(() => {
    const list: ChordItem[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        list.push({
          key: `${nodes[i].letter.char}-${nodes[j].letter.char}`,
          a: nodes[i],
          b: nodes[j],
        });
      }
    }
    return list;
  }, [nodes]);

  const selectedMeta = useMemo(
    () => LETTER_BY_CHAR[selectedLetter] ?? LETTERS_22[0],
    [selectedLetter]
  );

  const gates21 = useMemo(() => {
    return LETTERS_22.filter((l) => l.char !== selectedLetter).map((partner) => ({
      partner,
      panim: `${selectedLetter}${partner.char}`,
      achor: `${partner.char}${selectedLetter}`,
    }));
  }, [selectedLetter]);

  const activeChords = useMemo(() => {
    return allChords.filter(
      (c) =>
        c.a.letter.char === selectedLetter || c.b.letter.char === selectedLetter
    );
  }, [allChords, selectedLetter]);

  // Word-on-wheel derived data
  const wordAnalysis = useMemo(() => {
    const sequence = normalizeHebrewLetters(wordInput);
    const unique: string[] = [];
    for (const ch of sequence) {
      if (!unique.includes(ch)) unique.push(ch);
    }
    const uniqueSet = new Set(unique);
    const isActive = unique.length >= 2;

    const consecutivePairKeys = new Set<string>();
    const consecutiveSegments: { key: string; a: NodePoint; b: NodePoint }[] = [];
    if (isActive) {
      for (let i = 0; i < sequence.length - 1; i++) {
        const from = sequence[i];
        const to = sequence[i + 1];
        if (from === to) continue;
        const pKey = makePairKey(from, to);
        consecutivePairKeys.add(pKey);
        const a = nodeByChar[from];
        const b = nodeByChar[to];
        if (a && b) {
          consecutiveSegments.push({ key: `seq-${i}-${from}-${to}`, a, b });
        }
      }
    }

    const allWordPairChords: ChordItem[] = [];
    if (isActive) {
      for (let i = 0; i < unique.length; i++) {
        for (let j = i + 1; j < unique.length; j++) {
          const a = nodeByChar[unique[i]];
          const b = nodeByChar[unique[j]];
          if (a && b) {
            allWordPairChords.push({
              key: makePairKey(unique[i], unique[j]),
              a,
              b,
            });
          }
        }
      }
    }

    const metas = unique
      .map((ch) => LETTER_BY_CHAR[ch])
      .filter((m): m is LetterMeta => Boolean(m));

    return {
      sequence,
      unique,
      uniqueSet,
      isActive,
      consecutivePairKeys,
      consecutiveSegments,
      allWordPairChords,
      metas,
    };
  }, [wordInput, nodeByChar]);

  // Stones & Houses derived data
  const activeStoneSpec = useMemo(
    () => STONES_SPECS.find((s) => s.n === stoneCount) ?? STONES_SPECS[1],
    [stoneCount]
  );

  const activeStoneLetters = useMemo(() => {
    const customNormalized = normalizeHebrewLetters(customStonesInput);
    if (customNormalized.length >= 2 && customNormalized.length <= 4 && stoneCount === customNormalized.length) {
      return customNormalized;
    }
    return normalizeHebrewLetters(activeStoneSpec.defaultLetters).slice(0, stoneCount);
  }, [customStonesInput, stoneCount, activeStoneSpec]);

  const permutations = useMemo(
    () => generateBoundedPermutations(activeStoneLetters, MAX_DISPLAY_PERMUTATIONS),
    [activeStoneLetters]
  );

  const handleSelectStoneCount = (n: number) => {
    setStoneCount(n);
    const spec = STONES_SPECS.find((s) => s.n === n);
    if (spec && n <= 4) {
      setCustomStonesInput(spec.defaultLetters);
    }
  };

  const handleCustomStonesChange = (value: string) => {
    setCustomStonesInput(value);
    const normalized = normalizeHebrewLetters(value);
    if (normalized.length >= 2 && normalized.length <= 4) {
      setStoneCount(normalized.length);
    }
  };

  const groupBadgeVariant = (group: LetterGroup) => {
    if (group === 'imot') return 'gold' as const;
    if (group === 'kefulot') return 'success' as const;
    return 'secondary' as const;
  };

  const onegLetters = isNegahMode ? ['נ', 'ג', 'ע'] : ['ע', 'נ', 'ג'];

  return (
    <div className="space-y-6" dir="rtl">
      {/* Top Mode Tabs */}
      <div
        className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-2 shadow-sm"
        role="tablist"
        aria-label="מצבי מעבדת ספר יצירה"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'wheel'}
          onClick={() => setMode('wheel')}
          className={cn(
            'flex flex-1 min-w-[200px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all',
            mode === 'wheel'
              ? 'border border-[var(--border-gold)] bg-[var(--bg-highlight-strong)] text-[var(--accent-gold)] shadow-sm'
              : 'border border-transparent text-[var(--muted-foreground)] hover:bg-[var(--secondary)]/60 hover:text-[var(--foreground)]'
          )}
        >
          <Compass className="h-4 w-4 shrink-0" />
          <span>גלגל רל״א (231) שערים</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'stones'}
          onClick={() => setMode('stones')}
          className={cn(
            'flex flex-1 min-w-[200px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all',
            mode === 'stones'
              ? 'border border-[var(--accent-turquoise-border)] bg-[var(--accent-turquoise-soft)] text-[var(--accent-turquoise)] shadow-sm'
              : 'border border-transparent text-[var(--muted-foreground)] hover:bg-[var(--secondary)]/60 hover:text-[var(--foreground)]'
          )}
        >
          <Blocks className="h-4 w-4 shrink-0" />
          <span>מחשבון אבנים ובתים (!n)</span>
          <span className="hidden text-xs font-medium opacity-80 sm:inline">
            (פרק ד׳ משנה ט״ז)
          </span>
        </button>
      </div>

      {mode === 'wheel' ? (
        <>
          {/* Header Banner */}
          <Card className="overflow-hidden border-[var(--border-gold)]/40 bg-[var(--card)]">
            <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="gold" className="gap-1">
                    <Compass className="h-3.5 w-3.5" />
                    מעבדה אינטראקטיבית
                  </Badge>
                  <Badge variant="secondary">פרק ב׳ · משנה ד׳</Badge>
                </div>
                <h1 className="text-xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-2xl">
                  גלגל רל״א (231) שערים
                </h1>
                <p className="max-w-2xl text-sm text-[var(--muted-foreground)]">
                  22 אותיות היסוד קבועות בגלגל ויוצרות 231 קווים ייחודיים (22×21÷2).
                  לחץ על כל אות בגלגל כדי להאיר את 21 השערים היוצאים ממנה, או הקלד
                  מילה להדלקת צירופיה ותנועת{' '}
                  <strong className="text-[var(--foreground)]">פנים ואחור</strong>.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="gold"
                  size="sm"
                  onClick={() => onOpenTerm('galgal-rla')}
                >
                  <BookOpen className="h-4 w-4" />
                  מושג: גלגל רל״א שערים
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Word Highlighter Bar: הקלד מילה והדלק אותה על הגלגל */}
          <Card className="border-[var(--accent-turquoise-border)] bg-[var(--card)]">
            <CardContent className="space-y-3 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles
                    className="h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent-turquoise)' }}
                  />
                  <h2 className="text-sm font-extrabold text-[var(--foreground)]">
                    הקלד מילה והדלק אותה על הגלגל
                  </h2>
                </div>
                {wordAnalysis.isActive && (
                  <span
                    className="rounded-full border px-2.5 py-0.5 text-xs font-bold"
                    style={{
                      color: 'var(--accent-turquoise)',
                      backgroundColor: 'var(--accent-turquoise-soft)',
                      borderColor: 'var(--accent-turquoise-border)',
                    }}
                  >
                    {wordAnalysis.unique.length} אותיות ·{' '}
                    {wordAnalysis.allWordPairChords.length} שערים מאירים
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
                  <input
                    type="text"
                    value={wordInput}
                    onChange={(e) => {
                      setWordInput(e.target.value);
                      setHoveredPartner(null);
                    }}
                    placeholder="הקלד מילה להדלקה על הגלגל (למשל: שלום, אדם, עונג, ברכה)..."
                    aria-label="הקלד מילה להדלקה על הגלגל"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--secondary)]/60 py-2.5 pr-9 pl-9 text-sm font-medium text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent-turquoise)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-turquoise)]/25"
                  />
                  {wordInput && (
                    <button
                      type="button"
                      onClick={() => setWordInput('')}
                      aria-label="נקה מילה"
                      title="נקה מילה"
                      className="absolute left-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-md text-[var(--muted-foreground)] transition-colors hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {WORD_PRESETS.map((preset) => {
                    const isCurrent = wordInput.trim() === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setWordInput(preset);
                          setHoveredPartner(null);
                        }}
                        className={cn(
                          'rounded-lg border px-3 py-1.5 text-xs font-bold transition-all',
                          isCurrent
                            ? 'border-[var(--accent-turquoise-border)] bg-[var(--accent-turquoise-soft)] text-[var(--accent-turquoise)]'
                            : 'border-[var(--border)] bg-[var(--secondary)]/50 text-[var(--foreground)] hover:border-[var(--accent-turquoise-border)] hover:text-[var(--accent-turquoise)]'
                        )}
                      >
                        {preset}
                      </button>
                    );
                  })}
                  {wordInput && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setWordInput('')}
                      className="h-8 px-2.5 text-xs"
                    >
                      <X className="h-3.5 w-3.5" />
                      נקה
                    </Button>
                  )}
                </div>
              </div>

              {/* Compact Word Letter Breakdown Strip */}
              {wordAnalysis.isActive && (
                <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3">
                  {wordAnalysis.metas.map((meta, idx) => (
                    <div
                      key={`${meta.char}-${idx}`}
                      className="flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs"
                      style={{
                        borderColor: 'var(--accent-turquoise-border)',
                        backgroundColor: 'var(--accent-turquoise-soft)',
                      }}
                    >
                      <span
                        className="grid h-7 w-7 place-items-center rounded-lg border border-[var(--border-gold)] bg-[var(--card)] text-base font-extrabold text-[var(--accent-gold)]"
                        style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                      >
                        {meta.char}
                      </span>
                      <div className="leading-tight">
                        <div className="font-bold text-[var(--foreground)]">
                          {meta.name}{' '}
                          <span className="font-normal text-[var(--muted-foreground)]">
                            · {meta.groupLabel}
                          </span>
                        </div>
                        <div
                          className="text-[11px] font-semibold"
                          style={{ color: 'var(--accent-turquoise)' }}
                        >
                          מוצא הפה: {meta.motzaGroup} ({meta.motza})
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Main Lab Grid: Wheel + Info Panel */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* SVG Wheel Column */}
            <Card className="lg:col-span-7 overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div>
                  <CardTitle className="text-base">גלגל כ״ב האותיות (231 שערים)</CardTitle>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                    {wordAnalysis.isActive
                      ? `מציג את נתיב האותיות של ״${wordInput.trim()}״ — לחץ על אות בגלגל לחזרה לבחירת אות בודדת`
                      : 'לחץ על אות במעגל להארת 21 הצירופים שלה'}
                  </p>
                </div>
                <Badge variant="gold" className="font-mono">
                  231 = 22×21÷2
                </Badge>
              </CardHeader>

              <CardContent className="p-3 sm:p-5">
                <div className="relative mx-auto w-full max-w-[520px] rounded-2xl border border-[var(--border)] bg-[#070d1c] p-2 shadow-inner">
                  <svg
                    viewBox="0 0 520 520"
                    className="h-auto w-full select-none"
                    role="img"
                    aria-label={
                      wordAnalysis.isActive
                        ? `גלגל רל״א שערים — המילה המוארת ${wordInput.trim()}`
                        : `גלגל רל״א שערים — האות הנבחרת ${selectedMeta.name}`
                    }
                  >
                    <defs>
                      <radialGradient id="gatesWheelBg" cx="50%" cy="50%" r="55%">
                        <stop offset="0%" stopColor="#12213d" />
                        <stop offset="70%" stopColor="#0a1326" />
                        <stop offset="100%" stopColor="#060b16" />
                      </radialGradient>
                      <filter id="gatesGlow" x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="3.5" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Cosmic Background */}
                    <rect width="520" height="520" rx="20" fill="url(#gatesWheelBg)" />

                    {/* Subtle Concentric Guide Rings */}
                    <circle
                      cx={CX}
                      cy={CY}
                      r={RADIUS + 26}
                      fill="none"
                      stroke="#94a3b8"
                      strokeOpacity="0.1"
                      strokeWidth="1"
                    />
                    <circle
                      cx={CX}
                      cy={CY}
                      r={RADIUS}
                      fill="none"
                      stroke="#f4c553"
                      strokeOpacity="0.22"
                      strokeWidth="1.25"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx={CX}
                      cy={CY}
                      r={58}
                      fill="#0b152a"
                      fillOpacity="0.88"
                      stroke="#f4c553"
                      strokeOpacity="0.35"
                      strokeWidth="1.2"
                    />

                    {/* All 231 Subtle Background Chords */}
                    <g aria-hidden="true">
                      {allChords.map((chord) => (
                        <line
                          key={chord.key}
                          x1={chord.a.x}
                          y1={chord.a.y}
                          x2={chord.b.x}
                          y2={chord.b.y}
                          stroke="#94a3b8"
                          strokeWidth="0.9"
                          strokeOpacity={wordAnalysis.isActive ? '0.07' : '0.12'}
                        />
                      ))}
                    </g>

                    {/* Highlighted Chords: Word Mode vs Single-Letter Mode */}
                    {wordAnalysis.isActive ? (
                      <g>
                        {/* All pairs within the word in bright turquoise */}
                        {wordAnalysis.allWordPairChords.map((chord) => {
                          const isConsecutive = wordAnalysis.consecutivePairKeys.has(chord.key);
                          return (
                            <line
                              key={`word-pair-${chord.key}`}
                              x1={chord.a.x}
                              y1={chord.a.y}
                              x2={chord.b.x}
                              y2={chord.b.y}
                              stroke={isConsecutive ? '#f4c553' : '#2dd4bf'}
                              strokeWidth={isConsecutive ? '2.8' : '1.7'}
                              strokeOpacity={isConsecutive ? '0.96' : '0.72'}
                              filter={isConsecutive ? 'url(#gatesGlow)' : undefined}
                              style={{ transition: 'all 180ms ease' }}
                            />
                          );
                        })}
                        {/* Consecutive path overlay */}
                        {wordAnalysis.consecutiveSegments.map((seg) => (
                          <line
                            key={seg.key}
                            x1={seg.a.x}
                            y1={seg.a.y}
                            x2={seg.b.x}
                            y2={seg.b.y}
                            stroke="#f4c553"
                            strokeWidth="3.2"
                            strokeOpacity="0.95"
                            filter="url(#gatesGlow)"
                            style={{ transition: 'all 180ms ease' }}
                          />
                        ))}
                      </g>
                    ) : (
                      <g>
                        {activeChords.map((chord) => {
                          const partnerChar =
                            chord.a.letter.char === selectedLetter
                              ? chord.b.letter.char
                              : chord.a.letter.char;
                          const isFocused = hoveredPartner === partnerChar;
                          return (
                            <line
                              key={`active-${chord.key}`}
                              x1={chord.a.x}
                              y1={chord.a.y}
                              x2={chord.b.x}
                              y2={chord.b.y}
                              stroke={isFocused ? '#f4c553' : '#2dd4bf'}
                              strokeWidth={isFocused ? '3.2' : '1.6'}
                              strokeOpacity={
                                hoveredPartner
                                  ? isFocused
                                    ? '1'
                                    : '0.28'
                                  : '0.78'
                              }
                              filter={isFocused ? 'url(#gatesGlow)' : undefined}
                              style={{ transition: 'all 180ms ease' }}
                            />
                          );
                        })}
                      </g>
                    )}

                    {/* Center Medallion */}
                    <g pointerEvents="none">
                      <circle
                        cx={CX}
                        cy={CY}
                        r={52}
                        fill="#0d182e"
                        fillOpacity="0.94"
                        stroke={wordAnalysis.isActive ? '#f4c553' : '#2dd4bf'}
                        strokeOpacity="0.5"
                        strokeWidth="1.2"
                      />
                      <text
                        x={CX}
                        y={CY - 8}
                        textAnchor="middle"
                        fill="#f4c553"
                        fontSize={
                          wordAnalysis.isActive
                            ? wordInput.trim().length > 5
                              ? '18'
                              : '24'
                            : '32'
                        }
                        fontWeight="800"
                        style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                      >
                        {wordAnalysis.isActive
                          ? wordInput.trim().slice(0, 8)
                          : hoveredPartner
                            ? direction === 'panim'
                              ? `${selectedLetter}${hoveredPartner}`
                              : `${hoveredPartner}${selectedLetter}`
                            : selectedLetter}
                      </text>
                      <text
                        x={CX}
                        y={CY + 16}
                        textAnchor="middle"
                        fill="#99f6e4"
                        fontSize="11.5"
                        fontWeight="700"
                      >
                        {wordAnalysis.isActive
                          ? `${wordAnalysis.unique.length} אותיות · ${wordAnalysis.allWordPairChords.length} שערים`
                          : hoveredPartner
                            ? direction === 'panim'
                              ? 'שער פנים'
                              : 'שער אחור'
                            : '21 שערים'}
                      </text>
                      <text
                        x={CX}
                        y={CY + 32}
                        textAnchor="middle"
                        fill="#94a3b8"
                        fontSize="10"
                      >
                        רל״א · 231
                      </text>
                    </g>

                    {/* 22 Interactive Letter Nodes */}
                    {nodes.map((node) => {
                      const isInWord =
                        wordAnalysis.isActive &&
                        wordAnalysis.uniqueSet.has(node.letter.char);
                      const isFirstInWord =
                        wordAnalysis.isActive &&
                        wordAnalysis.sequence[0] === node.letter.char;
                      const isSelected =
                        !wordAnalysis.isActive &&
                        node.letter.char === selectedLetter;
                      const isPartnerHovered =
                        !wordAnalysis.isActive &&
                        node.letter.char === hoveredPartner;

                      const isLit = isSelected || isInWord;

                      const nodeFill = isSelected || isFirstInWord
                        ? '#f4c553'
                        : isInWord
                          ? '#2dd4bf'
                          : isPartnerHovered
                            ? '#2dd4bf'
                            : node.letter.group === 'imot'
                              ? '#2b2210'
                              : node.letter.group === 'kefulot'
                                ? '#102826'
                                : '#131f38';
                      const nodeStroke = isSelected || isFirstInWord
                        ? '#fff3c4'
                        : isInWord || isPartnerHovered
                          ? '#99f6e4'
                          : node.letter.group === 'imot'
                            ? '#f4c553'
                            : node.letter.group === 'kefulot'
                              ? '#2dd4bf'
                              : '#475569';
                      const textFill =
                        isLit || isPartnerHovered ? '#0b1020' : '#f8fafc';

                      return (
                        <g
                          key={node.letter.char}
                          onClick={() => {
                            if (wordAnalysis.isActive) {
                              setWordInput('');
                            }
                            setSelectedLetter(node.letter.char);
                            setHoveredPartner(null);
                          }}
                          onMouseEnter={() => {
                            if (!wordAnalysis.isActive && !isSelected) {
                              setHoveredPartner(node.letter.char);
                            }
                          }}
                          onMouseLeave={() => setHoveredPartner(null)}
                          className="cursor-pointer"
                          role="button"
                          tabIndex={0}
                          aria-label={`בחר אות ${node.letter.name}`}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              if (wordAnalysis.isActive) {
                                setWordInput('');
                              }
                              setSelectedLetter(node.letter.char);
                              setHoveredPartner(null);
                            }
                          }}
                        >
                          {isLit && (
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r={24}
                              fill={isSelected || isFirstInWord ? '#f4c553' : '#2dd4bf'}
                              fillOpacity="0.24"
                              filter="url(#gatesGlow)"
                            />
                          )}
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={isLit ? 19 : isPartnerHovered ? 18 : 16.5}
                            fill={nodeFill}
                            stroke={nodeStroke}
                            strokeWidth={isLit || isPartnerHovered ? 2.4 : 1.3}
                            style={{ transition: 'all 180ms ease' }}
                          />
                          <text
                            x={node.x}
                            y={node.y + 6}
                            textAnchor="middle"
                            fill={textFill}
                            fontSize={isLit ? '19' : '16.5'}
                            fontWeight="800"
                            style={{
                              fontFamily: "'Frank Ruhl Libre', serif",
                              pointerEvents: 'none',
                            }}
                          >
                            {node.letter.char}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Wheel Legend */}
                <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-[var(--muted-foreground)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#f4c553]" />
                    {wordAnalysis.isActive
                      ? 'נתיב סדר האותיות במילה'
                      : 'אות נבחרת / 3 אמות'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: 'var(--accent-turquoise)' }}
                    />
                    {wordAnalysis.isActive
                      ? 'אותיות ושערי המילה'
                      : '21 שערי האות / 7 כפולות'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full border border-slate-500 bg-[#131f38]" />
                    12 פשוטות
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Info & 21 Gates Column */}
            <div className="space-y-5 lg:col-span-5">
              {/* Selected Letter Card */}
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-[var(--border-gold)] bg-[var(--bg-highlight)] text-3xl font-extrabold text-[var(--accent-gold)] shadow-sm"
                        style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                      >
                        {selectedMeta.char}
                      </div>
                      <div>
                        <CardTitle className="text-xl">{selectedMeta.name}</CardTitle>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <Badge variant={groupBadgeVariant(selectedMeta.group)}>
                            {selectedMeta.groupLabel}
                          </Badge>
                          <Badge variant="secondary">
                            מוצא הפה: {selectedMeta.motzaGroup} ({selectedMeta.motza})
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Panim vs Achor Toggle */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--secondary)]/60 p-2.5">
                    <div className="text-xs font-semibold text-[var(--foreground)]">
                      21 שערי האות {selectedMeta.char}׳ ({direction === 'panim' ? 'פנים' : 'אחור'})
                    </div>
                    <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--card)] p-0.5">
                      <button
                        type="button"
                        onClick={() => setDirection('panim')}
                        className={cn(
                          'rounded-md px-2.5 py-1 text-xs font-bold transition-colors',
                          direction === 'panim'
                            ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                            : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                        )}
                      >
                        פנים ({selectedLetter}ב)
                      </button>
                      <button
                        type="button"
                        onClick={() => setDirection('achor')}
                        className={cn(
                          'rounded-md px-2.5 py-1 text-xs font-bold transition-colors',
                          direction === 'achor'
                            ? 'border border-[var(--accent-turquoise-border)] bg-[var(--accent-turquoise-soft)] text-[var(--accent-turquoise)]'
                            : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                        )}
                      >
                        אחור (ב{selectedLetter})
                      </button>
                    </div>
                  </div>

                  {/* 21 Interactive Gate Pills */}
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
                    {gates21.map(({ partner, panim, achor }) => {
                      const isHovered = hoveredPartner === partner.char;
                      const primaryText = direction === 'panim' ? panim : achor;
                      const reverseText = direction === 'panim' ? achor : panim;
                      return (
                        <button
                          key={partner.char}
                          type="button"
                          onMouseEnter={() => {
                            if (!wordAnalysis.isActive) {
                              setHoveredPartner(partner.char);
                            }
                          }}
                          onMouseLeave={() => setHoveredPartner(null)}
                          onClick={() => {
                            if (wordAnalysis.isActive) {
                              setWordInput('');
                            }
                            setSelectedLetter(partner.char);
                            setHoveredPartner(null);
                          }}
                          title={`לחץ למעבר לאות ${partner.name} (${panim} ↔ ${achor})`}
                          className={cn(
                            'group flex flex-col items-center justify-center rounded-xl border px-2 py-2 transition-all duration-150',
                            isHovered
                              ? 'border-[var(--accent-gold)] bg-[var(--bg-highlight-strong)] shadow-sm -translate-y-0.5'
                              : 'border-[var(--border)] bg-[var(--secondary)]/50 hover:border-[var(--border-gold)]'
                          )}
                        >
                          <span
                            className="text-lg font-extrabold leading-none text-[var(--foreground)]"
                            style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                          >
                            {primaryText}
                          </span>
                          <span className="mt-1 text-[10px] text-[var(--muted-foreground)]">
                            ↔ {reverseText}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-xs text-[var(--muted-foreground)]">
                    טיפ: ריחוף על שער מדגיש את המיתר שלו בגלגל; לחיצה עוברת לאות
                    השותפה.
                  </p>
                </CardContent>
              </Card>

              {/* Mini Interactive "עונג מול נגע" Card */}
              <Card className="border-[var(--border-gold)]/45 bg-gradient-to-br from-[var(--card)] to-[var(--secondary)]/70">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[var(--accent-gold)]" />
                      <CardTitle className="text-base">
                        סוד התמורה: עונג מול נגע
                      </CardTitle>
                    </div>
                    <Badge variant={isNegahMode ? 'secondary' : 'gold'}>
                      {isNegahMode ? 'סדר הפוך (אחור)' : 'סדר מתוקן (פנים)'}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* 3 Interactive Letter Tiles */}
                  <div className="flex items-center justify-center gap-3 py-1">
                    {onegLetters.map((ch, idx) => (
                      <div
                        key={`${ch}-${idx}`}
                        className={cn(
                          'grid h-14 w-14 place-items-center rounded-2xl border-2 text-2xl font-extrabold transition-all duration-300',
                          isNegahMode
                            ? 'border-rose-400/50 bg-rose-500/10 text-rose-400'
                            : 'border-[var(--border-gold)] bg-[var(--bg-highlight)] text-[var(--accent-gold)]'
                        )}
                        style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                      >
                        {ch}
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-[var(--border)] bg-[var(--card)]/70 p-3 text-center">
                    <p className="text-sm font-bold text-[var(--foreground)]">
                      {isNegahMode
                        ? 'נ־ג־ע ← ״נגע״ — אותן שלוש אותיות כשהעין יורדת לסוף'
                        : 'ע־נ־ג ← ״עונג״ — כשהעין (הראייה והדעת) עומדת בראש'}
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                      ״אין בטובה למעלה מעונג, ואין ברעה למטה מנגע״ (פרק ב׳ משנה ד׳)
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Button
                      type="button"
                      variant={isNegahMode ? 'gold' : 'secondary'}
                      size="sm"
                      onClick={() => setIsNegahMode((prev) => !prev)}
                    >
                      {isNegahMode ? (
                        <>
                          <RotateCcw className="h-3.5 w-3.5" />
                          הפוך חזרה לעונג
                        </>
                      ) : (
                        <>
                          <ArrowLeftRight className="h-3.5 w-3.5" />
                          הפוך את סדר האותיות (נגע)
                        </>
                      )}
                    </Button>

                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => onOpenTerm('oneg-venega')}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      הרחבה במילון
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </>
      ) : (
        /* ==================== TAB 2: STONES & HOUSES (!n) ==================== */
        <div className="space-y-6">
          {/* Header Banner */}
          <Card className="overflow-hidden border-[var(--accent-turquoise-border)] bg-[var(--card)]">
            <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="gold" className="gap-1">
                    <Blocks className="h-3.5 w-3.5" />
                    קומבינטוריקה של ספר יצירה
                  </Badge>
                  <Badge variant="secondary">פרק ד׳ · משנה ט״ז</Badge>
                </div>
                <h1 className="text-xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-2xl">
                  מחשבון אבנים ובתים (!n)
                </h1>
                <p className="max-w-2xl text-sm text-[var(--muted-foreground)]">
                  ״אבנים״ הן האותיות ו״בתים״ הם המילים והצירופים הנבנים מהן. בכל
                  הוספת אבן אחת, מספר הבתים מוכפל במספר האבנים — חישוב עצרת (!n)
                  המתואר במדויק בפרק ד׳ משנה ט״ז.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="gold"
                  size="sm"
                  onClick={() => onOpenTerm('avanim-batim')}
                >
                  <BookOpen className="h-4 w-4" />
                  מושג: אבנים ובתים
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Controls Grid: Pick n (2..7) + Custom 2-4 Hebrew Letters */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-7">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">
                  בחר מספר אבנים (אותיות): 2 עד 7
                </CardTitle>
                <p className="text-xs text-[var(--muted-foreground)]">
                  לחץ על מספר האבנים לצפייה בחישוב העצרת (!n) ובציטוט המדויק מהמשנה
                </p>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Big Clean Pill Buttons 2..7 */}
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {STONES_SPECS.map((spec) => {
                    const isSelected = stoneCount === spec.n;
                    return (
                      <button
                        key={spec.n}
                        type="button"
                        onClick={() => handleSelectStoneCount(spec.n)}
                        className={cn(
                          'flex flex-col items-center justify-center rounded-2xl border px-3 py-3 transition-all',
                          isSelected
                            ? 'border-[var(--accent-turquoise-border)] bg-[var(--accent-turquoise-soft)] shadow-sm -translate-y-0.5'
                            : 'border-[var(--border)] bg-[var(--secondary)]/50 hover:border-[var(--border-gold)]'
                        )}
                      >
                        <span
                          className="text-2xl font-extrabold leading-none"
                          style={{
                            color: isSelected
                              ? 'var(--accent-turquoise)'
                              : 'var(--foreground)',
                          }}
                        >
                          {spec.n}
                        </span>
                        <span className="mt-1 text-[11px] font-semibold text-[var(--muted-foreground)]">
                          {spec.factorial.toLocaleString('en-US')} בתים
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Custom 2-4 Hebrew Letters Input */}
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--secondary)]/45 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="custom-stones-input"
                      className="text-xs font-bold text-[var(--foreground)]"
                    >
                      או הקלד 2–4 אותיות עבריות משלך (ברירת מחדל: ענג):
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setCustomStonesInput('ענג');
                        setStoneCount(3);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--muted-foreground)] transition-colors hover:text-[var(--accent-gold)]"
                    >
                      <RotateCcw className="h-3 w-3" />
                      אפס ל״ענג״
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      id="custom-stones-input"
                      type="text"
                      maxLength={8}
                      value={customStonesInput}
                      onChange={(e) => handleCustomStonesChange(e.target.value)}
                      placeholder="ענג"
                      className="w-40 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3.5 py-2 text-center text-lg font-extrabold tracking-widest text-[var(--foreground)] focus:border-[var(--accent-turquoise)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-turquoise)]/25"
                      style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                    />
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(['ענג', 'אדם', 'שלום', 'אהב'] as const).map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleCustomStonesChange(preset)}
                          className={cn(
                            'rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors',
                            customStonesInput === preset &&
                              stoneCount === normalizeHebrewLetters(preset).length
                              ? 'border-[var(--border-gold)] bg-[var(--bg-highlight)] text-[var(--accent-gold)]'
                              : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                          )}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-xs text-[var(--muted-foreground)]">
                      האבנים הפעילות כרגע:
                    </span>
                    <div className="flex items-center gap-1.5">
                      {activeStoneLetters.map((ch, idx) => (
                        <span
                          key={`${ch}-${idx}`}
                          className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--border-gold)] bg-[var(--bg-highlight)] text-base font-extrabold text-[var(--accent-gold)]"
                          style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                        >
                          {ch}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Factorial Calculation & Mishnah Quote Card */}
            <Card className="lg:col-span-5 border-[var(--border-gold)]/45 bg-gradient-to-br from-[var(--card)] to-[var(--secondary)]/60">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">חישוב עצרת (!n)</CardTitle>
                  <Badge variant="gold" className="font-mono text-xs">
                    {activeStoneSpec.n}! = {activeStoneSpec.factorial.toLocaleString('en-US')}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div
                  className="rounded-2xl border p-4 text-center"
                  style={{
                    borderColor: 'var(--accent-turquoise-border)',
                    backgroundColor: 'var(--accent-turquoise-soft)',
                  }}
                >
                  <div
                    className="font-mono text-2xl font-extrabold tracking-tight sm:text-3xl"
                    dir="ltr"
                    style={{ color: 'var(--accent-turquoise)' }}
                  >
                    {activeStoneSpec.n}! = {activeStoneSpec.factorial.toLocaleString('en-US')}
                  </div>
                  <div
                    className="mt-1 font-mono text-xs text-[var(--muted-foreground)]"
                    dir="ltr"
                  >
                    {activeStoneSpec.formula}
                  </div>
                  <div className="mt-2 text-sm font-bold text-[var(--foreground)]">
                    {activeStoneSpec.n} אבנים בונות {activeStoneSpec.hebrewCount}
                  </div>
                </div>

                {/* Exact Mishnah Quote for selected n */}
                <div className="rounded-xl border border-[var(--border-gold)]/40 bg-[var(--card)]/85 p-3.5 text-center">
                  <div className="text-[11px] font-bold text-[var(--accent-gold)]">
                    לשון ספר יצירה (פרק ד׳ משנה ט״ז)
                  </div>
                  <p
                    className="mt-1.5 text-lg font-bold text-[var(--foreground)]"
                    style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                  >
                    {activeStoneSpec.quote}
                  </p>
                </div>

                {/* Full Verse Context */}
                <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                  ״שתי אבנים בונות שני בתים, שלש בונות ששה, ארבע בונות עשרים
                  וארבע, חמש בונות מאה ועשרים, שש בונות שבע מאות ועשרים, שבע בונות
                  חמשת אלפים וארבעים בתים. מכאן ואילך צא וחשוב מה שאין הפה יכול
                  לדבר ואין האוזן יכולה לשמוע.״
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Live Permutations Display */}
          <Card>
            <CardHeader className="flex flex-col gap-2 pb-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-base">
                  הבתים (התמורות) הנבנים מן האבנים{' '}
                  <span
                    className="text-[var(--accent-gold)]"
                    style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                  >
                    {activeStoneLetters.join('־')}
                  </span>
                </CardTitle>
                <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                  {activeStoneSpec.factorial > MAX_DISPLAY_PERMUTATIONS
                    ? `מוצגים ${MAX_DISPLAY_PERMUTATIONS} הבתים הראשונים מתוך ${activeStoneSpec.factorial.toLocaleString('en-US')} אפשרויות (${activeStoneSpec.n}!)`
                    : `מוצגים כל ${activeStoneSpec.factorial} הבתים האפשריים (${activeStoneSpec.n}!)`}
                </p>
              </div>
              <Badge variant="secondary" className="w-fit font-mono">
                {permutations.length} / {activeStoneSpec.factorial.toLocaleString('en-US')}
              </Badge>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {permutations.map((perm, idx) => {
                  const isOneg = perm === 'ענג';
                  const isNega = perm === 'נגע';
                  return (
                    <div
                      key={`${perm}-${idx}`}
                      className={cn(
                        'relative flex flex-col items-center justify-center rounded-xl border px-3 py-3 text-center transition-all',
                        isOneg
                          ? 'border-[var(--border-gold)] bg-[var(--bg-highlight-strong)] shadow-sm'
                          : isNega
                            ? 'border-rose-400/50 bg-rose-500/10 shadow-sm'
                            : 'border-[var(--border)] bg-[var(--secondary)]/45 hover:border-[var(--accent-turquoise-border)]'
                      )}
                    >
                      <span className="absolute top-1.5 left-2 font-mono text-[10px] text-[var(--muted-foreground)]">
                        #{idx + 1}
                      </span>
                      <span
                        className={cn(
                          'text-xl font-extrabold tracking-wide',
                          isOneg
                            ? 'text-[var(--accent-gold)]'
                            : isNega
                              ? 'text-rose-400'
                              : 'text-[var(--foreground)]'
                        )}
                        style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                      >
                        {perm}
                      </span>
                      {isOneg && (
                        <span className="mt-1 rounded-full border border-[var(--border-gold)] bg-[var(--card)]/80 px-2 py-0.5 text-[10px] font-bold text-[var(--accent-gold)]">
                          עונג · טובה
                        </span>
                      )}
                      {isNega && (
                        <span className="mt-1 rounded-full border border-rose-400/40 bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold text-rose-400">
                          נגע · רעה
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {activeStoneSpec.factorial > MAX_DISPLAY_PERMUTATIONS && (
                <div
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-xs"
                  style={{
                    borderColor: 'var(--accent-turquoise-border)',
                    backgroundColor: 'var(--accent-turquoise-soft)',
                    color: 'var(--accent-turquoise)',
                  }}
                >
                  <span className="font-bold">
                    ועוד{' '}
                    {(
                      activeStoneSpec.factorial - MAX_DISPLAY_PERMUTATIONS
                    ).toLocaleString('en-US')}{' '}
                    בתים נוספים ({activeStoneSpec.n}! ={' '}
                    {activeStoneSpec.factorial.toLocaleString('en-US')})
                  </span>
                  <span className="opacity-85">
                    ״צא וחשוב מה שאין הפה יכול לדבר״
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
