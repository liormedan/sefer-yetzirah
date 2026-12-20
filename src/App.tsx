import { useState, useEffect, lazy, Suspense } from 'react';
import {
  Menu,
  X,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Layers,
  Award,
  Loader2,
  ListTree,
  Compass,
  Grid3X3,
} from 'lucide-react';
import { CHAPTERS_META } from './data/catalog';
import { loadChapter } from './data/chapters/loader';
import { ChapterData } from './data/types';
import { MishnaView } from './components/MishnaView';
import { GlossaryModal } from './components/GlossaryModal';
import { ChapterReviewLab } from './components/ChapterReviewLab';
import { SearchModal } from './components/SearchModal';
import { ProfileMenu, FontScale } from './components/ProfileMenu';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from './components/ui/accordion';
import { cn } from './lib/utils';

const Gates231Lab = lazy(() =>
  import('./components/Gates231Lab').then((m) => ({ default: m.Gates231Lab }))
);
const OlamShanaNefeshLab = lazy(() =>
  import('./components/OlamShanaNefeshLab').then((m) => ({
    default: m.OlamShanaNefeshLab,
  }))
);

const STORAGE_THEME_KEY = 'sy-theme';
const STORAGE_FONT_SCALE_KEY = 'sy-font-scale';
type ActiveView =
  | { kind: 'chapter'; chapterId: string; mishnaId: string | null }
  | { kind: 'review'; chapterId: string }
  | { kind: 'lab'; labId: 'gates-231' | 'olam-shana-nefesh' };

function parseHashRoute(): ActiveView {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === 'home') {
    return { kind: 'chapter', chapterId: 'ch-1', mishnaId: null };
  }
  const [first, second] = raw.split('/');
  if (first === 'lab') {
    if (second === 'olam-shana-nefesh') {
      return { kind: 'lab', labId: 'olam-shana-nefesh' };
    }
    return { kind: 'lab', labId: 'gates-231' };
  }
  const ch = CHAPTERS_META.find((c) => c.id === first);
  if (ch) {
    if (second === 'review') return { kind: 'review', chapterId: ch.id };
    return { kind: 'chapter', chapterId: ch.id, mishnaId: second ?? null };
  }
  return { kind: 'chapter', chapterId: 'ch-1', mishnaId: null };
}

export function App() {
  const [view, setView] = useState<ActiveView>(() => parseHashRoute());
  // Lazy-loaded chapter cache keyed by chapterId
  const [loadedChapters, setLoadedChapters] = useState<Record<string, ChapterData>>({});
  const [selectedMishnaIdx, setSelectedMishnaIdx] = useState(0);
  const [isLoadingChapter, setIsLoadingChapter] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);

  // All 6 chapters in the right menu start COLLAPSED by default; clicking any chapter opens its units
  const [openChaptersAccordion, setOpenChaptersAccordion] = useState<string[]>([]);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });
  const [fontScale, setFontScale] = useState<FontScale>(() => {
    const saved = localStorage.getItem(STORAGE_FONT_SCALE_KEY);
    return saved === 'large' || saved === 'xlarge' ? saved : 'normal';
  });
  const [isFocusMode, setIsFocusMode] = useState(false);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);

  const activeChapterId =
    view.kind === 'chapter' || view.kind === 'review' ? view.chapterId : 'ch-1';
  const activeChapterIdx = Math.max(
    0,
    CHAPTERS_META.findIndex((c) => c.id === activeChapterId)
  );
  const activeChapterMeta = CHAPTERS_META[activeChapterIdx] ?? CHAPTERS_META[0];
  const nextChapterMeta =
    activeChapterIdx < CHAPTERS_META.length - 1
      ? CHAPTERS_META[activeChapterIdx + 1]
      : null;

  const chapterData = loadedChapters[activeChapterId] ?? null;

  const ensureChapterLoaded = (chapterId: string) => {
    if (loadedChapters[chapterId]) return;
    loadChapter(chapterId).then((loaded) => {
      if (loaded) {
        setLoadedChapters((prev) => ({ ...prev, [chapterId]: loaded }));
      }
    });
  };

  // Lazy load active chapter whenever view changes
  useEffect(() => {
    if (view.kind !== 'chapter' && view.kind !== 'review') {
      setIsLoadingChapter(false);
      return;
    }
    let cancelled = false;
    const existing = loadedChapters[view.chapterId];
    if (existing) {
      if (view.kind === 'chapter') {
        const idx = view.mishnaId
          ? existing.mishnayot.findIndex((m) => m.id === view.mishnaId)
          : 0;
        setSelectedMishnaIdx(idx === -1 ? 0 : idx);
      } else {
        setSelectedMishnaIdx(0);
      }
      setIsLoadingChapter(false);
      return;
    }
    setIsLoadingChapter(true);
    setLoadError(null);
    loadChapter(view.chapterId)
      .then((loaded) => {
        if (cancelled) return;
        if (loaded) {
          setLoadedChapters((prev) => ({ ...prev, [view.chapterId]: loaded }));
          if (view.kind === 'chapter') {
            const idx = view.mishnaId
              ? loaded.mishnayot.findIndex((m) => m.id === view.mishnaId)
              : 0;
            setSelectedMishnaIdx(idx === -1 ? 0 : idx);
          } else {
            setSelectedMishnaIdx(0);
          }
        }
        setIsLoadingChapter(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadError('לא ניתן לטעון את הפרק כרגע. בדוק את החיבור לרשת ונסה שוב.');
        setIsLoadingChapter(false);
      });
    return () => {
      cancelled = true;
    };
  }, [
    view.kind,
    view.kind === 'chapter' || view.kind === 'review' ? view.chapterId : '',
    view.kind === 'chapter' ? view.mishnaId : '',
    loadedChapters,
    loadAttempt,
  ]);

  const currentMishna =
    chapterData?.mishnayot[selectedMishnaIdx] ?? chapterData?.mishnayot[0] ?? null;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-scale', fontScale);
    try {
      localStorage.setItem(STORAGE_FONT_SCALE_KEY, fontScale);
    } catch {
      // ignore storage errors
    }
  }, [fontScale]);

  // Lock background scroll when mobile drawer or modals are open
  useEffect(() => {
    const locked = isSidebarOpen || searchOpen || glossaryOpen;
    if (!locked) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isSidebarOpen, searchOpen, glossaryOpen]);

  // Sync URL hash & dynamic document.title
  useEffect(() => {
    if (view.kind === 'lab') {
      const targetHash = `#/lab/${view.labId}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
      document.title =
        view.labId === 'gates-231'
          ? 'גלגל רל״א (231) שערים ואבנים ובתים | ספר יצירה'
          : 'מטריצת עולם–שנה–נפש | ספר יצירה';
      return;
    }
    if (view.kind === 'review') {
      const targetHash = `#/${view.chapterId}/review`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
      document.title = `סיכום וחידון — ${activeChapterMeta.hebrewNumber} | ספר יצירה`;
      return;
    }
    if (isLoadingChapter || !currentMishna) return;
    const isInitialDefault = view.chapterId === 'ch-1' && selectedMishnaIdx === 0;
    const targetHash = isInitialDefault ? '' : `#/${view.chapterId}/${currentMishna.id}`;
    if (isInitialDefault) {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } else if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
    document.title = `${activeChapterMeta.hebrewNumber} ${currentMishna.mishnaLabel} — ${currentMishna.shortTitle} | ספר יצירה`;
  }, [view, activeChapterMeta, currentMishna, selectedMishnaIdx, isLoadingChapter]);

  useEffect(() => {
    const onHashChange = () => setView(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }
      if (view.kind !== 'chapter' || searchOpen || glossaryOpen || !chapterData) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight' && selectedMishnaIdx > 0) {
        e.preventDefault();
        setSelectedMishnaIdx((i) => i - 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (
        e.key === 'ArrowLeft' &&
        selectedMishnaIdx < chapterData.mishnayot.length - 1
      ) {
        e.preventDefault();
        setSelectedMishnaIdx((i) => i + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view.kind, searchOpen, glossaryOpen, chapterData, selectedMishnaIdx]);

  const navigateChapter = (chapterId: string, mishnaId: string | null = null) => {
    setView({ kind: 'chapter', chapterId, mishnaId });
    setIsSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateReview = (chapterId: string) => {
    setView({ kind: 'review', chapterId });
    setIsSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateLab = (labId: 'gates-231' | 'olam-shana-nefesh') => {
    setView({ kind: 'lab', labId });
    setIsSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTerm = (termId: string) => {
    setSelectedTermId(termId || null);
    setGlossaryOpen(true);
  };

  const handleChaptersAccordionChange = (nextOpen: string[]) => {
    setOpenChaptersAccordion(nextOpen);
    nextOpen.forEach((chId) => ensureChapterLoaded(chId));
  };

  return (
    <div className="app-shell min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Top Navbar (Clean 3-Action Bar) */}
      <header className="top-navbar">
        <div className="navbar-right">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="mobile-menu-btn"
            onClick={() => setIsSidebarOpen((v) => !v)}
            aria-label="פתח תפריט לימוד"
          >
            {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </Button>

          <button
            type="button"
            onClick={() => navigateChapter('ch-1')}
            className="brand-block bg-transparent border-0 p-0 text-right cursor-pointer hover:opacity-90 transition-opacity"
            title="פרק א׳ — תחילת הספר"
          >
            <div className="brand-emblem" aria-hidden="true">
              <Sparkles size={18} />
            </div>
            <div>
              <div className="brand-title">ספר יצירה</div>
              <div className="brand-subtitle">לימוד ויזואלי ופשוט • נוסח הגר״א</div>
            </div>
          </button>
        </div>

        <div className="navbar-left">
          <ProfileMenu
            fontScale={fontScale}
            onChangeFontScale={setFontScale}
            theme={theme}
            onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            isFocusMode={isFocusMode}
            onToggleFocusMode={() => setIsFocusMode((v) => !v)}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenGlossary={() => {
              setSelectedTermId(null);
              setGlossaryOpen(true);
            }}
          />
        </div>
      </header>

      {/* ALWAYS-VISIBLE RIGHT SIDEBAR + MAIN READING CANVAS */}
      <div className={cn('workspace-grid', isFocusMode && 'focus-mode')}>
        {isSidebarOpen && (
          <div
            className="sidebar-mobile-backdrop"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* UNIFIED RIGHT SIDEBAR MENU (Always Visible — Chapters Collapsed by Default) */}
        <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`} aria-label="תפריט ספר יצירה">
          <Card className="p-4 flex flex-col gap-4">
            {/* 6 Chapters Accordion (Collapsed by Default) */}
            <div>
              <div className="flex items-center gap-1.5 mb-2.5">
                <Layers size={15} className="text-[var(--accent-turquoise)]" />
                <h2 className="m-0 text-xs font-extrabold text-[var(--foreground)]">
                  פרקי הספר (א׳–ו׳)
                </h2>
              </div>

              <Accordion
                type="multiple"
                value={openChaptersAccordion}
                onValueChange={handleChaptersAccordionChange}
                className="flex flex-col gap-1.5"
              >
                {CHAPTERS_META.map((ch) => {
                  const isCurrentCh =
                    view.kind !== 'lab' && ch.id === activeChapterMeta.id;
                  const loaded = loadedChapters[ch.id];

                  return (
                    <AccordionItem
                      key={ch.id}
                      value={ch.id}
                      className={cn(
                        isCurrentCh &&
                          'border-[var(--border-gold)] bg-[var(--bg-highlight)]/55'
                      )}
                    >
                      <AccordionTrigger>
                        <div className="flex flex-col min-w-0 flex-1 text-right">
                          <span className="flex items-center gap-1.5 text-[11px] font-extrabold text-[var(--accent-gold)]">
                            <span>{ch.hebrewNumber}</span>
                            {isCurrentCh && (
                              <span
                                className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--accent-turquoise)]"
                                title="הפרק הנוכחי"
                              />
                            )}
                          </span>
                          <span className="text-[12.5px] font-bold text-[var(--foreground)] truncate">
                            {ch.title}
                          </span>
                        </div>
                      </AccordionTrigger>

                      <AccordionContent>
                        {!loaded ? (
                          <div className="py-3 text-center text-[11px] text-[var(--muted-foreground)] flex items-center justify-center gap-1.5">
                            <Loader2 size={14} className="animate-spin text-[var(--accent-gold)]" />
                            <span>טוען משניות...</span>
                          </div>
                        ) : (
                          <nav className="flex flex-col gap-1" aria-label={`משניות ${ch.hebrewNumber}`}>
                            {loaded.mishnayot.map((item, idx) => {
                              const isActive =
                                view.kind === 'chapter' &&
                                isCurrentCh &&
                                idx === selectedMishnaIdx;
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  className={cn(
                                    'w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-right text-xs transition-all cursor-pointer border',
                                    isActive
                                      ? 'bg-[var(--bg-highlight-strong)] border-[var(--border-gold)] text-[var(--foreground)] font-bold'
                                      : 'bg-transparent border-transparent text-[var(--text-secondary)] hover:bg-[var(--accent)] hover:text-[var(--foreground)]'
                                  )}
                                  onClick={() => {
                                    setView({
                                      kind: 'chapter',
                                      chapterId: ch.id,
                                      mishnaId: item.id,
                                    });
                                    setSelectedMishnaIdx(idx);
                                    setIsSidebarOpen(false);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                  }}
                                >
                                  <span
                                    className={cn(
                                      'shrink-0 w-6 h-6 rounded-md grid place-items-center font-bold text-[11px]',
                                      isActive
                                        ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                                        : 'bg-[var(--secondary)] text-[var(--accent-gold)]'
                                    )}
                                  >
                                    {idx + 1}
                                  </span>
                                  <span className="flex-1 min-w-0 leading-snug line-clamp-2">
                                    {item.shortTitle}
                                  </span>
                                </button>
                              );
                            })}

                            <button
                              type="button"
                              onClick={() => navigateReview(ch.id)}
                              className={cn(
                                'mt-1 w-full flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer',
                                view.kind === 'review' && isCurrentCh
                                  ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent'
                                  : 'bg-[var(--bg-highlight)] text-[var(--accent-gold)] border-[var(--border-gold)]/60 hover:bg-[var(--bg-highlight-strong)]'
                              )}
                            >
                              <Award size={13} />
                              <span>סיכום וחידון {ch.hebrewNumber}</span>
                            </button>
                          </nav>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </div>

            {/* Interactive Labs Section (Inside the same unified right menu) */}
            <div className="border-t border-[var(--border)] pt-3 flex flex-col gap-1.5">
              <div className="text-[11px] font-extrabold text-[var(--accent-turquoise)] px-1 mb-0.5">
                מעבדות אינטראקטיביות
              </div>
              <button
                type="button"
                onClick={() => navigateLab('gates-231')}
                className={cn(
                  'w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-right text-xs font-bold border transition-all cursor-pointer',
                  view.kind === 'lab' && view.labId === 'gates-231'
                    ? 'border-[var(--accent-turquoise-border)] bg-[var(--accent-turquoise-soft)] text-[var(--foreground)]'
                    : 'border-transparent bg-transparent text-[var(--text-secondary)] hover:bg-[var(--accent)] hover:text-[var(--foreground)]'
                )}
              >
                <Compass size={15} className="text-[var(--accent-turquoise)] shrink-0" />
                <span>גלגל רל״א ואבנים ובתים</span>
              </button>
              <button
                type="button"
                onClick={() => navigateLab('olam-shana-nefesh')}
                className={cn(
                  'w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-right text-xs font-bold border transition-all cursor-pointer',
                  view.kind === 'lab' && view.labId === 'olam-shana-nefesh'
                    ? 'border-[var(--border-gold)] bg-[var(--bg-highlight)] text-[var(--foreground)]'
                    : 'border-transparent bg-transparent text-[var(--text-secondary)] hover:bg-[var(--accent)] hover:text-[var(--foreground)]'
                )}
              >
                <Grid3X3 size={15} className="text-[var(--accent-gold)] shrink-0" />
                <span>מטריצת עולם–שנה–נפש</span>
              </button>
            </div>
          </Card>
        </aside>

        {/* Main Content Canvas */}
        <main
          className={cn(
            'main-canvas',
            view.kind === 'chapter' && currentMishna && 'has-mobile-bar'
          )}
        >
          {/* Breadcrumbs */}
          <nav className="breadcrumbs-bar" aria-label="מיקום בספר">
            <span className="crumb-item">ספר יצירה</span>
            <ChevronLeft size={14} className="crumb-sep" />
            {view.kind === 'lab' ? (
              <span className="crumb-current">
                {view.labId === 'gates-231'
                  ? 'מעבדת גלגל רל״א ואבנים ובתים'
                  : 'מטריצת עולם–שנה–נפש'}
              </span>
            ) : (
              <>
                <span className="crumb-item">
                  {activeChapterMeta.hebrewNumber}: {activeChapterMeta.title}
                </span>
                <ChevronLeft size={14} className="crumb-sep" />
                {view.kind === 'review' ? (
                  <span className="crumb-current">סיכום וחידון חזרה</span>
                ) : currentMishna ? (
                  <span className="crumb-current">{currentMishna.mishnaLabel}</span>
                ) : (
                  <span className="crumb-current">טוען...</span>
                )}
              </>
            )}
          </nav>

          {view.kind === 'lab' ? (
            <Suspense
              fallback={
                <Card className="p-12 text-center">
                  <Loader2 size={28} className="animate-spin mx-auto text-[var(--accent-gold)]" />
                </Card>
              }
            >
              {view.labId === 'gates-231' ? (
                <Gates231Lab onOpenTerm={handleOpenTerm} />
              ) : (
                <OlamShanaNefeshLab onOpenTerm={handleOpenTerm} />
              )}
            </Suspense>
          ) : view.kind === 'review' ? (
            <ChapterReviewLab chapterId={activeChapterMeta.id} />
          ) : loadError ? (
            <Card className="p-10 flex flex-col items-center justify-center gap-3 text-center">
              <p className="m-0 text-sm font-semibold text-[var(--foreground)]">
                {loadError}
              </p>
              <Button
                type="button"
                variant="gold"
                size="default"
                onClick={() => setLoadAttempt((n) => n + 1)}
              >
                נסה שוב
              </Button>
            </Card>
          ) : isLoadingChapter || !chapterData || !currentMishna ? (
            <Card className="p-12 flex flex-col items-center justify-center gap-3 text-center">
              <Loader2 size={32} className="animate-spin text-[var(--accent-gold)]" />
              <p className="m-0 text-sm text-[var(--muted-foreground)]">
                טוען את {activeChapterMeta.hebrewNumber} — {activeChapterMeta.title}...
              </p>
            </Card>
          ) : (
            <MishnaView
              mishna={currentMishna}
              onOpenTerm={handleOpenTerm}
              onOpenLab={navigateLab}
              onPrev={
                selectedMishnaIdx > 0
                  ? () => {
                      setSelectedMishnaIdx((i) => i - 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  : null
              }
              onNext={
                selectedMishnaIdx < chapterData.mishnayot.length - 1
                  ? () => {
                      setSelectedMishnaIdx((i) => i + 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  : null
              }
              onOpenReview={() => navigateReview(activeChapterMeta.id)}
              onNextChapter={
                nextChapterMeta
                  ? () => navigateChapter(nextChapterMeta.id)
                  : null
              }
              nextChapterLabel={
                nextChapterMeta
                  ? `המשך אל ${nextChapterMeta.hebrewNumber}: ${nextChapterMeta.title}`
                  : undefined
              }
            />
          )}
        </main>

        {/* Mobile Sticky Bottom Navigation Bar */}
        {view.kind === 'chapter' && chapterData && currentMishna && (
          <nav className="mobile-bottom-bar" aria-label="ניווט מהיר בנייד">
            <button
              type="button"
              className="mobile-bar-btn"
              disabled={selectedMishnaIdx === 0}
              onClick={() => {
                setSelectedMishnaIdx((i) => Math.max(0, i - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <ChevronRight size={18} />
              <span>הקודמת</span>
            </button>

            <button
              type="button"
              className={cn('mobile-bar-btn', isSidebarOpen && 'active')}
              onClick={() => setIsSidebarOpen((v) => !v)}
            >
              <ListTree size={18} />
              <span>תפריט</span>
            </button>

            <button
              type="button"
              className="mobile-bar-btn"
              disabled={selectedMishnaIdx >= chapterData.mishnayot.length - 1}
              onClick={() => {
                setSelectedMishnaIdx((i) =>
                  Math.min(chapterData.mishnayot.length - 1, i + 1)
                );
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <ChevronLeft size={18} />
              <span>הבאה</span>
            </button>
          </nav>
        )}
      </div>

      {/* Quick Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectChapter={(id) => navigateChapter(id)}
        onOpenLab={navigateLab}
        onSelectTerm={handleOpenTerm}
      />

      {/* Glossary Drawer */}
      <GlossaryModal
        selectedTermId={selectedTermId}
        isOpen={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
        onSelectTerm={(id) => setSelectedTermId(id || null)}
      />
    </div>
  );
}

export default App;
