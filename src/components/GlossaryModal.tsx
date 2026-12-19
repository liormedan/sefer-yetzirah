import React, { useEffect, useState, useMemo } from 'react';
import { X, BookOpen, Search, Lightbulb } from 'lucide-react';
import { GLOSSARY } from '../data/glossary';
import { GlossaryTerm } from '../data/types';

interface GlossaryModalProps {
  selectedTermId: string | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectTerm: (termId: string) => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({
  selectedTermId,
  isOpen,
  onClose,
  onSelectTerm,
}) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('הכל');

  const allTerms = useMemo(() => Object.values(GLOSSARY), []);
  const categories = ['הכל', 'ספירות', 'אותיות', 'עולם-שנה-נפש', 'יסודות'];

  const filteredTerms = useMemo(() => {
    return allTerms.filter((t) => {
      const matchesCat =
        activeCategory === 'הכל' || t.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        t.term.toLowerCase().includes(q) ||
        t.shortDef.toLowerCase().includes(q) ||
        t.simpleExplanation.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [allTerms, activeCategory, query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const focusedTerm: GlossaryTerm | null = selectedTermId
    ? GLOSSARY[selectedTermId] ?? null
    : null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="מילון מושגים לספר יצירה"
    >
      <aside className="glossary-drawer" onClick={(e) => e.stopPropagation()}>
        <header className="drawer-header">
          <div className="drawer-title-group">
            <BookOpen size={20} className="accent-icon" />
            <div>
              <h2>מילון מושגי ספר יצירה</h2>
              <p>הסברים פשוטים ונגישים לכל מושג (נוסח הגר״א)</p>
            </div>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="סגור מילון"
          >
            <X size={20} />
          </button>
        </header>

        {focusedTerm ? (
          <div className="term-detail-view">
            <button
              type="button"
              className="back-to-list-btn"
              onClick={() => onSelectTerm('')}
            >
              ← חזרה לכל המושגים ({allTerms.length})
            </button>

            <div className="term-detail-card">
              <span className="term-category-pill">{focusedTerm.category}</span>
              <h3>{focusedTerm.term}</h3>
              <p className="term-short-def">{focusedTerm.shortDef}</p>

              <div className="term-section">
                <h4>הסבר פשוט</h4>
                <p>{focusedTerm.simpleExplanation}</p>
              </div>

              <div className="term-analogy-box">
                <div className="analogy-label">
                  <Lightbulb size={16} />
                  <span>משל מהחיים</span>
                </div>
                <p>{focusedTerm.analogy}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="term-list-view">
            <div className="glossary-search-box">
              <Search size={16} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="חפש מושג (למשל: בלימה, רל״א, אמ״ש, תלי)..."
              />
            </div>

            <div className="category-pills">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`cat-pill ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="glossary-items-list">
              {filteredTerms.map((term) => (
                <button
                  key={term.id}
                  type="button"
                  className="glossary-item-card"
                  onClick={() => onSelectTerm(term.id)}
                >
                  <div className="glossary-item-top">
                    <strong>{term.term}</strong>
                    <span className="mini-cat">{term.category}</span>
                  </div>
                  <p>{term.shortDef}</p>
                </button>
              ))}
              {filteredTerms.length === 0 && (
                <p className="empty-state">לא נמצאו מושגים התואמים לחיפוש.</p>
              )}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
