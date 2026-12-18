import { ChapterMeta } from './types';

export interface StudySectionGroup {
  id: string;
  label: string;
  title: string;
  description: string;
  chapterNumbers: number[];
}

export const STUDY_SECTIONS: StudySectionGroup[] = [
  {
    id: 'sec-foundations',
    label: 'שער א׳',
    title: 'ל״ב נתיבות, ספירות בלימה וכ״ב אותיות',
    description: 'עשר ספירות בלימה, שש קצוות המרחב, חמש מוצאות הפה וגלגל רל״א השערים (פרקים א׳–ב׳).',
    chapterNumbers: [1, 2],
  },
  {
    id: 'sec-triad-septad',
    label: 'שער ב׳',
    title: 'שלש אמות אמ״ש ושבע כפולות בג״ד כפר״ת',
    description: 'אוויר-מים-אש, 7 תמורות החיים, 7 ימים, 7 כוכבים, 7 שערים ותורת הצירופים (פרקים ג׳–ד׳).',
    chapterNumbers: [3, 4],
  },
  {
    id: 'sec-twelve-covenant',
    label: 'שער ג׳',
    title: 'י״ב פשוטות, עולם–שנה–נפש וברית אברהם',
    description: '12 גבולי אלכסון, 12 חודשים ומזלות, תלי-גלגל-לב וגילוי אברהם אבינו (פרקים ה׳–ו׳).',
    chapterNumbers: [5, 6],
  },
];

export const CHAPTERS_META: ChapterMeta[] = [
  {
    id: 'ch-1',
    chapterNumber: 1,
    hebrewNumber: 'פרק א׳',
    title: 'ל״ב נתיבות ועשר ספירות בלימה',
    subtitle: 'ספר-ספר-סיפור, עשר ולא תשע, נעוץ סופן בתחילתן ושש קצוות המרחב',
    available: true,
    reviewSubtitle: 'פרק א׳ — ל״ב נתיבות חכמה, עשר ספירות בלימה ושש קצוות המרחב',
  },
  {
    id: 'ch-2',
    chapterNumber: 2,
    hebrewNumber: 'פרק ב׳',
    title: 'כ״ב אותיות יסוד וגלגל רל״א שערים',
    subtitle: '3 אמות, 7 כפולות, 12 פשוטות, 5 מוצאות הפה, גלגל האותיות ועונג מול נגע',
    available: true,
    reviewSubtitle: 'פרק ב׳ — כ״ב אותיות יסוד, חמש מוצאות הפה ורל״א שערים',
  },
  {
    id: 'ch-3',
    chapterNumber: 3,
    hebrewNumber: 'פרק ג׳',
    title: 'שלש אמות אמ״ש (אוויר, מים, אש)',
    subtitle: 'כף זכות, כף חובה ולשון חוק מכריע — בהקבלה בין עולם, שנה ונפש',
    available: true,
    reviewSubtitle: 'פרק ג׳ — שלש אמות אמ״ש בעולם, בשנה ובנפש',
  },
  {
    id: 'ch-4',
    chapterNumber: 4,
    hebrewNumber: 'פרק ד׳',
    title: 'שבע כפולות בג״ד כפר״ת ותורת הצירופים',
    subtitle: '7 תמורות החיים, 7 ימים, 7 כוכבים, 7 שערים ו״שתי אבנים בונות שני בתים״',
    available: true,
    reviewSubtitle: 'פרק ד׳ — שבע כפולות בג״ד כפר״ת ותורת הצירופים',
  },
  {
    id: 'ch-5',
    chapterNumber: 5,
    hebrewNumber: 'פרק ה׳',
    title: 'שתים־עשרה פשוטות (ה״ו זחט״י לנסעצ״ק)',
    subtitle: '12 גבולי אלכסון, 12 חודשי השנה, 12 מזלות ו־12 חושים ואיברים',
    available: true,
    reviewSubtitle: 'פרק ה׳ — שתים־עשרה פשוטות, גבולי אלכסון, חודשים וחושים',
  },
  {
    id: 'ch-6',
    chapterNumber: 6,
    hebrewNumber: 'פרק ו׳',
    title: 'עולם–שנה–נפש וברית אברהם אבינו',
    subtitle: 'תלי בגלגל, גלגל בשנה ולב בנפש — סוד 1→3→7→12 וברית היחוד והלשון',
    available: true,
    reviewSubtitle: 'פרק ו׳ — עדים נאמנים, תלי-גלגל-לב וברית אברהם אבינו',
  },
];
