import React from 'react';
import {
  Sparkles,
  Play,
  ArrowLeft,
  Layers,
  Eye,
  Lightbulb,
  BookOpenText,
  CheckCircle2,
  Award,
  Compass,
  Grid3X3,
  Calendar,
} from 'lucide-react';
import { STUDY_SECTIONS, CHAPTERS_META } from '../data/catalog';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

export interface LastVisitedRecord {
  chapterId: string;
  mishnaId: string;
  chapterLabel: string;
  chapterTitle: string;
  mishnaTitle: string;
}

interface DailyLetterInfo {
  dayName: string;
  letter: string;
  letterName: string;
  planet: string;
  gate: string;
  temura: string;
  tip: string;
}

const DAILY_KEFULOT_GRA: DailyLetterInfo[] = [
  {
    dayName: 'יום ראשון',
    letter: 'ב',
    letterName: 'בי״ת',
    planet: 'שבתאי',
    gate: 'עין ימין',
    temura: 'חכמה ↔ איוולת',
    tip: 'התבונן היום בעין טובה ובשיקול דעת — להפוך כל שאלה לפתח של חכמה.',
  },
  {
    dayName: 'יום שני',
    letter: 'ג',
    letterName: 'גימ״ל',
    planet: 'צדק',
    gate: 'אוזן ימין',
    temura: 'עושר ↔ עוני',
    tip: 'הקשב באמת לזולת ולשפע שכבר נמצא בחייך — איזהו עשיר השמח בחלקו.',
  },
  {
    dayName: 'יום שלישי',
    letter: 'ד',
    letterName: 'דל״ת',
    planet: 'מאדים',
    gate: 'אוזן שמאל',
    temura: 'זרע ↔ שממה',
    tip: 'נטע היום זרע אחד של יצירה או מילה טובה — גם פעולה קטנה מצמיחה פירות.',
  },
  {
    dayName: 'יום רביעי',
    letter: 'כ',
    letterName: 'כ״ף',
    planet: 'חמה',
    gate: 'עין שמאל',
    temura: 'חיים ↔ מוות',
    tip: 'בחר היום להוסיף חיות ואור במקום של הרגל ושגרה.',
  },
  {
    dayName: 'יום חמישי',
    letter: 'פ',
    letterName: 'פ״א',
    planet: 'נוגה',
    gate: 'נחיר ימין',
    temura: 'ממשלה ↔ עבדות',
    tip: 'נשום עמוק לפני תגובה — השליטה הפנימית היא הממשלה האמיתית.',
  },
  {
    dayName: 'יום שישי',
    letter: 'ר',
    letterName: 'רי״ש',
    planet: 'כוכב',
    gate: 'נחיר שמאל',
    temura: 'שלום ↔ מלחמה',
    tip: 'הכן היום שלום וחיבור בין הניגודים — שלום הוא הכלי שמחזיק את הברכה.',
  },
  {
    dayName: 'יום השבת',
    letter: 'ת',
    letterName: 'ת״ו',
    planet: 'לבנה',
    gate: 'הפה',
    temura: 'חן ↔ כיעור',
    tip: 'יום המנוחה והשלמות — דבר היום דיבור של חן, הכרת תודה ושלווה.',
  },
];

const TOTAL_BOOK_UNITS = 25;

interface HomePageProps {
  completedIds: string[];
  lastVisited: LastVisitedRecord | null;
  onStartChapter: (chapterId: string) => void;
  onContinueLast: () => void;
  onOpenReview: (chapterId: string) => void;
  onOpenLab: (lab: 'gates-231' | 'olam-shana-nefesh') => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  completedIds,
  lastVisited,
  onStartChapter,
  onContinueLast,
  onOpenReview,
  onOpenLab,
}) => {
  const totalCompleted = completedIds.length;
  const bookProgressPercent = Math.min(
    100,
    Math.round((totalCompleted / TOTAL_BOOK_UNITS) * 100)
  );
  const todayIndex = new Date().getDay();
  const daily = DAILY_KEFULOT_GRA[todayIndex] ?? DAILY_KEFULOT_GRA[0];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
      {/* 1. CLEAN FOCUSED HERO + DAILY LETTER SIDE-BY-SIDE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Main Hero Card (8 cols) */}
        <Card className="lg:col-span-8 p-6 sm:p-7 relative overflow-hidden border-[var(--accent-turquoise-border)] bg-gradient-to-bl from-[var(--accent-turquoise-soft)] via-[var(--card)] to-[var(--card)] flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="gold" className="gap-1.5 px-3 py-1">
                <Sparkles size={13} />
                <span>נוסח הגר״א • פרקים א׳–ו׳</span>
              </Badge>
              {totalCompleted > 0 && (
                <Badge variant="success" className="gap-1.5 px-3 py-1">
                  <CheckCircle2 size={13} />
                  <span>
                    {totalCompleted}/{TOTAL_BOOK_UNITS} יחידות ({bookProgressPercent}%)
                  </span>
                </Badge>
              )}
            </div>

            <h1
              className="m-0 text-2xl sm:text-3xl font-extrabold text-[var(--foreground)] leading-tight"
              style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
            >
              ספר יצירה — לימוד ויזואלי ופשוט
            </h1>

            <p className="m-0 text-sm text-[var(--text-secondary)] leading-relaxed">
              לימוד בהיר ומדורג של כל ששת פרקי ספר יצירה לפי נוסח הגר״א עם פירוש משולב
              (ראב״ד, רמב״ן והגר״א), תרשימים מונפשים, גלגל רל״א שערים ומפת עולם–שנה–נפש.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {totalCompleted > 0 && (
              <Progress value={bookProgressPercent} className="h-1.5" />
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                type="button"
                variant="default"
                size="lg"
                onClick={() => onStartChapter('ch-1')}
                className="gap-2 font-bold"
              >
                <Play size={16} />
                <span>התחל מפרק א׳</span>
              </Button>

              {lastVisited && (
                <Button
                  type="button"
                  variant="gold"
                  size="lg"
                  onClick={onContinueLast}
                  className="gap-2 max-w-full"
                >
                  <ArrowLeft size={15} className="shrink-0" />
                  <span className="truncate">
                    המשך: {lastVisited.chapterLabel} — {lastVisited.chapterTitle}
                  </span>
                </Button>
              )}
            </div>
          </div>
        </Card>

        {/* Smart Daily Letter Card — אות היום לפי ספר יצירה (4 cols) */}
        <Card className="lg:col-span-4 p-5 border-[var(--border-gold)]/70 bg-gradient-to-b from-[var(--bg-highlight)] to-[var(--card)] flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--accent-gold)]">
              <Calendar size={14} />
              <span>אות היום • {daily.dayName}</span>
            </span>
            <span
              className="w-10 h-10 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] grid place-items-center text-2xl font-extrabold shadow-sm"
              style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
            >
              {daily.letter}
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="text-sm font-bold text-[var(--foreground)]">
              אות {daily.letterName} — {daily.temura}
            </div>
            <div className="flex flex-wrap gap-1.5 text-[11px] text-[var(--muted-foreground)]">
              <span className="px-2 py-0.5 rounded-md bg-[var(--secondary)]">
                כוכב: {daily.planet}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[var(--secondary)]">
                שער בנפש: {daily.gate}
              </span>
            </div>
            <p className="m-0 mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
              {daily.tip}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]/60">
            <button
              type="button"
              onClick={() => onStartChapter('ch-4')}
              className="text-xs font-bold text-[var(--accent-gold)] hover:underline bg-transparent border-0 p-0 cursor-pointer flex items-center gap-1"
            >
              <span>לפרק ד׳ (כפולות)</span>
              <ArrowLeft size={12} />
            </button>
            <button
              type="button"
              onClick={() => onOpenLab('olam-shana-nefesh')}
              className="text-xs font-bold text-[var(--accent-turquoise)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
            >
              למטריצת עש״ן
            </button>
          </div>
        </Card>
      </div>

      {/* 2. ALL 6 CHAPTERS DIRECTLY IN A CLEAN 2x3 GRID */}
      <section aria-label="ששת פרקי ספר יצירה" className="flex flex-col gap-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers size={19} className="text-[var(--accent-gold)]" />
            <h2 className="m-0 text-lg sm:text-xl font-extrabold text-[var(--foreground)]">
              ששת פרקי ספר יצירה
            </h2>
          </div>
          <Badge variant="secondary">6/6 פרקים פתוחים</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {CHAPTERS_META.map((ch) => {
            const sec = STUDY_SECTIONS.find((s) =>
              s.chapterNumbers.includes(ch.chapterNumber)
            );
            const prefix = `sy-ch${ch.chapterNumber}-`;
            const doneCount = completedIds.filter((id) =>
              id.startsWith(prefix)
            ).length;

            return (
              <Card
                key={ch.id}
                className="group p-4 hover:border-[var(--border-gold)] hover:bg-[var(--bg-highlight)]/45 transition-all flex flex-col justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => onStartChapter(ch.id)}
                  className="text-right bg-transparent border-0 p-0 cursor-pointer flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Badge variant="gold" className="text-[11px] px-2 py-0">
                        {ch.hebrewNumber}
                      </Badge>
                      {sec && (
                        <span className="text-[10px] font-bold text-[var(--muted-foreground)]">
                          {sec.label}
                        </span>
                      )}
                    </div>
                    {doneCount > 0 && (
                      <Badge variant="success" className="text-[10px] px-1.5 py-0">
                        {doneCount}✓
                      </Badge>
                    )}
                  </div>
                  <div className="text-[15px] font-bold text-[var(--foreground)] group-hover:text-[var(--accent-gold)] transition-colors leading-snug">
                    {ch.title}
                  </div>
                  <p className="m-0 text-xs text-[var(--muted-foreground)] leading-snug line-clamp-2">
                    {ch.subtitle}
                  </p>
                </button>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)]/60">
                  <button
                    type="button"
                    onClick={() => onStartChapter(ch.id)}
                    className="text-xs font-bold text-[var(--accent-gold)] hover:underline bg-transparent border-0 p-0 cursor-pointer flex items-center gap-1"
                  >
                    <span>פתח לימוד</span>
                    <ArrowLeft size={13} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenReview(ch.id)}
                    className="text-[11px] text-[var(--muted-foreground)] hover:text-[var(--foreground)] bg-transparent border-0 p-0 cursor-pointer flex items-center gap-1"
                  >
                    <Award size={12} />
                    <span>סיכום וחידון</span>
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 3. 2 INTERACTIVE LABS */}
      <section aria-label="מעבדות אינטראקטיביות" className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <Card className="p-4 border-[var(--accent-turquoise-border)] bg-gradient-to-l from-[var(--accent-turquoise-soft)] to-[var(--card)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="shrink-0 w-10 h-10 rounded-xl bg-[var(--accent-turquoise-soft)] border border-[var(--accent-turquoise-border)] grid place-items-center text-[var(--accent-turquoise)]">
              <Compass size={20} />
            </div>
            <div className="min-w-0">
              <h3 className="m-0 text-sm font-extrabold text-[var(--foreground)]">
                גלגל רל״א שערים ומחשבון אבנים ובתים
              </h3>
              <p className="m-0 mt-0.5 text-xs text-[var(--muted-foreground)] truncate">
                הדלק מילה על הגלגל וחקור 231 שערים ועצרת (!n)
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="gold"
            size="sm"
            onClick={() => onOpenLab('gates-231')}
            className="shrink-0"
          >
            פתח
          </Button>
        </Card>

        <Card className="p-4 border-[var(--border-gold)]/55 bg-gradient-to-l from-[var(--bg-highlight)] to-[var(--card)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="shrink-0 w-10 h-10 rounded-xl bg-[var(--bg-highlight)] border border-[var(--border-gold)] grid place-items-center text-[var(--accent-gold)]">
              <Grid3X3 size={20} />
            </div>
            <div className="min-w-0">
              <h3 className="m-0 text-sm font-extrabold text-[var(--foreground)]">
                מטריצת עולם–שנה–נפש (עש״ן)
              </h3>
              <p className="m-0 mt-0.5 text-xs text-[var(--muted-foreground)] truncate">
                כרטיסיות או טבלה מלאה לכל 22 האותיות ו־5 המוצאות
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="gold"
            size="sm"
            onClick={() => onOpenLab('olam-shana-nefesh')}
            className="shrink-0"
          >
            פתח
          </Button>
        </Card>
      </section>

      {/* 4. COMPACT 1-ROW METHOD STRIP */}
      <Card className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1.5">
          <Eye size={14} className="text-[var(--accent-turquoise)]" />
          <strong>1. רואים:</strong> תרשים מונפש ואיור
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Lightbulb size={14} className="text-[var(--accent-gold)]" />
          <strong>2. מבינים:</strong> הסבר פשוט, משל והקראה
        </span>
        <span className="inline-flex items-center gap-1.5">
          <BookOpenText size={14} className="text-[var(--accent-gold)]" />
          <strong>3. מעמיקים:</strong> נוסח הגר״א, בועות מושגים וחידון
        </span>
      </Card>
    </div>
  );
};
