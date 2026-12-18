import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Globe,
  Grid3X3,
  Heart,
  LayoutGrid,
  Search,
  Sparkles,
  Table2,
  X,
} from 'lucide-react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

type LetterCategory = 'imot' | 'kefulot' | 'peshutot';
type FilterMode = 'all' | LetterCategory;
type MotzaFilter = 'all' | 'אחע״ה' | 'בומ״ף' | 'גיכ״ק' | 'דטלנ״ת' | 'זסשר״ץ';
type ViewMode = 'cards' | 'table';

interface OsnEntry {
  char: string;
  name: string;
  category: LetterCategory;
  categoryLabel: string;
  motza: string;
  motzaGroup: string;
  olamLabel: string;
  olamValue: string;
  shanaLabel: string;
  shanaValue: string;
  nefeshLabel: string;
  nefeshValue: string;
  extraLabel?: string;
  extraValue?: string;
}

const OSN_MATRIX: OsnEntry[] = [
  // ==================== 3 אמות אמ״ש ====================
  {
    char: 'א',
    name: 'אל״ף',
    category: 'imot',
    categoryLabel: 'אם — אמ״ש',
    motza: 'גרון',
    motzaGroup: 'אחע״ה',
    olamLabel: 'מרחב / יסוד',
    olamValue: 'אוויר (רוח)',
    shanaLabel: 'עונה',
    shanaValue: 'רוויה (מכריע בין חום לקור)',
    nefeshLabel: 'איבר',
    nefeshValue: 'גוויה (חזה)',
    extraLabel: 'סוד האיזון',
    extraValue: 'לשון חוק מכריע בינתיים',
  },
  {
    char: 'מ',
    name: 'מ״ם',
    category: 'imot',
    categoryLabel: 'אם — אמ״ש',
    motza: 'שפתיים',
    motzaGroup: 'בומ״ף',
    olamLabel: 'מרחב / יסוד',
    olamValue: 'ארץ (מים)',
    shanaLabel: 'עונה',
    shanaValue: 'קור',
    nefeshLabel: 'איבר',
    nefeshValue: 'בטן',
    extraLabel: 'אופי',
    extraValue: 'מ״ם דוממת (כף זכות)',
  },
  {
    char: 'ש',
    name: 'שי״ן',
    category: 'imot',
    categoryLabel: 'אם — אמ״ש',
    motza: 'שיניים',
    motzaGroup: 'זסשר״ץ',
    olamLabel: 'מרחב / יסוד',
    olamValue: 'שמים (אש)',
    shanaLabel: 'עונה',
    shanaValue: 'חום',
    nefeshLabel: 'איבר',
    nefeshValue: 'ראש',
    extraLabel: 'אופי',
    extraValue: 'שי״ן שורקת (כף חובה)',
  },

  // ==================== 7 כפולות בג״ד כפר״ת (נוסח הגר״א) ====================
  {
    char: 'ב',
    name: 'בי״ת',
    category: 'kefulot',
    categoryLabel: 'כפולה — בג״ד כפר״ת',
    motza: 'שפתיים',
    motzaGroup: 'בומ״ף',
    olamLabel: 'כוכב',
    olamValue: 'שבתאי',
    shanaLabel: 'יום בשבוע',
    shanaValue: 'יום ראשון',
    nefeshLabel: 'שער בנפש',
    nefeshValue: 'עין ימין',
    extraLabel: 'תמורה',
    extraValue: 'חכמה ↔ איוולת',
  },
  {
    char: 'ג',
    name: 'גימ״ל',
    category: 'kefulot',
    categoryLabel: 'כפולה — בג״ד כפר״ת',
    motza: 'חך',
    motzaGroup: 'גיכ״ק',
    olamLabel: 'כוכב',
    olamValue: 'צדק',
    shanaLabel: 'יום בשבוע',
    shanaValue: 'יום שני',
    nefeshLabel: 'שער בנפש',
    nefeshValue: 'אוזן ימין',
    extraLabel: 'תמורה',
    extraValue: 'עושר ↔ עוני',
  },
  {
    char: 'ד',
    name: 'דל״ת',
    category: 'kefulot',
    categoryLabel: 'כפולה — בג״ד כפר״ת',
    motza: 'לשון',
    motzaGroup: 'דטלנ״ת',
    olamLabel: 'כוכב',
    olamValue: 'מאדים',
    shanaLabel: 'יום בשבוע',
    shanaValue: 'יום שלישי',
    nefeshLabel: 'שער בנפש',
    nefeshValue: 'נחיר ימין',
    extraLabel: 'תמורה',
    extraValue: 'זרע ↔ שממה',
  },
  {
    char: 'כ',
    name: 'כ״ף',
    category: 'kefulot',
    categoryLabel: 'כפולה — בג״ד כפר״ת',
    motza: 'חך',
    motzaGroup: 'גיכ״ק',
    olamLabel: 'כוכב',
    olamValue: 'חמה (שמש)',
    shanaLabel: 'יום בשבוע',
    shanaValue: 'יום רביעי',
    nefeshLabel: 'שער בנפש',
    nefeshValue: 'עין שמאל',
    extraLabel: 'תמורה',
    extraValue: 'חיים ↔ מוות',
  },
  {
    char: 'פ',
    name: 'פ״א',
    category: 'kefulot',
    categoryLabel: 'כפולה — בג״ד כפר״ת',
    motza: 'שפתיים',
    motzaGroup: 'בומ״ף',
    olamLabel: 'כוכב',
    olamValue: 'נוגה',
    shanaLabel: 'יום בשבוע',
    shanaValue: 'יום חמישי',
    nefeshLabel: 'שער בנפש',
    nefeshValue: 'אוזן שמאל',
    extraLabel: 'תמורה',
    extraValue: 'ממשלה ↔ עבדות',
  },
  {
    char: 'ר',
    name: 'רי״ש',
    category: 'kefulot',
    categoryLabel: 'כפולה — בג״ד כפר״ת',
    motza: 'שיניים',
    motzaGroup: 'זסשר״ץ',
    olamLabel: 'כוכב',
    olamValue: 'כוכב (מרקורי)',
    shanaLabel: 'יום בשבוע',
    shanaValue: 'יום שישי',
    nefeshLabel: 'שער בנפש',
    nefeshValue: 'נחיר שמאל',
    extraLabel: 'תמורה',
    extraValue: 'שלום ↔ מלחמה',
  },
  {
    char: 'ת',
    name: 'ת״ו',
    category: 'kefulot',
    categoryLabel: 'כפולה — בג״ד כפר״ת',
    motza: 'לשון',
    motzaGroup: 'דטלנ״ת',
    olamLabel: 'כוכב',
    olamValue: 'לבנה (ירח)',
    shanaLabel: 'יום בשבוע',
    shanaValue: 'שבת',
    nefeshLabel: 'שער בנפש',
    nefeshValue: 'פה',
    extraLabel: 'תמורה',
    extraValue: 'חן ↔ כיעור',
  },

  // ==================== 12 פשוטות (נוסח הגר״א) ====================
  {
    char: 'ה',
    name: 'ה״א',
    category: 'peshutot',
    categoryLabel: 'פשוטה',
    motza: 'גרון',
    motzaGroup: 'אחע״ה',
    olamLabel: 'מזל',
    olamValue: 'טלה',
    shanaLabel: 'חודש',
    shanaValue: 'ניסן',
    nefeshLabel: 'איבר',
    nefeshValue: 'רגל ימין',
    extraLabel: 'חוש',
    extraValue: 'ראייה',
  },
  {
    char: 'ו',
    name: 'ו״ו',
    category: 'peshutot',
    categoryLabel: 'פשוטה',
    motza: 'שפתיים',
    motzaGroup: 'בומ״ף',
    olamLabel: 'מזל',
    olamValue: 'שור',
    shanaLabel: 'חודש',
    shanaValue: 'אייר',
    nefeshLabel: 'איבר',
    nefeshValue: 'כוליה ימין',
    extraLabel: 'חוש',
    extraValue: 'שמיעה',
  },
  {
    char: 'ז',
    name: 'זי״ן',
    category: 'peshutot',
    categoryLabel: 'פשוטה',
    motza: 'שיניים',
    motzaGroup: 'זסשר״ץ',
    olamLabel: 'מזל',
    olamValue: 'תאומים',
    shanaLabel: 'חודש',
    shanaValue: 'סיון',
    nefeshLabel: 'איבר',
    nefeshValue: 'רגל שמאל',
    extraLabel: 'חוש',
    extraValue: 'ריח',
  },
  {
    char: 'ח',
    name: 'חי״ת',
    category: 'peshutot',
    categoryLabel: 'פשוטה',
    motza: 'גרון',
    motzaGroup: 'אחע״ה',
    olamLabel: 'מזל',
    olamValue: 'סרטן',
    shanaLabel: 'חודש',
    shanaValue: 'תמוז',
    nefeshLabel: 'איבר',
    nefeshValue: 'יד ימין',
    extraLabel: 'חוש',
    extraValue: 'שיחה',
  },
  {
    char: 'ט',
    name: 'טי״ת',
    category: 'peshutot',
    categoryLabel: 'פשוטה',
    motza: 'לשון',
    motzaGroup: 'דטלנ״ת',
    olamLabel: 'מזל',
    olamValue: 'אריה',
    shanaLabel: 'חודש',
    shanaValue: 'אב',
    nefeshLabel: 'איבר',
    nefeshValue: 'כוליה שמאל',
    extraLabel: 'חוש',
    extraValue: 'לעיטה (אכילה)',
  },
  {
    char: 'י',
    name: 'יו״ד',
    category: 'peshutot',
    categoryLabel: 'פשוטה',
    motza: 'חך',
    motzaGroup: 'גיכ״ק',
    olamLabel: 'מזל',
    olamValue: 'בתולה',
    shanaLabel: 'חודש',
    shanaValue: 'אלול',
    nefeshLabel: 'איבר',
    nefeshValue: 'יד שמאל',
    extraLabel: 'חוש',
    extraValue: 'תשמיש',
  },
  {
    char: 'ל',
    name: 'למ״ד',
    category: 'peshutot',
    categoryLabel: 'פשוטה',
    motza: 'לשון',
    motzaGroup: 'דטלנ״ת',
    olamLabel: 'מזל',
    olamValue: 'מאזניים',
    shanaLabel: 'חודש',
    shanaValue: 'תשרי',
    nefeshLabel: 'איבר',
    nefeshValue: 'מרה',
    extraLabel: 'חוש',
    extraValue: 'מעשה',
  },
  {
    char: 'נ',
    name: 'נו״ן',
    category: 'peshutot',
    categoryLabel: 'פשוטה',
    motza: 'לשון',
    motzaGroup: 'דטלנ״ת',
    olamLabel: 'מזל',
    olamValue: 'עקרב',
    shanaLabel: 'חודש',
    shanaValue: 'חשוון',
    nefeshLabel: 'איבר',
    nefeshValue: 'דקין (מעיים)',
    extraLabel: 'חוש',
    extraValue: 'הילוך',
  },
  {
    char: 'ס',
    name: 'סמ״ך',
    category: 'peshutot',
    categoryLabel: 'פשוטה',
    motza: 'שיניים',
    motzaGroup: 'זסשר״ץ',
    olamLabel: 'מזל',
    olamValue: 'קשת',
    shanaLabel: 'חודש',
    shanaValue: 'כסלו',
    nefeshLabel: 'איבר',
    nefeshValue: 'קיבה',
    extraLabel: 'חוש',
    extraValue: 'רוגז',
  },
  {
    char: 'ע',
    name: 'עי״ן',
    category: 'peshutot',
    categoryLabel: 'פשוטה',
    motza: 'גרון',
    motzaGroup: 'אחע״ה',
    olamLabel: 'מזל',
    olamValue: 'גדי',
    shanaLabel: 'חודש',
    shanaValue: 'טבת',
    nefeshLabel: 'איבר',
    nefeshValue: 'כבד',
    extraLabel: 'חוש',
    extraValue: 'שחוק',
  },
  {
    char: 'צ',
    name: 'צד״י',
    category: 'peshutot',
    categoryLabel: 'פשוטה',
    motza: 'שיניים',
    motzaGroup: 'זסשר״ץ',
    olamLabel: 'מזל',
    olamValue: 'דלי',
    shanaLabel: 'חודש',
    shanaValue: 'שבט',
    nefeshLabel: 'איבר',
    nefeshValue: 'קורקבן',
    extraLabel: 'חוש',
    extraValue: 'הרהור',
  },
  {
    char: 'ק',
    name: 'קו״ף',
    category: 'peshutot',
    categoryLabel: 'פשוטה',
    motza: 'חך',
    motzaGroup: 'גיכ״ק',
    olamLabel: 'מזל',
    olamValue: 'דגים',
    shanaLabel: 'חודש',
    shanaValue: 'אדר',
    nefeshLabel: 'איבר',
    nefeshValue: 'טחול',
    extraLabel: 'חוש',
    extraValue: 'שינה',
  },
];

const FILTERS: { id: FilterMode; label: string }[] = [
  { id: 'all', label: 'הכל (22)' },
  { id: 'imot', label: '3 אמות אמ״ש' },
  { id: 'kefulot', label: '7 כפולות בג״ד כפר״ת' },
  { id: 'peshutot', label: '12 פשוטות' },
];

const MOTZA_FILTERS: { id: MotzaFilter; label: string }[] = [
  { id: 'all', label: 'כל המוצאות' },
  { id: 'אחע״ה', label: 'אחע״ה (גרון)' },
  { id: 'בומ״ף', label: 'בומ״ף (שפתיים)' },
  { id: 'גיכ״ק', label: 'גיכ״ק (חך)' },
  { id: 'דטלנ״ת', label: 'דטלנ״ת (לשון)' },
  { id: 'זסשר״ץ', label: 'זסשר״ץ (שיניים)' },
];

export const OlamShanaNefeshLab: React.FC<{
  onOpenTerm: (termId: string) => void;
}> = ({ onOpenTerm }) => {
  const [activeFilter, setActiveFilter] = useState<FilterMode>('all');
  const [activeMotza, setActiveMotza] = useState<MotzaFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [query, setQuery] = useState<string>('');

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OSN_MATRIX.filter((item) => {
      if (activeFilter !== 'all' && item.category !== activeFilter) {
        return false;
      }
      if (activeMotza !== 'all' && item.motzaGroup !== activeMotza) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.char,
        item.name,
        item.categoryLabel,
        item.motza,
        item.motzaGroup,
        item.olamValue,
        item.shanaValue,
        item.nefeshValue,
        item.extraValue ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeFilter, activeMotza, query]);

  const hasActiveFilters =
    activeFilter !== 'all' || activeMotza !== 'all' || query.trim() !== '';

  const resetFilters = () => {
    setActiveFilter('all');
    setActiveMotza('all');
    setQuery('');
  };

  const badgeVariantFor = (category: LetterCategory) => {
    if (category === 'imot') return 'gold' as const;
    if (category === 'kefulot') return 'success' as const;
    return 'secondary' as const;
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header Banner */}
      <Card className="overflow-hidden border-[var(--border-gold)]/40 bg-[var(--card)]">
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="gold" className="gap-1">
                <Grid3X3 className="h-3.5 w-3.5" />
                מטריצת עש״ן · נוסח הגר״א
              </Badge>
              <Badge variant="secondary">22 אותיות היסוד</Badge>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-2xl">
              מטריצת עולם–שנה–נפש (עש״ן)
            </h1>
            <p className="max-w-2xl text-sm text-[var(--muted-foreground)]">
              כל אחת מ־22 אותיות האלף־בית מתגלה במקביל בשלושת ממדי המציאות:
              <strong className="text-[var(--foreground)]"> עולם</strong> (מרחב, כוכבים ומזלות),
              <strong className="text-[var(--foreground)]"> שנה</strong> (עונות, ימים וחודשים) ו־
              <strong className="text-[var(--foreground)]">נפש</strong> (איברים, שערים, תמורות וחושים).
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            {/* View Mode Segmented Toggle */}
            <div
              role="group"
              aria-label="מצב תצוגה"
              className="inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--secondary)]/60 p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                aria-pressed={viewMode === 'cards'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-all',
                  viewMode === 'cards'
                    ? 'border-[var(--accent-turquoise-border)] bg-[var(--accent-turquoise-soft)] text-[var(--accent-turquoise)] shadow-sm'
                    : 'border-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                כרטיסיות
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-pressed={viewMode === 'table'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-all',
                  viewMode === 'table'
                    ? 'border-[var(--accent-turquoise-border)] bg-[var(--accent-turquoise-soft)] text-[var(--accent-turquoise)] shadow-sm'
                    : 'border-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                )}
              >
                <Table2 className="h-3.5 w-3.5" />
                טבלה מלאה
              </button>
            </div>

            <Button
              type="button"
              variant="gold"
              size="sm"
              onClick={() => onOpenTerm('olam-shana-nefesh')}
            >
              <BookOpen className="h-4 w-4" />
              מושג: עולם, שנה ונפש
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Filter & Search Toolbar */}
      <Card>
        <CardContent className="flex flex-col gap-3.5 p-4">
          <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-2">
              {FILTERS.map((f) => {
                const isActive = activeFilter === f.id;
                return (
                  <Button
                    key={f.id}
                    type="button"
                    size="sm"
                    variant={isActive ? 'default' : 'secondary'}
                    onClick={() => setActiveFilter(f.id)}
                    className={cn(isActive && 'shadow-sm')}
                  >
                    {f.label}
                  </Button>
                );
              })}
            </div>

            {/* Live Hebrew Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="חפש אות, חודש, מזל, חוש או איבר..."
                aria-label="חיפוש במטריצת עולם שנה נפש"
                className="h-9 w-full rounded-lg border border-[var(--border)] bg-[var(--secondary)]/60 pr-9 pl-8 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--border-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="נקה חיפוש"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* 5 מוצאות הפה Filter Strip */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--border)]/70 pt-3">
            <span className="ml-1 text-xs font-bold text-[var(--muted-foreground)]">
              מוצאות הפה:
            </span>
            {MOTZA_FILTERS.map((m) => {
              const isActive = activeMotza === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveMotza(m.id)}
                  aria-pressed={isActive}
                  className={cn(
                    'rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all',
                    isActive
                      ? 'border-[var(--accent-turquoise-border)] bg-[var(--accent-turquoise-soft)] text-[var(--accent-turquoise)] shadow-xs'
                      : 'border-[var(--border)] bg-[var(--secondary)]/45 text-[var(--muted-foreground)] hover:border-[var(--accent-turquoise-border)]/70 hover:text-[var(--foreground)]'
                  )}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between px-1 text-xs text-[var(--muted-foreground)]">
        <span>
          מציג <strong className="text-[var(--foreground)]">{filteredEntries.length}</strong> מתוך 22 אותיות
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="font-semibold text-[var(--accent-gold)] hover:underline"
          >
            אפס סינון
          </button>
        )}
      </div>

      {/* Responsive RTL Matrix Grid or Full Comparison Table */}
      {filteredEntries.length === 0 ? (
        <Card className="p-10 text-center">
          <p className="text-base font-bold text-[var(--foreground)]">
            {query.trim()
              ? `לא נמצאו אותיות התואמות לחיפוש ״${query.trim()}״`
              : 'לא נמצאו אותיות התואמות לצירוף הסינון שנבחר'}
          </p>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            נסה לשנות את סינון הקבוצה או מוצא הפה, או לחפש לפי שם אות (אל״ף), חודש (ניסן), מזל (טלה), כוכב (שבתאי), איבר (כבד) או חוש (ראייה).
          </p>
          <Button
            type="button"
            variant="gold"
            size="sm"
            className="mt-4"
            onClick={resetFilters}
          >
            הצג את כל 22 האותיות
          </Button>
        </Card>
      ) : viewMode === 'table' ? (
        <Card className="overflow-hidden border-[var(--border)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-right text-sm">
              <thead>
                <tr className="border-b border-[var(--accent-turquoise-border)] bg-[var(--accent-turquoise-soft)] text-xs font-extrabold text-[var(--accent-turquoise)]">
                  <th scope="col" className="px-4 py-3">
                    אות
                  </th>
                  <th scope="col" className="px-4 py-3">
                    קבוצה
                  </th>
                  <th scope="col" className="px-4 py-3">
                    מוצא הפה
                  </th>
                  <th scope="col" className="px-4 py-3">
                    עולם
                  </th>
                  <th scope="col" className="px-4 py-3">
                    שנה
                  </th>
                  <th scope="col" className="px-4 py-3">
                    נפש
                  </th>
                  <th scope="col" className="px-4 py-3">
                    סוד / תמורה
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {filteredEntries.map((item) => (
                  <tr
                    key={item.char}
                    className={cn(
                      'transition-colors hover:bg-[var(--accent-turquoise-soft)]/50',
                      item.category === 'imot' && 'bg-[var(--bg-highlight)]/25'
                    )}
                  >
                    <td className="whitespace-nowrap px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            'grid h-9 w-9 shrink-0 place-items-center rounded-xl border text-xl font-extrabold',
                            item.category === 'imot'
                              ? 'border-[var(--border-gold)] bg-[var(--bg-highlight)] text-[var(--accent-gold)]'
                              : item.category === 'kefulot'
                                ? 'border-[var(--accent-turquoise-border)] bg-[var(--accent-turquoise-soft)] text-[var(--accent-turquoise)]'
                                : 'border-[var(--border)] bg-[var(--secondary)] text-[var(--foreground)]'
                          )}
                          style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                        >
                          {item.char}
                        </span>
                        <span className="font-bold text-[var(--foreground)]">
                          {item.name}
                        </span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <Badge variant={badgeVariantFor(item.category)}>
                        {item.categoryLabel}
                      </Badge>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className="inline-flex items-center rounded-md border border-[var(--accent-turquoise-border)]/70 bg-[var(--accent-turquoise-soft)]/60 px-2 py-0.5 text-xs font-semibold text-[var(--accent-turquoise)]">
                        {item.motzaGroup} · {item.motza}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[var(--foreground)]">
                        {item.olamValue}
                      </div>
                      <div className="text-[11px] text-[var(--muted-foreground)]">
                        {item.olamLabel}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[var(--foreground)]">
                        {item.shanaValue}
                      </div>
                      <div className="text-[11px] text-[var(--muted-foreground)]">
                        {item.shanaLabel}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[var(--foreground)]">
                        {item.nefeshValue}
                      </div>
                      <div className="text-[11px] text-[var(--muted-foreground)]">
                        {item.nefeshLabel}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {item.extraValue ? (
                        <>
                          <div className="font-semibold text-[var(--foreground)]">
                            {item.extraValue}
                          </div>
                          {item.extraLabel && (
                            <div className="text-[11px] text-[var(--accent-gold)]">
                              {item.extraLabel}
                            </div>
                          )}
                        </>
                      ) : (
                        <span className="text-[var(--muted-foreground)]">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredEntries.map((item) => (
            <Card
              key={item.char}
              className={cn(
                'group flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-gold)]',
                item.category === 'imot' && 'border-[var(--border-gold)]/45'
              )}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'grid h-13 w-13 shrink-0 place-items-center rounded-2xl border text-3xl font-extrabold shadow-sm',
                        item.category === 'imot'
                          ? 'border-[var(--border-gold)] bg-[var(--bg-highlight)] text-[var(--accent-gold)]'
                          : item.category === 'kefulot'
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                            : 'border-[var(--border)] bg-[var(--secondary)] text-[var(--foreground)]'
                      )}
                      style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                    >
                      {item.char}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-extrabold leading-tight text-[var(--foreground)]">
                          {item.name}
                        </h2>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <Badge variant={badgeVariantFor(item.category)}>
                          {item.categoryLabel}
                        </Badge>
                        <Badge variant="secondary">
                          {item.motzaGroup} · {item.motza}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-2.5 pt-0">
                {/* עולם */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--secondary)]/45 px-3 py-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--muted-foreground)]">
                    <Globe className="h-3.5 w-3.5 text-sky-400" />
                    <span>עולם ({item.olamLabel})</span>
                  </div>
                  <span className="text-sm font-bold text-[var(--foreground)]">
                    {item.olamValue}
                  </span>
                </div>

                {/* שנה */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--secondary)]/45 px-3 py-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--muted-foreground)]">
                    <Calendar className="h-3.5 w-3.5 text-amber-400" />
                    <span>שנה ({item.shanaLabel})</span>
                  </div>
                  <span className="text-sm font-bold text-[var(--foreground)]">
                    {item.shanaValue}
                  </span>
                </div>

                {/* נפש */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--secondary)]/45 px-3 py-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--muted-foreground)]">
                    <Heart className="h-3.5 w-3.5 text-rose-400" />
                    <span>נפש ({item.nefeshLabel})</span>
                  </div>
                  <span className="text-sm font-bold text-[var(--foreground)]">
                    {item.nefeshValue}
                  </span>
                </div>

                {/* תמורה / חוש / סוד */}
                {item.extraLabel && item.extraValue && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-gold)]/30 bg-[var(--bg-highlight)]/60 px-3 py-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent-gold)]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{item.extraLabel}</span>
                    </div>
                    <span className="text-sm font-bold text-[var(--foreground)]">
                      {item.extraValue}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
