import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Play, Pause, RotateCcw, Eye, EyeOff } from 'lucide-react';
import { VisualDiagramId, DiagramStepInfo } from '../data/types';

const Ch12Diagrams = lazy(() =>
  import('./Ch12Diagrams').then((m) => ({ default: m.Ch12Diagrams }))
);
const Ch34Diagrams = lazy(() =>
  import('./Ch34Diagrams').then((m) => ({ default: m.Ch34Diagrams }))
);
const Ch56Diagrams = lazy(() =>
  import('./Ch56Diagrams').then((m) => ({ default: m.Ch56Diagrams }))
);

interface InteractiveDiagramProps {
  diagramId: VisualDiagramId;
  steps: DiagramStepInfo[];
}

export const InteractiveDiagram: React.FC<InteractiveDiagramProps> = ({
  diagramId,
  steps,
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showLabels, setShowLabels] = useState(true);

  // Always start on Step 1 when switching Mishna
  useEffect(() => {
    setActiveStep(0);
    setIsPlaying(false);
  }, [diagramId, steps.length]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isPlaying, steps.length]);

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (activeStep >= steps.length - 1) setActiveStep(0);
      setIsPlaying(true);
    }
  };

  return (
    <div className="diagram-shell">
      <div className="diagram-stage">
        <svg
          viewBox="0 0 640 380"
          className="diagram-svg"
          role="img"
          aria-label={`תרשים אינטראקטיבי: ${steps[activeStep]?.label ?? ''}`}
        >
          <defs>
            <radialGradient id="syVoid" cx="50%" cy="48%" r="60%">
              <stop offset="0%" stopColor="#132542" />
              <stop offset="68%" stopColor="#0a1428" />
              <stop offset="100%" stopColor="#050a14" />
            </radialGradient>
            <linearGradient id="syGoldBeam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#fae09b" />
              <stop offset="100%" stopColor="#d49b35" />
            </linearGradient>
            <linearGradient id="syTurqBeam" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#99f6e4" />
              <stop offset="50%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#0d9488" />
            </linearGradient>
            <filter id="syGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <Suspense fallback={null}>
            {(diagramId.startsWith('sy-ch1-') || diagramId.startsWith('sy-ch2-')) && (
              <Ch12Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}
            {(diagramId.startsWith('sy-ch3-') || diagramId.startsWith('sy-ch4-')) && (
              <Ch34Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}
            {(diagramId.startsWith('sy-ch5-') || diagramId.startsWith('sy-ch6-')) && (
              <Ch56Diagrams
                diagramId={diagramId}
                activeStep={activeStep}
                showLabels={showLabels}
              />
            )}
          </Suspense>
        </svg>
      </div>

      <div className="diagram-controls">
        <div className="diagram-controls-actions">
          <button
            type="button"
            className="btn-icon-text"
            onClick={handlePlayToggle}
            title={isPlaying ? 'עצור אנימציה' : 'נגן שלב אחר שלב'}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            <span>{isPlaying ? 'עצור' : 'נגן שלב-אחר-שלב'}</span>
          </button>

          <button
            type="button"
            className="btn-icon-only"
            onClick={() => {
              setIsPlaying(false);
              setActiveStep(0);
            }}
            title="התחל מההתחלה"
          >
            <RotateCcw size={15} />
          </button>

          <button
            type="button"
            className="btn-icon-only"
            onClick={() => setShowLabels((v) => !v)}
            title={showLabels ? 'הסתר תוויות' : 'הצג תוויות'}
          >
            {showLabels ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
        </div>

        <div className="diagram-step-pills" role="tablist" aria-label="שלבי התרשים">
          {steps.map((step, idx) => (
            <button
              key={step.label}
              type="button"
              role="tab"
              aria-selected={activeStep === idx}
              className={`step-pill ${activeStep === idx ? 'active' : ''}`}
              onClick={() => {
                setIsPlaying(false);
                setActiveStep(idx);
              }}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="diagram-step-caption">
        <span className="step-badge">{steps[activeStep]?.label}</span>
        <p>{steps[activeStep]?.description}</p>
      </div>
    </div>
  );
};
