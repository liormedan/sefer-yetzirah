import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, X, Layers, BookOpen, ArrowLeft, Compass } from 'lucide-react';
import { CHAPTERS_META, STUDY_SECTIONS } from '../data/catalog';
import { GLOSSARY } from '../data/glossary';
import { Badge } from './ui/badge';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectChapter: (chapterId: string) => void;
  onOpenLab: (lab: 'gates-231' | 'olam-shana-nefesh') => void;
  onSelectTerm: (termId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectChapter,
  onOpenLab,
  onSelectTerm,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const normalized = query.trim().toLowerCase();

  const matchingChapters = useMemo(() => {
    if (!normalized) return CHAPTERS_META;
    return CHAPTERS_META.filter((c) => {
      const sec = STUDY_SECTIONS.find((s) => s.chapterNumbers.includes(c.chapterNumber));
      const haystack = `${c.hebrewNumber} ${c.title} ${c.subtitle} ${sec?.title ?? ''}`.toLowerCase();
      return haystack.includes(normalized);
    });
  }, [normalized]);

  const matchingTerms = useMemo(() => {
    const allTerms = Object.values(GLOSSARY);
    if (!normalized) return allTerms.slice(0, 6);
    return allTerms
      .filter((t) => {
        const haystack = `${t.term} ${t.shortDef} ${t.simpleExplanation} ${t.category}`.toLowerCase();
        return haystack.includes(normalized);
      })
      .slice(0, 12);
  }, [normalized]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="חיפוש מהיר בספר יצירה"
    >
      <div
        className="w-full max-w-2xl mx-4 my-auto rounded-2xl border border-[var(--border-gold)] bg-[var(--card)] text-[var(--card-foreground)] shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)] bg-[var(--secondary)]/50">
          <Search size={18} className="text-[var(--accent-gold)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="חפש פרק, מעבדה או מושג (למשל: בלימה, רל״א, אמ״ש, בג״ד כפר״ת, תלי)..."
            className="flex-1 bg-transparent border-0 outline-none text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] bg-transparent border-0 px-1.5 py-0.5 cursor-pointer"
            >
              נקה
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור חיפוש"
            className="w-8 h-8 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] grid place-items-center hover:bg-[var(--accent)] cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="overflow-y-auto p-4 flex flex-col gap-5">
          {/* Labs Quick Jump */}
          {(!normalized ||
            'רלא שערים גלגל עולם שנה נפש מטריצה מעבדה'.includes(normalized) ||
            normalized.includes('רל') ||
            normalized.includes('עול')) && (
            <section className="flex flex-col gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--muted-foreground)] px-1">
                <Compass size={14} className="text-[#2dd4bf]" />
                <span>מעבדות אינטראקטיביות</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onOpenLab('gates-231');
                    onClose();
                  }}
                  className="text-right p-2.5 rounded-xl border border-[#2dd4bf]/40 bg-[#2dd4bf]/10 hover:bg-[#2dd4bf]/20 transition-all cursor-pointer"
                >
                  <div className="text-xs font-bold text-[var(--foreground)]">
                    גלגל רל״א (231) שערים אינטראקטיבי
                  </div>
                  <div className="text-[11px] text-[var(--muted-foreground)] mt-0.5">
                    חקור את כל 22 האותיות ו־231 צירופי השערים
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenLab('olam-shana-nefesh');
                    onClose();
                  }}
                  className="text-right p-2.5 rounded-xl border border-[var(--border-gold)]/50 bg-[var(--bg-highlight)] hover:bg-[var(--bg-highlight-strong)] transition-all cursor-pointer"
                >
                  <div className="text-xs font-bold text-[var(--foreground)]">
                    מטריצת עולם–שנה–נפש (עש״ן)
                  </div>
                  <div className="text-[11px] text-[var(--muted-foreground)] mt-0.5">
                    סינון חי של 3 אמות, 7 כפולות ו־12 פשוטות
                  </div>
                </button>
              </div>
            </section>
          )}

          {/* Chapters Results */}
          <section className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--muted-foreground)] px-1">
              <Layers size={14} className="text-[var(--accent-gold)]" />
              <span>פרקי ספר יצירה ({matchingChapters.length})</span>
            </div>
            {matchingChapters.length === 0 ? (
              <p className="m-0 text-xs text-[var(--muted-foreground)] px-2">
                לא נמצאו פרקים תואמים.
              </p>
            ) : (
              <div className="flex flex-col gap-1.5">
                {matchingChapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      onSelectChapter(ch.id);
                      onClose();
                    }}
                    className="w-full text-right p-2.5 rounded-xl border border-[var(--border)] hover:border-[var(--border-gold)] bg-[var(--secondary)]/30 hover:bg-[var(--bg-highlight)] transition-all cursor-pointer flex items-center gap-3"
                  >
                    <Badge variant="gold" className="shrink-0">
                      {ch.hebrewNumber}
                    </Badge>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-[var(--foreground)] truncate">
                        {ch.title}
                      </div>
                      <div className="text-xs text-[var(--muted-foreground)] truncate">
                        {ch.subtitle}
                      </div>
                    </div>
                    <ArrowLeft size={14} className="text-[var(--accent-gold)] shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Glossary Results */}
          <section className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--muted-foreground)] px-1">
              <BookOpen size={14} className="text-[var(--accent-gold)]" />
              <span>מושגים במילון ({matchingTerms.length})</span>
            </div>
            {matchingTerms.length === 0 ? (
              <p className="m-0 text-xs text-[var(--muted-foreground)] px-2">
                לא נמצאו מושגים תואמים.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchingTerms.map((term) => (
                  <button
                    key={term.id}
                    type="button"
                    onClick={() => {
                      onSelectTerm(term.id);
                      onClose();
                    }}
                    className="text-right p-2.5 rounded-xl border border-[var(--border)] hover:border-[var(--border-gold)] bg-[var(--secondary)]/25 hover:bg-[var(--bg-highlight)] transition-all cursor-pointer flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-xs font-bold text-[var(--foreground)]">
                        {term.term}
                      </span>
                      <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                        {term.category}
                      </Badge>
                    </div>
                    <p className="m-0 text-[11px] text-[var(--muted-foreground)] line-clamp-2 leading-snug">
                      {term.shortDef}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
