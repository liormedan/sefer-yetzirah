import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Ch12DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

const HEBREW_22 = [
  'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'כ',
  'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר', 'ש', 'ת',
];

const IMOT_3 = ['א', 'מ', 'ש'];
const KEFULOT_7 = ['ב', 'ג', 'ד', 'כ', 'פ', 'ר', 'ת'];
const PESHUTOT_12 = ['ה', 'ו', 'ז', 'ח', 'ט', 'י', 'ל', 'נ', 'ס', 'ע', 'צ', 'ק'];

const polar = (cx: number, cy: number, r: number, angleDeg: number) => {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
};

export const Ch12Diagrams: React.FC<Ch12DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  switch (diagramId) {
    /* =====================================================================
       CH 1 — MISHNA 1: 32 Paths of Wisdom + Sefer, Sfar, Sipur
    ===================================================================== */
    case 'sy-ch1-paths': {
      const cx = 320;
      const cy = 186;
      const sefirotPts = Array.from({ length: 10 }, (_, i) =>
        polar(cx, cy, 78, i * 36)
      );
      const letterPts = Array.from({ length: 22 }, (_, i) =>
        polar(cx, cy, 134, (i * 360) / 22)
      );
      const triPts = [
        { x: cx, y: 34, label: 'סֵפֶר (צורה)' },
        { x: 118, y: 342, label: 'סְפָר (מידה)' },
        { x: 522, y: 342, label: 'סִפּוּר (משמעות)' },
      ];

      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {/* Outer 22-letter ring (Step 1+) */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.16,
              transition: 'opacity 0.5s ease',
            }}
          >
            <circle
              cx={cx}
              cy={cy}
              r={134}
              fill="none"
              stroke="url(#syTurqBeam)"
              strokeWidth="1.4"
              strokeDasharray="4 4"
            />
            {letterPts.map((pt, i) => (
              <g key={`l22-${i}`}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={pt.x}
                  y2={pt.y}
                  stroke="#2dd4bf"
                  strokeOpacity="0.16"
                  strokeWidth="0.9"
                />
                <circle cx={pt.x} cy={pt.y} r="10.5" fill="#0d223c" stroke="#2dd4bf" strokeWidth="1.2" />
                {showLabels && (
                  <text
                    x={pt.x}
                    y={pt.y + 4}
                    textAnchor="middle"
                    fill="#ccfbf1"
                    fontSize="12"
                    fontWeight="700"
                  >
                    {HEBREW_22[i]}
                  </text>
                )}
              </g>
            ))}
          </g>

          {/* Inner 10-Sefirot ring (Step 1+) */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.25,
              transition: 'opacity 0.5s ease',
            }}
          >
            <circle
              cx={cx}
              cy={cy}
              r={78}
              fill="none"
              stroke="url(#syGoldBeam)"
              strokeWidth="1.6"
            />
            {sefirotPts.map((pt, i) => (
              <g key={`s10-${i}`}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={pt.x}
                  y2={pt.y}
                  stroke="#f5d27a"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="6"
                  fill="#fae09b"
                  filter="url(#syGlow)"
                />
              </g>
            ))}
          </g>

          {/* Sefer, Sfar, Sipur triad (Step 2) */}
          <g
            style={{
              opacity: activeStep >= 2 ? 1 : 0.62,
              transition: 'opacity 0.55s ease',
            }}
          >
            <polygon
              points={`${cx},52 142,320 498,320`}
              fill="none"
              stroke="url(#syGoldBeam)"
              strokeWidth="1.6"
              strokeOpacity="0.7"
            />
            {triPts.map((t, i) => (
              <g key={`tri-${i}`}>
                <rect
                  x={t.x - 66}
                  y={t.y - 16}
                  width="132"
                  height="26"
                  rx="13"
                  fill="#0c1b33"
                  stroke="#e8b85b"
                  strokeWidth="1.3"
                />
                {showLabels && (
                  <text
                    x={t.x}
                    y={t.y + 1}
                    textAnchor="middle"
                    fill="#fef0c7"
                    fontSize="12"
                    fontWeight="700"
                  >
                    {t.label}
                  </text>
                )}
              </g>
            ))}
          </g>

          {/* Center Core: 32 Paths (Always lit) */}
          <circle
            cx={cx}
            cy={cy}
            r={activeStep === 0 ? 38 : 32}
            fill="#142b4f"
            stroke="url(#syGoldBeam)"
            strokeWidth="2.4"
            filter="url(#syGlow)"
          />
          {showLabels && (
            <>
              <text
                x={cx}
                y={cy - 2}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="16"
                fontWeight="800"
              >
                ל״ב
              </text>
              <text
                x={cx}
                y={cy + 14}
                textAnchor="middle"
                fill="#fae09b"
                fontSize="10"
                fontWeight="600"
              >
                10 + 22
              </text>
            </>
          )}
        </g>
      );
    }

    /* =====================================================================
       CH 1 — MISHNA 2-4: 10 Sefirot Blima (5 vs 5 + Brit Yachid + Boundary)
    ===================================================================== */
    case 'sy-ch1-blima': {
      const yRows = [90, 140, 190, 240, 290];
      const rightX = 450;
      const leftX = 190;
      const midX = 320;

      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {/* Step 2: Protective Boundary Ring ("10 ולא 9, 10 ולא 11") */}
          <g
            style={{
              opacity: activeStep >= 2 ? 1 : 0.14,
              transition: 'opacity 0.55s ease',
            }}
          >
            <ellipse
              cx={midX}
              cy={190}
              rx={226}
              ry={148}
              fill="none"
              stroke="url(#syGoldBeam)"
              strokeWidth="2"
              strokeDasharray="8 5"
              filter="url(#syGlow)"
            />
            {showLabels && (
              <>
                <text
                  x={midX}
                  y={32}
                  textAnchor="middle"
                  fill="#fae09b"
                  fontSize="13"
                  fontWeight="700"
                >
                  עשר ולא תשע • עשר ולא אחת עשרה
                </text>
                <text
                  x={midX}
                  y={362}
                  textAnchor="middle"
                  fill="#99f6e4"
                  fontSize="12"
                  fontWeight="600"
                >
                  בלי־מה — בלום פיך מלדבר ולבך מלהרהר
                </text>
              </>
            )}
          </g>

          {/* Step 1: Central Covenant Axis (Brit Yachid) */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.16,
              transition: 'opacity 0.5s ease',
            }}
          >
            <line
              x1={midX}
              y1={64}
              x2={midX}
              y2={316}
              stroke="url(#syGoldBeam)"
              strokeWidth="3"
              filter="url(#syGlow)"
            />
            {yRows.map((y, idx) => (
              <line
                key={`bridge-${idx}`}
                x1={leftX + 16}
                y1={y}
                x2={rightX - 16}
                y2={y}
                stroke="#2dd4bf"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
            ))}
            <rect
              x={midX - 58}
              y={174}
              width="116"
              height="32"
              rx="16"
              fill="#0c1b33"
              stroke="#fae09b"
              strokeWidth="1.6"
            />
            {showLabels && (
              <text
                x={midX}
                y={194}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="12"
                fontWeight="700"
              >
                ברית יחיד באמצע
              </text>
            )}
          </g>

          {/* Step 0+: Five against Five */}
          {yRows.map((y, i) => (
            <g key={`pair-${i}`}>
              <circle
                cx={rightX}
                cy={y}
                r="14"
                fill="#132c4c"
                stroke="#fae09b"
                strokeWidth="1.8"
                filter="url(#syGlow)"
              />
              <circle
                cx={leftX}
                cy={y}
                r="14"
                fill="#112b40"
                stroke="#2dd4bf"
                strokeWidth="1.8"
                filter="url(#syGlow)"
              />
              {showLabels && (
                <>
                  <text
                    x={rightX}
                    y={y + 4}
                    textAnchor="middle"
                    fill="#fef0c7"
                    fontSize="12"
                    fontWeight="700"
                  >
                    {i + 1}
                  </text>
                  <text
                    x={leftX}
                    y={y + 4}
                    textAnchor="middle"
                    fill="#99f6e4"
                    fontSize="12"
                    fontWeight="700"
                  >
                    {i + 6}
                  </text>
                </>
              )}
            </g>
          ))}

          {showLabels && (
            <>
              <text x={rightX} y={64} textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">
                חמש מימין
              </text>
              <text x={leftX} y={64} textAnchor="middle" fill="#99f6e4" fontSize="12" fontWeight="700">
                חמש משמאל
              </text>
            </>
          )}
        </g>
      );
    }

    /* =====================================================================
       CH 1 — MISHNA 5-8: Naotz Sofan, 10 Depths & Ratzo VaShov
    ===================================================================== */
    case 'sy-ch1-ratzo': {
      const cx = 320;
      const cy = 190;
      const depths = [
        'ראשית',
        'רום',
        'מזרח',
        'צפון',
        'טוב',
        'אחרית',
        'תחת',
        'מערב',
        'דרום',
        'רע',
      ];

      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {/* Step 0+: 10 Depths around the perimeter */}
          {depths.map((label, i) => {
            const pt = polar(cx, cy, 144, i * 36);
            const inner = polar(cx, cy, 102, i * 36);
            return (
              <g key={`depth-${i}`}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={inner.x}
                  y2={inner.y}
                  stroke="#2dd4bf"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                />
                <circle cx={inner.x} cy={inner.y} r="4.5" fill="#2dd4bf" />
                {showLabels && (
                  <text
                    x={pt.x}
                    y={pt.y + 4}
                    textAnchor="middle"
                    fill={i === 0 || i === 5 ? '#fae09b' : '#cbd5e1'}
                    fontSize="11"
                    fontWeight={i === 0 || i === 5 ? '700' : '600'}
                  >
                    {label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Step 1+: Naotz Sofan BeTechilatan glowing ring */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.16,
              transition: 'opacity 0.55s ease',
            }}
          >
            <circle
              cx={cx}
              cy={cy}
              r={102}
              fill="none"
              stroke="url(#syGoldBeam)"
              strokeWidth="3"
              filter="url(#syGlow)"
            />
            <circle
              cx={cx}
              cy={cy - 102}
              r="9"
              fill="#ffffff"
              stroke="#d49b35"
              strokeWidth="2"
              filter="url(#syGlow)"
            />
            {showLabels && (
              <text
                x={cx}
                y={22}
                textAnchor="middle"
                fill="#fae09b"
                fontSize="12"
                fontWeight="700"
              >
                נעוץ סופן בתחילתן — כשלהבת קשורה בגחלת
              </text>
            )}
          </g>

          {/* Step 2: Ratzo VaShov pulsing rings & arrows */}
          <g
            style={{
              opacity: activeStep >= 2 ? 1 : 0.62,
              transition: 'opacity 0.55s ease',
            }}
          >
            <circle
              cx={cx}
              cy={cy}
              r={68}
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="1.8"
              strokeDasharray="6 4"
            />
            <path
              d="M 272 190 Q 320 144 368 190"
              fill="none"
              stroke="#fae09b"
              strokeWidth="2.2"
              filter="url(#syGlow)"
            />
            <path
              d="M 368 190 Q 320 236 272 190"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="2.2"
              filter="url(#syGlow)"
            />
            {showLabels && (
              <>
                <text x={cx} y={160} textAnchor="middle" fill="#fae09b" fontSize="11" fontWeight="700">
                  רצוא ↑
                </text>
                <text x={cx} y={228} textAnchor="middle" fill="#99f6e4" fontSize="11" fontWeight="700">
                  ↓ שוב למקום
                </text>
              </>
            )}
          </g>

          {/* Center Adon Yachid */}
          <circle
            cx={cx}
            cy={cy}
            r="26"
            fill="#102544"
            stroke="url(#syGoldBeam)"
            strokeWidth="2"
          />
          {showLabels && (
            <text
              x={cx}
              y={cy + 4}
              textAnchor="middle"
              fill="#ffffff"
              fontSize="11"
              fontWeight="700"
            >
              אדון יחיד
            </text>
          )}
        </g>
      );
    }

    /* =====================================================================
       CH 1 — MISHNA 9-12: 4 First Sefirot (Ruach -> Air -> Water -> Fire)
    ===================================================================== */
    case 'sy-ch1-elements': {
      const layers = [
        {
          y: 56,
          title: 'אחת: רוח אלקים חיים',
          sub: 'קול • רוח • דיבור',
          color: '#fae09b',
          fill: '#23324d',
          minStep: 0,
        },
        {
          y: 136,
          title: 'שתים: רוח מרוח (אוויר)',
          sub: 'בו חקוקות כ״ב אותיות יסוד',
          color: '#99f6e4',
          fill: '#133046',
          minStep: 1,
        },
        {
          y: 216,
          title: 'שלש: מים מרוח',
          sub: 'שורש הגמישות והחומר (תוהו ובוהו)',
          color: '#38bdf8',
          fill: '#0e2845',
          minStep: 1,
        },
        {
          y: 296,
          title: 'ארבע: אש ממים',
          sub: 'אור, צורה וכסא הכבוד',
          color: '#fb923c',
          fill: '#2b1e28',
          minStep: 2,
        },
      ];

      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {/* Vertical emanation beam */}
          <line
            x1="320"
            y1="56"
            x2="320"
            y2={activeStep === 0 ? 110 : activeStep === 1 ? 250 : 326}
            stroke="url(#syGoldBeam)"
            strokeWidth="3"
            filter="url(#syGlow)"
          />

          {layers.map((layer, idx) => {
            const active = activeStep >= layer.minStep;
            return (
              <g
                key={`el-${idx}`}
                style={{
                  opacity: active ? 1 : 0.16,
                  transition: 'opacity 0.5s ease',
                }}
              >
                <rect
                  x="130"
                  y={layer.y - 24}
                  width="380"
                  height="54"
                  rx="14"
                  fill={layer.fill}
                  stroke={layer.color}
                  strokeWidth={active ? '2' : '1'}
                  filter={active ? 'url(#syGlow)' : undefined}
                />
                {showLabels && (
                  <>
                    <text
                      x="320"
                      y={layer.y - 2}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="14"
                      fontWeight="700"
                    >
                      {layer.title}
                    </text>
                    <text
                      x="320"
                      y={layer.y + 17}
                      textAnchor="middle"
                      fill={layer.color}
                      fontSize="11"
                      fontWeight="600"
                    >
                      {layer.sub}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </g>
      );
    }

    /* =====================================================================
       CH 1 — MISHNA 13-14: 6 Directions of Space + YHV Permutations
    ===================================================================== */
    case 'sy-ch1-directions': {
      const cx = 320;
      const cy = 190;
      const dirs = [
        { x: 320, y: 50, name: 'מעלה', seal: 'י־ה־ו' },
        { x: 320, y: 330, name: 'מטה', seal: 'י־ו־ה' },
        { x: 520, y: 190, name: 'מזרח', seal: 'ה־י־ו' },
        { x: 120, y: 190, name: 'מערב', seal: 'ה־ו־י' },
        { x: 452, y: 108, name: 'דרום', seal: 'ו־י־ה' },
        { x: 188, y: 272, name: 'צפון', seal: 'ו־ה־י' },
      ];

      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {/* Step 1+: 3D Octahedron / 3 Axes */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.16,
              transition: 'opacity 0.5s ease',
            }}
          >
            {/* Outer octahedron wireframe */}
            <polygon
              points="320,50 520,190 320,330 120,190"
              fill="none"
              stroke="#2dd4bf"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
            <polygon
              points="320,50 452,108 320,330 188,272"
              fill="none"
              stroke="#fae09b"
              strokeOpacity="0.28"
              strokeWidth="1.1"
              strokeDasharray="4 4"
            />
            {/* Three main axes */}
            <line x1="320" y1="68" x2="320" y2="312" stroke="url(#syGoldBeam)" strokeWidth="2" />
            <line x1="142" y1="190" x2="498" y2="190" stroke="url(#syTurqBeam)" strokeWidth="2" />
            <line x1="204" y1="262" x2="436" y2="118" stroke="#99f6e4" strokeWidth="1.8" strokeDasharray="5 3" />
          </g>

          {/* Step 2: 6 Sealed Nodes */}
          {dirs.map((d, i) => (
            <g
              key={`dir-${i}`}
              style={{
                opacity: activeStep >= 2 ? 1 : activeStep >= 1 ? 0.55 : 0.14,
                transition: 'opacity 0.5s ease',
              }}
            >
              <rect
                x={d.x - 44}
                y={d.y - 22}
                width="88"
                height="44"
                rx="12"
                fill="#0c1d38"
                stroke={activeStep >= 2 ? '#fae09b' : '#2dd4bf'}
                strokeWidth="1.6"
                filter={activeStep >= 2 ? 'url(#syGlow)' : undefined}
              />
              {showLabels && (
                <>
                  <text
                    x={d.x}
                    y={d.y - 3}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="12"
                    fontWeight="700"
                  >
                    {d.name}
                  </text>
                  <text
                    x={d.x}
                    y={d.y + 14}
                    textAnchor="middle"
                    fill="#fae09b"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {activeStep >= 2 ? d.seal : '• • •'}
                  </text>
                </>
              )}
            </g>
          ))}

          {/* Center Core: י־ה־ו (Step 0+) */}
          <circle
            cx={cx}
            cy={cy}
            r="34"
            fill="#142d52"
            stroke="url(#syGoldBeam)"
            strokeWidth="2.4"
            filter="url(#syGlow)"
          />
          {showLabels && (
            <>
              <text x={cx} y={cy - 2} textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">
                י־ה־ו
              </text>
              <text x={cx} y={cy + 14} textAnchor="middle" fill="#fae09b" fontSize="10" fontWeight="600">
                6 צירופים
              </text>
            </>
          )}
        </g>
      );
    }

    /* =====================================================================
       CH 2 — MISHNA 1-2: 22 Letters (3 Imot, 7 Kefulot, 12 Peshutot)
    ===================================================================== */
    case 'sy-ch2-letters': {
      const cx = 320;
      const cy = 190;

      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {/* Outer ring: 12 Peshutot (Step 2) */}
          <g
            style={{
              opacity: activeStep >= 2 ? 1 : 0.14,
              transition: 'opacity 0.55s ease',
            }}
          >
            <circle
              cx={cx}
              cy={cy}
              r={144}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            {PESHUTOT_12.map((ch, i) => {
              const pt = polar(cx, cy, 144, i * 30);
              return (
                <g key={`p12-${i}`}>
                  <circle cx={pt.x} cy={pt.y} r="13" fill="#0d233f" stroke="#38bdf8" strokeWidth="1.4" />
                  {showLabels && (
                    <text x={pt.x} y={pt.y + 4} textAnchor="middle" fill="#bae6fd" fontSize="12" fontWeight="700">
                      {ch}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* Middle ring: 7 Kefulot (Step 1+) */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.16,
              transition: 'opacity 0.55s ease',
            }}
          >
            <circle
              cx={cx}
              cy={cy}
              r={94}
              fill="none"
              stroke="url(#syTurqBeam)"
              strokeWidth="1.8"
            />
            {KEFULOT_7.map((ch, i) => {
              const pt = polar(cx, cy, 94, (i * 360) / 7);
              return (
                <g key={`k7-${i}`}>
                  <circle cx={pt.x} cy={pt.y} r="14" fill="#0f2d3f" stroke="#2dd4bf" strokeWidth="1.6" />
                  {showLabels && (
                    <text x={pt.x} y={pt.y + 4} textAnchor="middle" fill="#99f6e4" fontSize="13" fontWeight="700">
                      {ch}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* Inner ring: 3 Imot (Step 0+) */}
          <circle
            cx={cx}
            cy={cy}
            r={46}
            fill="none"
            stroke="url(#syGoldBeam)"
            strokeWidth="2.2"
            filter="url(#syGlow)"
          />
          {IMOT_3.map((ch, i) => {
            const pt = polar(cx, cy, 46, i * 120);
            return (
              <g key={`im3-${i}`}>
                <circle cx={pt.x} cy={pt.y} r="15" fill="#232c45" stroke="#fae09b" strokeWidth="2" filter="url(#syGlow)" />
                {showLabels && (
                  <text x={pt.x} y={pt.y + 5} textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">
                    {ch}
                  </text>
                )}
              </g>
            );
          })}

          {/* Legend header */}
          {showLabels && (
            <>
              <text x="102" y="36" textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">
                3 אמות (אמ״ש)
              </text>
              <text x="320" y="24" textAnchor="middle" fill="#99f6e4" fontSize="12" fontWeight="700">
                7 כפולות (בג״ד כפר״ת)
              </text>
              <text x="538" y="36" textAnchor="middle" fill="#bae6fd" fontSize="12" fontWeight="700">
                12 פשוטות
              </text>
              <text x={cx} y={cy + 4} textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="800">
                22
              </text>
            </>
          )}
        </g>
      );
    }

    /* =====================================================================
       CH 2 — MISHNA 3: 5 Motzaot HaPeh (Throat -> Palate -> Tongue -> Teeth -> Lips)
    ===================================================================== */
    case 'sy-ch2-motzaot': {
      const stations = [
        { x: 540, title: 'גרון', letters: 'א ח ה ע', color: '#fae09b', minStep: 0 },
        { x: 430, title: 'חך', letters: 'ג י כ ק', color: '#f5d27a', minStep: 0 },
        { x: 320, title: 'לשון', letters: 'ד ט ל נ ת', color: '#2dd4bf', minStep: 1 },
        { x: 210, title: 'שיניים', letters: 'ז ס ש ר ץ', color: '#38bdf8', minStep: 1 },
        { x: 100, title: 'שפתיים', letters: 'ב ו מ ף', color: '#a78bfa', minStep: 2 },
      ];

      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {/* Sound wave flowing from right (internal) to left (external) */}
          <path
            d="M 596 190 Q 540 138 485 190 T 375 190 T 265 190 T 155 190 T 44 190"
            fill="none"
            stroke="url(#syTurqBeam)"
            strokeWidth="2.4"
            strokeOpacity="0.6"
            filter="url(#syGlow)"
          />

          {showLabels && (
            <text x="320" y="42" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="700">
              חמש מוצאות הפה — מן הפנים (גרון) אל החוץ (שפתיים)
            </text>
          )}

          {stations.map((st, idx) => {
            const active = activeStep >= st.minStep;
            return (
              <g
                key={`motza-${idx}`}
                style={{
                  opacity: active ? 1 : 0.18,
                  transition: 'opacity 0.5s ease',
                }}
              >
                <line
                  x1={st.x}
                  y1="110"
                  x2={st.x}
                  y2="270"
                  stroke={st.color}
                  strokeOpacity="0.3"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                />
                <circle
                  cx={st.x}
                  cy="190"
                  r="42"
                  fill="#0d1e38"
                  stroke={st.color}
                  strokeWidth={active ? '2.2' : '1.2'}
                  filter={active ? 'url(#syGlow)' : undefined}
                />
                {showLabels && (
                  <>
                    <text
                      x={st.x}
                      y="182"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="13"
                      fontWeight="700"
                    >
                      {st.title}
                    </text>
                    <text
                      x={st.x}
                      y="204"
                      textAnchor="middle"
                      fill={st.color}
                      fontSize="11"
                      fontWeight="700"
                    >
                      {st.letters}
                    </text>
                    <text
                      x={st.x}
                      y="296"
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="11"
                      fontWeight="600"
                    >
                      שער {idx + 1}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </g>
      );
    }

    /* =====================================================================
       CH 2 — MISHNA 4: Galgal 22 Letters & 231 (רל״א) Gates
    ===================================================================== */
    case 'sy-ch2-galgal': {
      const cx = 320;
      const cy = 190;
      const r = 136;
      const pts = Array.from({ length: 22 }, (_, i) =>
        polar(cx, cy, r, (i * 360) / 22)
      );

      // Build clean sample of chords (full web of 231 chords at low opacity for Step 1+)
      const chords: Array<{ x1: number; y1: number; x2: number; y2: number; hi: boolean }> = [];
      for (let i = 0; i < 22; i++) {
        for (let j = i + 1; j < 22; j++) {
          chords.push({
            x1: pts[i].x,
            y1: pts[i].y,
            x2: pts[j].x,
            y2: pts[j].y,
            hi: i === 0,
          });
        }
      }

      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {/* 231 Chords Web (Step 1+) */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.08,
              transition: 'opacity 0.6s ease',
            }}
          >
            {chords.map((c, idx) => (
              <line
                key={`ch-${idx}`}
                x1={c.x1}
                y1={c.y1}
                x2={c.x2}
                y2={c.y2}
                stroke={c.hi ? '#fae09b' : '#2dd4bf'}
                strokeOpacity={c.hi ? 0.55 : 0.14}
                strokeWidth={c.hi ? 1.1 : 0.6}
              />
            ))}
          </g>

          {/* Outer Circle */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="url(#syGoldBeam)"
            strokeWidth="1.8"
          />

          {/* 22 Letter Nodes */}
          {pts.map((pt, i) => (
            <g key={`g22-${i}`}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r="10"
                fill={i === 0 ? '#2b2513' : '#0b1b34'}
                stroke={i === 0 ? '#fae09b' : '#2dd4bf'}
                strokeWidth="1.3"
              />
              {showLabels && (
                <text
                  x={pt.x}
                  y={pt.y + 4}
                  textAnchor="middle"
                  fill={i === 0 ? '#fae09b' : '#e2e8f0'}
                  fontSize="10"
                  fontWeight="700"
                >
                  {HEBREW_22[i]}
                </text>
              )}
            </g>
          ))}

          {/* Step 2: Center Badge — Panim & Achor / 231 Gates */}
          <g
            style={{
              opacity: activeStep >= 2 ? 1 : 0.85,
              transition: 'opacity 0.5s ease',
            }}
          >
            <circle
              cx={cx}
              cy={cy}
              r="46"
              fill="#091529"
              fillOpacity="0.92"
              stroke="url(#syGoldBeam)"
              strokeWidth="2.2"
              filter="url(#syGlow)"
            />
            {showLabels && (
              <>
                <text x={cx} y={cy - 8} textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">
                  רל״א (231)
                </text>
                <text x={cx} y={cy + 10} textAnchor="middle" fill="#fae09b" fontSize="11" fontWeight="700">
                  {activeStep >= 2 ? 'פנים ואחור' : 'שערים'}
                </text>
                <text x={cx} y={cy + 26} textAnchor="middle" fill="#99f6e4" fontSize="10" fontWeight="600">
                  22×21÷2
                </text>
              </>
            )}
          </g>
        </g>
      );
    }

    /* =====================================================================
       CH 2 — MISHNA 5-6: Oneg vs Nega & Pillars from Unfathomable Air
    ===================================================================== */
    case 'sy-ch2-oneg': {
      const onegLetters = [
        { x: 470, ch: 'ע' },
        { x: 416, ch: 'נ' },
        { x: 362, ch: 'ג' },
      ];
      const negaLetters = [
        { x: 278, ch: 'נ' },
        { x: 224, ch: 'ג' },
        { x: 170, ch: 'ע' },
      ];

      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {/* Step 2: Pillars carved from air in background */}
          <g
            style={{
              opacity: activeStep >= 2 ? 1 : 0.1,
              transition: 'opacity 0.55s ease',
            }}
          >
            {[110, 215, 425, 530].map((px, i) => (
              <rect
                key={`pil-${i}`}
                x={px - 14}
                y="238"
                width="28"
                height="104"
                rx="6"
                fill="#102542"
                stroke="url(#syGoldBeam)"
                strokeOpacity="0.65"
                strokeWidth="1.4"
              />
            ))}
            <line
              x1="76"
              y1="342"
              x2="564"
              y2="342"
              stroke="url(#syTurqBeam)"
              strokeWidth="2"
            />
            {showLabels && (
              <text x="320" y="364" textAnchor="middle" fill="#99f6e4" fontSize="12" fontWeight="700">
                חצב עמודים גדולים מאוויר שאינו נתפס • 22 חפצים בגוף אחד
              </text>
            )}
          </g>

          {/* Step 0: Top shared pool */}
          {showLabels && (
            <text x="320" y="42" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="700">
              אותן שלוש אותיות (ע • נ • ג) — הסדר קובע הכל
            </text>
          )}

          {/* Oneg Card (Right) */}
          <g
            style={{
              opacity: activeStep >= 0 ? 1 : 0.3,
              transition: 'opacity 0.5s ease',
            }}
          >
            <rect
              x="334"
              y="72"
              width="164"
              height="132"
              rx="16"
              fill="#17283b"
              stroke="#fae09b"
              strokeWidth="2"
              filter="url(#syGlow)"
            />
            {onegLetters.map((item, i) => (
              <g key={`on-${i}`}>
                <circle
                  cx={item.x}
                  cy="126"
                  r="20"
                  fill={i === 0 ? '#3a2e12' : '#0f223b'}
                  stroke="#fae09b"
                  strokeWidth="1.8"
                />
                {showLabels && (
                  <text x={item.x} y="132" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">
                    {item.ch}
                  </text>
                )}
              </g>
            ))}
            {showLabels && (
              <text x="416" y="182" textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">
                עֹנֶג (טובה למעלה)
              </text>
            )}
          </g>

          {/* Nega Card (Left — Step 1+) */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.16,
              transition: 'opacity 0.5s ease',
            }}
          >
            <rect
              x="142"
              y="72"
              width="164"
              height="132"
              rx="16"
              fill="#221728"
              stroke="#f472b6"
              strokeWidth="1.8"
            />
            {negaLetters.map((item, i) => (
              <g key={`ng-${i}`}>
                <circle
                  cx={item.x}
                  cy="126"
                  r="20"
                  fill={i === 2 ? '#36192c' : '#1b1428'}
                  stroke="#f472b6"
                  strokeWidth="1.6"
                />
                {showLabels && (
                  <text x={item.x} y="132" textAnchor="middle" fill="#fce7f3" fontSize="16" fontWeight="800">
                    {item.ch}
                  </text>
                )}
              </g>
            ))}
            {showLabels && (
              <text x="224" y="182" textAnchor="middle" fill="#f9a8d4" fontSize="14" fontWeight="800">
                נֶגַע (רעה למטה)
              </text>
            )}
          </g>

          {/* Flip indicator between cards */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.2,
              transition: 'opacity 0.5s ease',
            }}
          >
            <circle cx="320" cy="138" r="14" fill="#0d1b33" stroke="#2dd4bf" strokeWidth="1.5" />
            {showLabels && (
              <text x="320" y="143" textAnchor="middle" fill="#99f6e4" fontSize="14" fontWeight="800">
                ⇄
              </text>
            )}
          </g>
        </g>
      );
    }

    default:
      return <rect width="640" height="380" fill="url(#syVoid)" />;
  }
};
