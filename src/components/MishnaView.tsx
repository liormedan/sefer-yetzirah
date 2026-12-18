import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Lightbulb,
  BookOpenText,
  Layers,
  Image as ImageIcon,
  Columns2,
  ShieldAlert,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Link2,
  Share2,
  Award,
  LayoutList,
  BookOpen,
  Compass,
  Grid3X3,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MishnaDocument } from '../data/types';
import { GLOSSARY } from '../data/glossary';
import { InteractiveDiagram } from './InteractiveDiagram';

interface MishnaViewProps {
  mishna: MishnaDocument;
  onOpenTerm: (termId: string) => void;
  onPrev: (() => void) | null;
  onNext: (() => void) | null;
  onOpenReview?: (() => void) | null;
  onNextChapter?: (() => void) | null;
  nextChapterLabel?: string;
  onOpenLab?: ((labId: 'gates-231' | 'olam-shana-nefesh') => void) | null;
}

type VisualMode = 'diagram' | 'illustration' | 'both';
type StudyTab = 'simple' | 'source' | 'all';

export const MishnaView: React.FC<MishnaViewProps> = ({
  mishna,
  onOpenTerm,
  onPrev,
  onNext,
  onOpenReview = null,
  onNextChapter = null,
  nextChapterLabel = 'לפרק הבא',
  onOpenLab = null,
}) => {
  const [visualMode, setVisualMode] = useState<VisualMode>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'diagram' : 'both'
  );
  const [studyTab, setStudyTab] = useState<StudyTab>('simple');
  const [activeCommentaryId, setActiveCommentaryId] = useState<string>(
    mishna.commentaries[0]?.id ?? ''
  );
  const [quickTermId, setQuickTermId] = useState<string | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    setQuickTermId(null);
    setShareMenuOpen(false);
    setActiveCommentaryId(mishna.commentaries[0]?.id ?? '');
    stopSpeech();
    return () => {
      stopSpeech();
    };
  }, [mishna.id, mishna.commentaries]);

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const textToRead = [
      mishna.shortTitle,
      mishna.simpleExplanation.oneSentence,
      mishna.simpleExplanation.everydayAnalogy.title,
      mishna.simpleExplanation.everydayAnalogy.body,
      ...mishna.simpleExplanation.steps.map(
        (s) => `${s.heading}. ${s.explanation}`
      ),
    ].join('. ');
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = 'he-IL';
    utterance.rate = 0.98;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const quickTerm = quickTermId ? GLOSSARY[quickTermId] : null;
  const activeCommentary =
    mishna.commentaries.find((c) => c.id === activeCommentaryId) ??
    mishna.commentaries[0];

  const shareText = `${mishna.shortTitle} — ספר יצירה (לימוד ויזואלי ופשוט)\n${window.location.href}`;

  const handleCopyOrNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${mishna.shortTitle} | ספר יצירה`,
          text: mishna.simpleExplanation.oneSentence,
          url: window.location.href,
        });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const showSimple = studyTab === 'simple' || studyTab === 'all';
  const showSource = studyTab === 'source' || studyTab === 'all';

  return (
    <article className="otiya-document">
      {/* Header */}
      <header className="otiya-header">
        <div className="otiya-header-top">
          <div className="otiya-badge-row">
            <span className="otiya-letter-badge">{mishna.mishnaLabel}</span>
            <span className="otiya-source-ref">{mishna.graSourceRef}</span>
          </div>

          <div className="otiya-header-actions">
            {/* Unified Share Popover Button */}
            <div className="relative">
              <button
                type="button"
                className="share-link-btn"
                onClick={() => setShareMenuOpen((v) => !v)}
                aria-expanded={shareMenuOpen}
                aria-haspopup="menu"
                title="שתף משנה זו"
              >
                <Share2 size={14} />
                <span>{copiedLink ? 'הועתק ✓' : 'שתף'}</span>
              </button>

              {shareMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShareMenuOpen(false)}
                  />
                  <div
                    role="menu"
                    className="absolute left-0 mt-1.5 w-44 rounded-xl border border-[var(--border-gold)] bg-[var(--card)] shadow-xl p-1.5 z-50 flex flex-col gap-1"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setShareMenuOpen(false);
                        handleWhatsAppShare();
                      }}
                      className="w-full text-right px-2.5 py-2 rounded-lg text-xs font-bold text-[var(--foreground)] hover:bg-[var(--accent)] bg-transparent border-0 cursor-pointer flex items-center gap-2"
                    >
                      <Share2 size={14} className="text-[var(--accent-green)]" />
                      <span>שתף בוואטסאפ</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setShareMenuOpen(false);
                        handleCopyOrNativeShare();
                      }}
                      className="w-full text-right px-2.5 py-2 rounded-lg text-xs font-bold text-[var(--foreground)] hover:bg-[var(--accent)] bg-transparent border-0 cursor-pointer flex items-center gap-2"
                    >
                      <Link2 size={14} className="text-[var(--accent-gold)]" />
                      <span>העתק קישור ישיר</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <h1 className="otiya-title">{mishna.shortTitle}</h1>
        <p className="otiya-subtitle">{mishna.subtitle}</p>
      </header>

      {/* 1. VISUAL STUDIO */}
      <section className="card visual-studio-card" aria-label="המחשה ויזואלית">
        <div className="card-header-row">
          <div className="card-title-group">
            <Sparkles size={18} className="accent-icon" />
            <h2>המחשה ויזואלית</h2>
          </div>

          <div className="segmented-control" role="tablist" aria-label="מצב תצוגה ויזואלית">
            <button
              type="button"
              role="tab"
              aria-selected={visualMode === 'both'}
              className={visualMode === 'both' ? 'active' : ''}
              onClick={() => setVisualMode('both')}
            >
              <Columns2 size={15} />
              <span>משולב</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={visualMode === 'diagram'}
              className={visualMode === 'diagram' ? 'active' : ''}
              onClick={() => setVisualMode('diagram')}
            >
              <Layers size={15} />
              <span>תרשים אינטראקטיבי</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={visualMode === 'illustration'}
              className={visualMode === 'illustration' ? 'active' : ''}
              onClick={() => setVisualMode('illustration')}
            >
              <ImageIcon size={15} />
              <span>איור תמונתי</span>
            </button>
          </div>
        </div>

        <div className={`visual-grid mode-${visualMode}`}>
          {(visualMode === 'diagram' || visualMode === 'both') && (
            <div className="visual-pane">
              <InteractiveDiagram
                diagramId={mishna.visualDiagramId}
                steps={mishna.diagramSteps}
              />
            </div>
          )}

          {(visualMode === 'illustration' || visualMode === 'both') && (
            <div className="visual-pane illustration-pane">
              <div className="illustration-frame">
                <img
                  src={mishna.illustration.src}
                  alt={mishna.illustration.alt}
                  loading="lazy"
                />
                <button
                  type="button"
                  className="illustration-zoom-btn"
                  onClick={() => setIsLightboxOpen(true)}
                  title="הגדל איור"
                >
                  <Maximize2 size={16} />
                </button>
              </div>
              <p className="illustration-caption">{mishna.illustration.caption}</p>
            </div>
          )}
        </div>
      </section>

      {/* One-Sentence Essence */}
      <div className="one-sentence-banner" style={{ margin: 0 }}>
        <span className="banner-label">במשפט אחד</span>
        <p>{mishna.simpleExplanation.oneSentence}</p>
      </div>

      {/* Study Mode Tabs + Subtle Contextual Lab Pill */}
      <div className="review-tabs-row" role="tablist" aria-label="בחר תצוגת לימוד">
        <button
          type="button"
          role="tab"
          aria-selected={studyTab === 'simple'}
          className={`review-tab-btn ${studyTab === 'simple' ? 'active' : ''}`}
          onClick={() => setStudyTab('simple')}
        >
          <Lightbulb size={16} />
          <span>הסבר פשוט לאדם מהשדה</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={studyTab === 'source'}
          className={`review-tab-btn ${studyTab === 'source' ? 'active' : ''}`}
          onClick={() => setStudyTab('source')}
        >
          <BookOpenText size={16} />
          <span>נוסח הגר״א ופירוש משולב</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={studyTab === 'all'}
          className={`review-tab-btn ${studyTab === 'all' ? 'active' : ''}`}
          onClick={() => setStudyTab('all')}
        >
          <LayoutList size={16} />
          <span>הצג הכל יחד</span>
        </button>

        {onOpenLab &&
          (mishna.id.startsWith('sy-ch2-') ||
            mishna.id.startsWith('sy-ch3-') ||
            mishna.id.startsWith('sy-ch4-') ||
            mishna.id.startsWith('sy-ch5-') ||
            mishna.id.startsWith('sy-ch6-')) && (
            <button
              type="button"
              onClick={() =>
                onOpenLab(
                  mishna.id.startsWith('sy-ch2-') || mishna.id.startsWith('sy-ch4-')
                    ? 'gates-231'
                    : 'olam-shana-nefesh'
                )
              }
              className="mr-auto inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--accent-turquoise-border)] bg-[var(--accent-turquoise-soft)] text-xs font-bold text-[var(--accent-turquoise)] hover:opacity-90 transition-opacity cursor-pointer"
            >
              {mishna.id.startsWith('sy-ch2-') || mishna.id.startsWith('sy-ch4-') ? (
                <>
                  <Compass size={14} />
                  <span>נסה במעבדת רל״א</span>
                </>
              ) : (
                <>
                  <Grid3X3 size={14} />
                  <span>פתח במטריצת עש״ן</span>
                </>
              )}
            </button>
          )}
      </div>

      {/* 2. SIMPLE EXPLANATION */}
      {showSimple && (
        <section className="card explanation-card" aria-label="הסבר פשוט לאדם מהשדה">
          <div className="card-header-row">
            <div className="card-title-group">
              <Lightbulb size={18} className="accent-icon" />
              <h2>הסבר מפורט ופשוט לאדם מהשדה</h2>
            </div>
            <div className="flex items-center gap-2">
              {typeof window !== 'undefined' && 'speechSynthesis' in window && (
                <button
                  type="button"
                  onClick={handleToggleSpeech}
                  className="share-link-btn"
                  title={isSpeaking ? 'עצור הקראה' : 'הקרא את ההסבר בקול'}
                >
                  {isSpeaking ? <VolumeX size={15} /> : <Volume2 size={15} />}
                  <span>{isSpeaking ? 'עצור הקראה' : 'הקרא הסבר'}</span>
                </button>
              )}
              <span className="ai-badge">ביאור מונגש</span>
            </div>
          </div>

          <div className="analogy-card">
            <div className="analogy-card-header">
              <Lightbulb size={18} />
              <h3>{mishna.simpleExplanation.everydayAnalogy.title}</h3>
            </div>
            <p>{mishna.simpleExplanation.everydayAnalogy.body}</p>
          </div>

          <div className="steps-breakdown">
            <h3 className="subsection-heading">פירוק צעד־אחר־צעד</h3>
            <div className="steps-grid">
              {mishna.simpleExplanation.steps.map((step) => (
                <div key={step.stepNumber} className="step-card">
                  <div className="step-number">{step.stepNumber}</div>
                  <div className="step-content">
                    <h4>{step.heading}</h4>
                    <p>{step.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="takeaways-box">
            <h3 className="subsection-heading">נקודות מפתח לזכור</h3>
            <ul>
              {mishna.simpleExplanation.keyTakeaways.map((point, i) => (
                <li key={i}>
                  <CheckCircle2 size={17} className="takeaway-icon" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="anti-corporeality-box">
            <ShieldAlert size={20} className="warning-icon" />
            <p>{mishna.simpleExplanation.antiCorporealityNote}</p>
          </div>
        </section>
      )}

      {/* 3. GRA SOURCE TEXT & LINKED COMMENTARY */}
      {showSource && (
        <section className="card source-card" aria-label="נוסח הגר״א ופירוש משולב">
          <div className="card-header-row">
            <div className="card-title-group">
              <BookOpenText size={18} className="accent-icon" />
              <h2>נוסח הגר״א ופירוש משולב (ראב״ד • רמב״ן • הגר״א)</h2>
            </div>
            <span className="hint-pill">לחץ על מילה מודגשת לפירוש מהיר</span>
          </div>

          <blockquote className="ari-source-text">
            {mishna.graText.map((seg, index) =>
              seg.termId ? (
                <button
                  key={index}
                  type="button"
                  className="inline-term-link"
                  onClick={() =>
                    setQuickTermId((prev) => (prev === seg.termId ? null : seg.termId!))
                  }
                  title={`לחץ לפירוש מהיר: ${GLOSSARY[seg.termId]?.term ?? seg.text}`}
                >
                  {seg.text}
                </button>
              ) : (
                <React.Fragment key={index}>{seg.text}</React.Fragment>
              )
            )}
          </blockquote>

          {quickTerm && (
            <div className="inline-term-popover" role="region" aria-label={`פירוש מהיר: ${quickTerm.term}`}>
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <strong className="text-sm text-[var(--accent-gold)]">
                    {quickTerm.term}
                  </strong>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--secondary)] text-[var(--muted-foreground)] font-bold">
                    {quickTerm.category}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickTermId(null)}
                  aria-label="סגור פירוש מהיר"
                  className="w-6 h-6 rounded-md border border-[var(--border)] bg-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)] grid place-items-center cursor-pointer"
                >
                  <X size={13} />
                </button>
              </div>
              <p className="m-0 text-xs sm:text-sm text-[var(--foreground)] leading-relaxed">
                {quickTerm.shortDef}
              </p>
              {quickTerm.analogy && (
                <p className="m-0 mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                  <strong className="text-[var(--accent-gold)]">משל קצר: </strong>
                  {quickTerm.analogy}
                </p>
              )}
              <div className="mt-2.5 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const id = quickTerm.id;
                    setQuickTermId(null);
                    onOpenTerm(id);
                  }}
                  className="text-xs font-bold text-[var(--accent-gold)] hover:underline bg-transparent border-0 p-0 cursor-pointer flex items-center gap-1"
                >
                  <BookOpen size={13} />
                  <span>פתח הסבר מלא במילון</span>
                </button>
              </div>
            </div>
          )}

          <div className="commentaries-wrapper">
            <div className="commentary-tabs" role="tablist" aria-label="ביאורים מקושרים">
              {mishna.commentaries.map((comm) => (
                <button
                  key={comm.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCommentary?.id === comm.id}
                  className={`commentary-quote-tab ${
                    activeCommentary?.id === comm.id ? 'active' : ''
                  }`}
                  onClick={() => setActiveCommentaryId(comm.id)}
                >
                  ״{comm.quote}״
                </button>
              ))}
            </div>

            {activeCommentary && (
              <div className="commentary-panel">
                <h3 className="commentary-title">{activeCommentary.sourceTitle}</h3>
                <p className="commentary-or-pnimi">{activeCommentary.commentaryText}</p>
                <div className="commentary-plain-box">
                  <strong>ובמילים פשוטות: </strong>
                  <span>{activeCommentary.plainSummary}</span>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Related Glossary Chips */}
      <section className="related-terms-strip" aria-label="מושגים מרכזיים במשנה זו">
        <span className="strip-label">מושגים במשנה זו:</span>
        <div className="term-chips">
          {mishna.glossaryIds.map((termId) => {
            const term = GLOSSARY[termId];
            if (!term) return null;
            return (
              <button
                key={termId}
                type="button"
                className="term-chip"
                onClick={() => onOpenTerm(termId)}
              >
                {term.term}
              </button>
            );
          })}
        </div>
      </section>

      {/* Prev / Next Footer Navigation */}
      <nav className="otiya-footer-nav" aria-label="ניווט בין משניות">
        {onPrev ? (
          <button type="button" className="nav-step-btn" onClick={onPrev}>
            <ChevronRight size={18} />
            <span>ליחידה הקודמת</span>
          </button>
        ) : (
          <div />
        )}

        {onNext ? (
          <button type="button" className="nav-step-btn primary" onClick={onNext}>
            <span>ליחידה הבאה</span>
            <ChevronLeft size={18} />
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenReview && (
              <button
                type="button"
                className="nav-step-btn"
                onClick={onOpenReview}
              >
                <Award size={17} />
                <span>עבור לסיכום וחידון הפרק</span>
              </button>
            )}
            {onNextChapter ? (
              <button
                type="button"
                className="nav-step-btn primary"
                onClick={onNextChapter}
              >
                <span>{nextChapterLabel}</span>
                <ChevronLeft size={18} />
              </button>
            ) : (
              <div className="chapter-end-pill">סיימת את כל ששת פרקי ספר יצירה! 🎉</div>
            )}
          </div>
        )}
      </nav>

      {/* Lightbox */}
      {isLightboxOpen && (
        <div
          className="modal-backdrop lightbox"
          onClick={() => setIsLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="סגור תמונה"
            >
              <X size={22} />
            </button>
            <img src={mishna.illustration.src} alt={mishna.illustration.alt} />
            <p>{mishna.illustration.caption}</p>
          </div>
        </div>
      )}
    </article>
  );
};
