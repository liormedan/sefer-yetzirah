import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Ch34DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

const FONT = 'Heebo, Assistant, sans-serif';

export const Ch34Diagrams: React.FC<Ch34DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  switch (diagramId) {
    /* =========================================================================
       CH 3 — UNIT 1: מאזני אמ״ש — כף זכות (מ׳), כף חובה (ש׳), לשון חוק (א׳)
    ========================================================================= */
    case 'sy-ch3-scales': {
      const tilt = activeStep === 0 ? -9 : 0;
      const rings = ['אמ״ש', 'אש״מ', 'מא״ש', 'מש״א', 'שא״מ', 'שמ״א'];
      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {/* Subtle sacred background halo */}
          <circle
            cx="320"
            cy="195"
            r="142"
            fill="none"
            stroke="#2dd4bf"
            strokeOpacity={activeStep >= 2 ? 0.25 : 0.08}
            strokeDasharray="4 6"
            style={{ transition: 'all 0.6s ease' }}
          />

          {/* Step 3: 6 rings around the balance */}
          {rings.map((label, idx) => {
            const angle = (-90 + idx * 60) * (Math.PI / 180);
            const rx = 320 + Math.cos(angle) * 235;
            const ry = 192 + Math.sin(angle) * 145;
            const visible = activeStep >= 2;
            return (
              <g
                key={label}
                style={{
                  opacity: visible ? 1 : 0,
                  transition: `opacity 0.5s ease ${idx * 70}ms`,
                }}
              >
                <circle
                  cx={rx}
                  cy={ry}
                  r="23"
                  fill="#0b1b34"
                  stroke="#f5c451"
                  strokeWidth="1.5"
                />
                {showLabels && (
                  <text
                    x={rx}
                    y={ry + 5}
                    textAnchor="middle"
                    fill="#fae09b"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily={FONT}
                  >
                    {label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Central Pillar (Alef / Lashon Chok) */}
          <line
            x1="320"
            y1="95"
            x2="320"
            y2="305"
            stroke={activeStep >= 1 ? 'url(#syTurqBeam)' : '#334155'}
            strokeWidth={activeStep >= 1 ? '5' : '3'}
            strokeLinecap="round"
            style={{ transition: 'all 0.5s ease' }}
          />
          <polygon
            points="275,318 365,318 345,302 295,302"
            fill="#172c4d"
            stroke="#2dd4bf"
            strokeOpacity={activeStep >= 1 ? 0.8 : 0.25}
            strokeWidth="1.5"
          />

          {/* Balance Beam Group */}
          <g
            transform={`rotate(${tilt} 320 148)`}
            style={{ transition: 'transform 0.7s ease' }}
          >
            <line
              x1="160"
              y1="148"
              x2="480"
              y2="148"
              stroke="url(#syGoldBeam)"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Right Pan (Mem - Water / Zechut) */}
            <line x1="480" y1="148" x2="455" y2="215" stroke="#99f6e4" strokeWidth="1.5" />
            <line x1="480" y1="148" x2="505" y2="215" stroke="#99f6e4" strokeWidth="1.5" />
            <path
              d="M435,215 Q480,252 525,215 Z"
              fill="#0d3b52"
              stroke="#38bdf8"
              strokeWidth="2"
              filter="url(#syGlow)"
            />
            <circle cx="480" cy="196" r="22" fill="#0c4a6e" stroke="#7dd3fc" strokeWidth="2" />
            {showLabels && (
              <>
                <text
                  x="480"
                  y="204"
                  textAnchor="middle"
                  fill="#e0f2fe"
                  fontSize="22"
                  fontWeight="800"
                  fontFamily={FONT}
                >
                  מ
                </text>
                <text
                  x="480"
                  y="265"
                  textAnchor="middle"
                  fill="#7dd3fc"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily={FONT}
                >
                  כף זכות • מים
                </text>
              </>
            )}

            {/* Left Pan (Shin - Fire / Chovah) */}
            <line x1="160" y1="148" x2="135" y2="215" stroke="#fde68a" strokeWidth="1.5" />
            <line x1="160" y1="148" x2="185" y2="215" stroke="#fde68a" strokeWidth="1.5" />
            <path
              d="M115,215 Q160,252 205,215 Z"
              fill="#4a1d11"
              stroke="#fb923c"
              strokeWidth="2"
              filter="url(#syGlow)"
            />
            <circle cx="160" cy="196" r="22" fill="#7c2d12" stroke="#fdba74" strokeWidth="2" />
            {showLabels && (
              <>
                <text
                  x="160"
                  y="204"
                  textAnchor="middle"
                  fill="#ffedd5"
                  fontSize="22"
                  fontWeight="800"
                  fontFamily={FONT}
                >
                  ש
                </text>
                <text
                  x="160"
                  y="265"
                  textAnchor="middle"
                  fill="#fdba74"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily={FONT}
                >
                  כף חובה • אש
                </text>
              </>
            )}
          </g>

          {/* Center Alef Medallion */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.3,
              transition: 'opacity 0.55s ease',
            }}
          >
            <circle
              cx="320"
              cy="148"
              r="30"
              fill="#0b2838"
              stroke="#2dd4bf"
              strokeWidth="2.5"
              filter={activeStep >= 1 ? 'url(#syGlow)' : undefined}
            />
            {showLabels && (
              <>
                <text
                  x="320"
                  y="157"
                  textAnchor="middle"
                  fill="#ccfbf1"
                  fontSize="26"
                  fontWeight="800"
                  fontFamily={FONT}
                >
                  א
                </text>
                <text
                  x="320"
                  y="346"
                  textAnchor="middle"
                  fill="#5eead4"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily={FONT}
                >
                  לשון חוק מכריע בינתיים (אוויר)
                </text>
              </>
            )}
          </g>

          {showLabels && (
            <text
              x="320"
              y="34"
              textAnchor="middle"
              fill="#fae09b"
              fontSize="16"
              fontWeight="700"
              fontFamily={FONT}
            >
              שלש אמות אמ״ש — מאזני הבריאה
            </text>
          )}
        </g>
      );
    }

    /* =========================================================================
       CH 3 — UNIT 2: שלש אמות בעולם — שמים מאש, ארץ ממים, אוויר מכריע בינתיים
    ========================================================================= */
    case 'sy-ch3-olam': {
      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {/* Top Band: Heavens from Fire (Shin) */}
          <g
            style={{
              opacity: 1,
              transition: 'opacity 0.5s ease',
            }}
          >
            <path
              d="M60,115 Q320,38 580,115 L580,132 Q320,62 60,132 Z"
              fill="#7c2d12"
              fillOpacity="0.65"
              stroke="#f59e0b"
              strokeWidth="2"
              filter="url(#syGlow)"
            />
            {/* Stars / Fire sparks */}
            {[150, 235, 320, 405, 490].map((cx, i) => (
              <circle
                key={cx}
                cx={cx}
                cy={i === 2 ? 78 : i === 1 || i === 3 ? 86 : 102}
                r={i === 2 ? 5 : 3}
                fill="#fde68a"
              />
            ))}
            {showLabels && (
              <text
                x="320"
                y="56"
                textAnchor="middle"
                fill="#fde68a"
                fontSize="16"
                fontWeight="700"
                fontFamily={FONT}
              >
                שמים מאש (ש׳) — אור ורקיע עליון
              </text>
            )}
          </g>

          {/* Bottom Band: Earth from Water (Mem) */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.2,
              transition: 'opacity 0.55s ease',
            }}
          >
            <path
              d="M60,268 Q320,238 580,268 L580,322 Q320,348 60,322 Z"
              fill="#0c4a6e"
              fillOpacity="0.72"
              stroke="#38bdf8"
              strokeWidth="2"
            />
            <path
              d="M90,292 Q205,278 320,292 T550,292"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="1.6"
              strokeDasharray="6 5"
            />
            {showLabels && (
              <text
                x="320"
                y="314"
                textAnchor="middle"
                fill="#bae6fd"
                fontSize="16"
                fontWeight="700"
                fontFamily={FONT}
              >
                ארץ ממים (מ׳) — יבשה, ימים ויציבות
              </text>
            )}
          </g>

          {/* Middle Band: Air mediating between (Alef) */}
          <g
            style={{
              opacity: activeStep >= 2 ? 1 : 0.14,
              transition: 'opacity 0.6s ease',
            }}
          >
            <rect
              x="76"
              y="148"
              width="488"
              height="84"
              rx="42"
              fill="#0d3b46"
              fillOpacity="0.58"
              stroke="url(#syTurqBeam)"
              strokeWidth="2.4"
              filter={activeStep >= 2 ? 'url(#syGlow)' : undefined}
            />
            <path
              d="M118,176 Q220,160 320,176 T522,176"
              fill="none"
              stroke="#99f6e4"
              strokeWidth="1.8"
            />
            <path
              d="M118,206 Q220,222 320,206 T522,206"
              fill="none"
              stroke="#5eead4"
              strokeWidth="1.8"
            />
            {/* Vertical mediating arrows */}
            <line
              x1="320"
              y1="112"
              x2="320"
              y2="146"
              stroke="#fae09b"
              strokeWidth="2"
              strokeDasharray="3 3"
            />
            <line
              x1="320"
              y1="234"
              x2="320"
              y2="262"
              stroke="#7dd3fc"
              strokeWidth="2"
              strokeDasharray="3 3"
            />

            {showLabels && (
              <text
                x="320"
                y="196"
                textAnchor="middle"
                fill="#ccfbf1"
                fontSize="17"
                fontWeight="800"
                fontFamily={FONT}
              >
                אוויר מרוח (א׳) — מכריע בינתיים
              </text>
            )}
          </g>

          {showLabels && (
            <text
              x="320"
              y="362"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="13"
              fontFamily={FONT}
            >
              שלוש קומות העולם: אש למעלה • אוויר באמצע • מים למטה
            </text>
          )}
        </g>
      );
    }

    /* =========================================================================
       CH 3 — UNIT 3: שלש אמות בשנה — חום, קור ורוויה (אביב/סתיו)
    ========================================================================= */
    case 'sy-ch3-shana': {
      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {/* Outer Season Ring */}
          <circle
            cx="320"
            cy="196"
            r="122"
            fill="none"
            stroke="#1e3a5f"
            strokeWidth="18"
          />

          {/* Summer Arc (Top — Fire / Heat) */}
          <path
            d="M234,110 A122,122 0 0,1 406,110"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="18"
            strokeLinecap="round"
            filter="url(#syGlow)"
          />
          <circle cx="320" cy="74" r="22" fill="#7c2d12" stroke="#fde68a" strokeWidth="2" />
          {showLabels && (
            <>
              <text
                x="320"
                y="81"
                textAnchor="middle"
                fill="#fef3c7"
                fontSize="18"
                fontWeight="800"
                fontFamily={FONT}
              >
                ש
              </text>
              <text
                x="320"
                y="34"
                textAnchor="middle"
                fill="#fde68a"
                fontSize="15"
                fontWeight="700"
                fontFamily={FONT}
              >
                חום הקיץ • מאש
              </text>
            </>
          )}

          {/* Winter Arc (Bottom — Water / Cold) */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.18,
              transition: 'opacity 0.55s ease',
            }}
          >
            <path
              d="M406,282 A122,122 0 0,1 234,282"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="18"
              strokeLinecap="round"
              filter={activeStep >= 1 ? 'url(#syGlow)' : undefined}
            />
            <circle cx="320" cy="318" r="22" fill="#0c4a6e" stroke="#7dd3fc" strokeWidth="2" />
            {showLabels && (
              <>
                <text
                  x="320"
                  y="325"
                  textAnchor="middle"
                  fill="#e0f2fe"
                  fontSize="18"
                  fontWeight="800"
                  fontFamily={FONT}
                >
                  מ
                </text>
                <text
                  x="320"
                  y="364"
                  textAnchor="middle"
                  fill="#7dd3fc"
                  fontSize="15"
                  fontWeight="700"
                  fontFamily={FONT}
                >
                  קור החורף • ממים
                </text>
              </>
            )}
          </g>

          {/* Spring & Autumn (Right & Left — Air / Revayah) */}
          <g
            style={{
              opacity: activeStep >= 2 ? 1 : 0.15,
              transition: 'opacity 0.6s ease',
            }}
          >
            <line
              x1="150"
              y1="196"
              x2="490"
              y2="196"
              stroke="url(#syTurqBeam)"
              strokeWidth="4"
              strokeDasharray="8 6"
            />
            {/* Right node: Spring */}
            <circle
              cx="442"
              cy="196"
              r="26"
              fill="#0d3b46"
              stroke="#2dd4bf"
              strokeWidth="2.5"
              filter={activeStep >= 2 ? 'url(#syGlow)' : undefined}
            />
            {/* Left node: Autumn */}
            <circle
              cx="198"
              cy="196"
              r="26"
              fill="#0d3b46"
              stroke="#2dd4bf"
              strokeWidth="2.5"
              filter={activeStep >= 2 ? 'url(#syGlow)' : undefined}
            />
            {/* Center Alef Hub */}
            <circle cx="320" cy="196" r="34" fill="#0b2838" stroke="#5eead4" strokeWidth="2.5" />

            {showLabels && (
              <>
                <text
                  x="442"
                  y="201"
                  textAnchor="middle"
                  fill="#ccfbf1"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily={FONT}
                >
                  אביב
                </text>
                <text
                  x="198"
                  y="201"
                  textAnchor="middle"
                  fill="#ccfbf1"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily={FONT}
                >
                  סתיו
                </text>
                <text
                  x="320"
                  y="194"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="20"
                  fontWeight="800"
                  fontFamily={FONT}
                >
                  א
                </text>
                <text
                  x="320"
                  y="214"
                  textAnchor="middle"
                  fill="#5eead4"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily={FONT}
                >
                  רוויה
                </text>
                <text
                  x="546"
                  y="200"
                  textAnchor="middle"
                  fill="#99f6e4"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily={FONT}
                >
                  איזון באוויר
                </text>
                <text
                  x="94"
                  y="200"
                  textAnchor="middle"
                  fill="#99f6e4"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily={FONT}
                >
                  מעבר הדרגתי
                </text>
              </>
            )}
          </g>
        </g>
      );
    }

    /* =========================================================================
       CH 3 — UNIT 4: שלש אמות בנפש — ראש, בטן וגוויה + 6 חותמות
    ========================================================================= */
    case 'sy-ch3-nefesh': {
      const seals = [
        { text: 'אמ״ש', x: 112, y: 105 },
        { text: 'אש״מ', x: 112, y: 195 },
        { text: 'מא״ש', x: 112, y: 285 },
        { text: 'מש״א', x: 528, y: 105 },
        { text: 'שא״מ', x: 528, y: 195 },
        { text: 'שמ״א', x: 528, y: 285 },
      ];
      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {/* Abstract Luminous Human Axis */}
          <line
            x1="320"
            y1="86"
            x2="320"
            y2="302"
            stroke="#334155"
            strokeWidth="3"
          />

          {/* Head — Fire (Shin) */}
          <circle
            cx="320"
            cy="92"
            r="34"
            fill="#7c2d12"
            fillOpacity="0.85"
            stroke="#f59e0b"
            strokeWidth="2.5"
            filter="url(#syGlow)"
          />
          {showLabels && (
            <>
              <text
                x="320"
                y="90"
                textAnchor="middle"
                fill="#fef3c7"
                fontSize="19"
                fontWeight="800"
                fontFamily={FONT}
              >
                ראש (ש׳)
              </text>
              <text
                x="320"
                y="110"
                textAnchor="middle"
                fill="#fdba74"
                fontSize="12"
                fontFamily={FONT}
              >
                אש • שכל
              </text>
            </>
          )}

          {/* Belly — Water (Mem) */}
          <circle
            cx="320"
            cy="288"
            r="36"
            fill="#0c4a6e"
            fillOpacity="0.85"
            stroke="#38bdf8"
            strokeWidth="2.5"
            filter="url(#syGlow)"
          />
          {showLabels && (
            <>
              <text
                x="320"
                y="286"
                textAnchor="middle"
                fill="#e0f2fe"
                fontSize="19"
                fontWeight="800"
                fontFamily={FONT}
              >
                בטן (מ׳)
              </text>
              <text
                x="320"
                y="306"
                textAnchor="middle"
                fill="#7dd3fc"
                fontSize="12"
                fontFamily={FONT}
              >
                מים • הזנה
              </text>
            </>
          )}

          {/* Chest / Torso (Geviyah) — Air (Alef) */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.18,
              transition: 'opacity 0.55s ease',
            }}
          >
            <ellipse
              cx="320"
              cy="190"
              rx="66"
              ry="42"
              fill="#0d3b46"
              fillOpacity="0.88"
              stroke="url(#syTurqBeam)"
              strokeWidth="3"
              filter={activeStep >= 1 ? 'url(#syGlow)' : undefined}
            />
            {showLabels && (
              <>
                <text
                  x="320"
                  y="186"
                  textAnchor="middle"
                  fill="#ccfbf1"
                  fontSize="19"
                  fontWeight="800"
                  fontFamily={FONT}
                >
                  גוויה / חזה (א׳)
                </text>
                <text
                  x="320"
                  y="207"
                  textAnchor="middle"
                  fill="#5eead4"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily={FONT}
                >
                  אוויר ונשימה • מכריע בינתיים
                </text>
              </>
            )}
          </g>

          {/* 6 Seals of AMSh */}
          {seals.map((s, idx) => (
            <g
              key={s.text}
              style={{
                opacity: activeStep >= 2 ? 1 : 0,
                transition: `opacity 0.45s ease ${idx * 70}ms`,
              }}
            >
              <line
                x1={s.x < 320 ? s.x + 42 : s.x - 42}
                y1={s.y}
                x2={s.x < 320 ? 250 : 390}
                y2="190"
                stroke="#f5c451"
                strokeOpacity="0.35"
                strokeDasharray="4 4"
              />
              <rect
                x={s.x - 42}
                y={s.y - 20}
                width="84"
                height="40"
                rx="12"
                fill="#0b1b34"
                stroke="#f5c451"
                strokeWidth="1.6"
              />
              {showLabels && (
                <text
                  x={s.x}
                  y={s.y + 5}
                  textAnchor="middle"
                  fill="#fae09b"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily={FONT}
                >
                  {s.text}
                </text>
              )}
            </g>
          ))}

          {showLabels && (
            <text
              x="320"
              y="32"
              textAnchor="middle"
              fill="#fae09b"
              fontSize="15"
              fontWeight="700"
              fontFamily={FONT}
            >
              שלש אמות בנפש — האדם כעולם קטן ושש טבעות החותם
            </text>
          )}
        </g>
      );
    }

    /* =========================================================================
       CH 4 — UNIT 1: שבע כפולות בג״ד כפר״ת ושבע התמורות
    ========================================================================= */
    case 'sy-ch4-temurot': {
      const items = [
        { letter: 'ב', good: 'חכמה', opposite: 'איוולת' },
        { letter: 'ג', good: 'עושר', opposite: 'עוני' },
        { letter: 'ד', good: 'זרע', opposite: 'שממה' },
        { letter: 'כ', good: 'חיים', opposite: 'מוות' },
        { letter: 'פ', good: 'ממשלה', opposite: 'עבדות' },
        { letter: 'ר', good: 'שלום', opposite: 'מלחמה' },
        { letter: 'ת', good: 'חן', opposite: 'כיעור' },
      ];
      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {showLabels && (
            <text
              x="320"
              y="34"
              textAnchor="middle"
              fill="#fae09b"
              fontSize="16"
              fontWeight="700"
              fontFamily={FONT}
            >
              שבע כפולות בג״ד כפר״ת — ברכה מול תמורה
            </text>
          )}

          {/* Central divider line */}
          <line
            x1="44"
            y1="190"
            x2="596"
            y2="190"
            stroke="#2dd4bf"
            strokeOpacity="0.35"
            strokeWidth="2"
          />

          {items.map((item, idx) => {
            // RTL visual order: Bet on right (idx 0 -> x=554) to Tav on left (idx 6 -> x=86)
            const x = 554 - idx * 78;
            return (
              <g key={item.letter}>
                {/* Vertical connector */}
                <line
                  x1={x}
                  y1="106"
                  x2={x}
                  y2="274"
                  stroke={activeStep >= 2 ? '#475569' : '#1e293b'}
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />

                {/* Top: Blessing pill */}
                <g
                  style={{
                    opacity: activeStep >= 1 ? 1 : 0.14,
                    transition: `opacity 0.45s ease ${idx * 55}ms`,
                  }}
                >
                  <rect
                    x={x - 32}
                    y="76"
                    width="64"
                    height="36"
                    rx="10"
                    fill="#1e293b"
                    stroke="#f5c451"
                    strokeWidth="1.6"
                  />
                  {showLabels && (
                    <text
                      x={x}
                      y="99"
                      textAnchor="middle"
                      fill="#fef3c7"
                      fontSize="13"
                      fontWeight="700"
                      fontFamily={FONT}
                    >
                      {item.good}
                    </text>
                  )}
                </g>

                {/* Middle: Double Letter Circle */}
                <circle
                  cx={x}
                  cy="190"
                  r="24"
                  fill="#0b2838"
                  stroke="#2dd4bf"
                  strokeWidth="2.2"
                  filter="url(#syGlow)"
                />
                {/* Dagesh dot symbolizing double pronunciation */}
                <circle cx={x} cy="190" r="2.5" fill="#f5c451" opacity="0.7" />
                {showLabels && (
                  <text
                    x={x}
                    y="198"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="21"
                    fontWeight="800"
                    fontFamily={FONT}
                  >
                    {item.letter}
                  </text>
                )}

                {/* Bottom: Opposite / Temurah pill */}
                <g
                  style={{
                    opacity: activeStep >= 2 ? 1 : 0.12,
                    transition: `opacity 0.45s ease ${idx * 55}ms`,
                  }}
                >
                  <rect
                    x={x - 32}
                    y="268"
                    width="64"
                    height="36"
                    rx="10"
                    fill="#111827"
                    stroke="#64748b"
                    strokeWidth="1.4"
                  />
                  {showLabels && (
                    <text
                      x={x}
                      y="291"
                      textAnchor="middle"
                      fill="#cbd5e1"
                      fontSize="13"
                      fontWeight="600"
                      fontFamily={FONT}
                    >
                      {item.opposite}
                    </text>
                  )}
                </g>
              </g>
            );
          })}

          {showLabels && (
            <>
              <text
                x="320"
                y="60"
                textAnchor="middle"
                fill="#f5c451"
                fontSize="12"
                fontWeight="700"
                fontFamily={FONT}
              >
                צד הברכה (אור)
              </text>
              <text
                x="320"
                y="340"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="12"
                fontWeight="600"
                fontFamily={FONT}
              >
                צד התמורה (ניגוד ובחירה)
              </text>
            </>
          )}
        </g>
      );
    }

    /* =========================================================================
       CH 4 — UNIT 2: שש קצוות המרחב והיכל הקודש המכוון באמצע
    ========================================================================= */
    case 'sy-ch4-heichal': {
      const dirs = [
        { label: 'מעלה', x: 320, y: 66 },
        { label: 'מטה', x: 320, y: 318 },
        { label: 'מזרח', x: 520, y: 192 },
        { label: 'מערב', x: 120, y: 192 },
        { label: 'צפון', x: 452, y: 112 },
        { label: 'דרום', x: 188, y: 272 },
      ];
      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {/* 3 Spatial Axes */}
          <line x1="320" y1="66" x2="320" y2="318" stroke="#2dd4bf" strokeWidth="2.2" strokeOpacity="0.65" />
          <line x1="120" y1="192" x2="520" y2="192" stroke="#2dd4bf" strokeWidth="2.2" strokeOpacity="0.65" />
          <line x1="188" y1="272" x2="452" y2="112" stroke="#2dd4bf" strokeWidth="2.2" strokeOpacity="0.65" />

          {/* Step 3: Supporting beams from center to all 6 */}
          <g
            style={{
              opacity: activeStep >= 2 ? 0.9 : 0,
              transition: 'opacity 0.6s ease',
            }}
          >
            <polygon
              points="320,66 452,112 520,192 320,318 188,272 120,192"
              fill="#2dd4bf"
              fillOpacity="0.08"
              stroke="#fae09b"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
          </g>

          {/* 6 Direction Nodes */}
          {dirs.map((d) => (
            <g key={d.label}>
              <circle
                cx={d.x}
                cy={d.y}
                r="24"
                fill="#0b1f3a"
                stroke="#38bdf8"
                strokeWidth="2"
              />
              {showLabels && (
                <text
                  x={d.x}
                  y={d.y + 5}
                  textAnchor="middle"
                  fill="#e0f2fe"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily={FONT}
                >
                  {d.label}
                </text>
              )}
            </g>
          ))}

          {/* 7th Point: Heichal HaKodesh in Center */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.2,
              transition: 'all 0.6s ease',
            }}
          >
            <circle
              cx="320"
              cy="192"
              r={activeStep >= 2 ? 52 : 42}
              fill="#3d2b0a"
              fillOpacity="0.92"
              stroke="url(#syGoldBeam)"
              strokeWidth="3.5"
              filter="url(#syGlow)"
              style={{ transition: 'r 0.5s ease' }}
            />
            {showLabels && (
              <>
                <text
                  x="320"
                  y="188"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="15"
                  fontWeight="800"
                  fontFamily={FONT}
                >
                  היכל הקודש
                </text>
                <text
                  x="320"
                  y="208"
                  textAnchor="middle"
                  fill="#fae09b"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily={FONT}
                >
                  נושא את כולם
                </text>
              </>
            )}
          </g>

          {showLabels && (
            <text
              x="320"
              y="28"
              textAnchor="middle"
              fill="#fae09b"
              fontSize="15"
              fontWeight="700"
              fontFamily={FONT}
            >
              שש קצוות + נקודה שביעית מרכזית (6 + 1 = 7)
            </text>
          )}
        </g>
      );
    }

    /* =========================================================================
       CH 4 — UNIT 3: 7 כוכבים בעולם, 7 ימים בשנה, 7 שערים בנפש
    ========================================================================= */
    case 'sy-ch4-cosmos': {
      const planets = ['שבתאי', 'צדק', 'מאדים', 'חמה', 'נוגה', 'כוכב', 'לבנה'];
      const days = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'שבת'];
      const gates = [
        { label: 'עין', x: 96, y: 158 },
        { label: 'עין', x: 148, y: 158 },
        { label: 'אוזן', x: 64, y: 192 },
        { label: 'אוזן', x: 180, y: 192 },
        { label: 'נחיר', x: 105, y: 204 },
        { label: 'נחיר', x: 139, y: 204 },
        { label: 'פה', x: 122, y: 244 },
      ];
      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {showLabels && (
            <text
              x="320"
              y="32"
              textAnchor="middle"
              fill="#fae09b"
              fontSize="16"
              fontWeight="700"
              fontFamily={FONT}
            >
              רשת השביעייה: עולם • שנה • נפש
            </text>
          )}

          {/* Panel 1 (Right): 7 Planets — Olam */}
          <g style={{ opacity: 1, transition: 'opacity 0.5s ease' }}>
            <rect
              x="436"
              y="56"
              width="180"
              height="292"
              rx="18"
              fill="#0b1b34"
              stroke="#f5c451"
              strokeOpacity="0.6"
              strokeWidth="1.6"
            />
            {showLabels && (
              <text
                x="526"
                y="84"
                textAnchor="middle"
                fill="#fae09b"
                fontSize="15"
                fontWeight="800"
                fontFamily={FONT}
              >
                7 כוכבים (עולם)
              </text>
            )}
            <circle cx="526" cy="210" r="64" fill="none" stroke="#f5c451" strokeOpacity="0.35" strokeDasharray="3 4" />
            {planets.map((p, idx) => {
              const ang = (-90 + idx * (360 / 7)) * (Math.PI / 180);
              const px = 526 + Math.cos(ang) * 64;
              const py = 210 + Math.sin(ang) * 64;
              return (
                <g key={p}>
                  <circle cx={px} cy={py} r="16" fill="#2c2109" stroke="#f5c451" strokeWidth="1.5" />
                  {showLabels && (
                    <text
                      x={px}
                      y={py + 4}
                      textAnchor="middle"
                      fill="#fef3c7"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily={FONT}
                    >
                      {p}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* Panel 2 (Center): 7 Days — Shana */}
          <g
            style={{
              opacity: activeStep >= 1 ? 1 : 0.18,
              transition: 'opacity 0.55s ease',
            }}
          >
            <rect
              x="230"
              y="56"
              width="180"
              height="292"
              rx="18"
              fill="#0b1b34"
              stroke="#2dd4bf"
              strokeOpacity="0.7"
              strokeWidth="1.6"
            />
            {showLabels && (
              <text
                x="320"
                y="84"
                textAnchor="middle"
                fill="#5eead4"
                fontSize="15"
                fontWeight="800"
                fontFamily={FONT}
              >
                7 ימים (שנה)
              </text>
            )}
            {days.map((d, idx) => {
              const dy = 114 + idx * 34;
              const isShabbat = idx === 6;
              return (
                <g key={d}>
                  <rect
                    x="258"
                    y={dy - 12}
                    width="124"
                    height="26"
                    rx="13"
                    fill={isShabbat ? '#3d2b0a' : '#0f2942'}
                    stroke={isShabbat ? '#f5c451' : '#2dd4bf'}
                    strokeWidth={isShabbat ? '2' : '1.2'}
                  />
                  {showLabels && (
                    <text
                      x="320"
                      y={dy + 5}
                      textAnchor="middle"
                      fill={isShabbat ? '#fef3c7' : '#ccfbf1'}
                      fontSize="12"
                      fontWeight="700"
                      fontFamily={FONT}
                    >
                      {isShabbat ? 'יום השבת (7)' : `יום ${d}`}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* Panel 3 (Left): 7 Gates — Nefesh */}
          <g
            style={{
              opacity: activeStep >= 2 ? 1 : 0.18,
              transition: 'opacity 0.55s ease',
            }}
          >
            <rect
              x="24"
              y="56"
              width="180"
              height="292"
              rx="18"
              fill="#0b1b34"
              stroke="#38bdf8"
              strokeOpacity="0.7"
              strokeWidth="1.6"
            />
            {showLabels && (
              <text
                x="114"
                y="84"
                textAnchor="middle"
                fill="#7dd3fc"
                fontSize="15"
                fontWeight="800"
                fontFamily={FONT}
              >
                7 שערים (נפש)
              </text>
            )}
            {/* Stylized face oval */}
            <ellipse
              cx="122"
              cy="198"
              rx="52"
              ry="74"
              fill="#0c2640"
              stroke="#38bdf8"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            {gates.map((g, idx) => (
              <g key={`${g.label}-${idx}`}>
                <circle
                  cx={g.x}
                  cy={g.y}
                  r={g.label === 'פה' ? 16 : 14}
                  fill="#0b3b52"
                  stroke={g.label === 'פה' ? '#f5c451' : '#7dd3fc'}
                  strokeWidth="1.6"
                />
                {showLabels && (
                  <text
                    x={g.x}
                    y={g.y + 4}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily={FONT}
                  >
                    {g.label}
                  </text>
                )}
              </g>
            ))}
            {showLabels && (
              <text
                x="114"
                y="314"
                textAnchor="middle"
                fill="#bae6fd"
                fontSize="11"
                fontFamily={FONT}
              >
                2 עיניים • 2 אוזניים • 2 נחיריים • פה
              </text>
            )}
          </g>
        </g>
      );
    }

    /* =========================================================================
       CH 4 — UNIT 4: חוק העצרת — שתי אבנים בונות שני בתים (2! .. 7! = 5,040)
    ========================================================================= */
    case 'sy-ch4-factorial': {
      const bars = [
        { stones: '2 אבנים', value: '2', h: 24, stepMin: 0 },
        { stones: '3 אבנים', value: '6', h: 40, stepMin: 0 },
        { stones: '4 אבנים', value: '24', h: 66, stepMin: 0 },
        { stones: '5 אבנים', value: '120', h: 108, stepMin: 1 },
        { stones: '6 אבנים', value: '720', h: 162, stepMin: 1 },
        { stones: '7 אבנים', value: '5,040', h: 224, stepMin: 2 },
      ];
      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />

          {showLabels && (
            <text
              x="320"
              y="34"
              textAnchor="middle"
              fill="#fae09b"
              fontSize="16"
              fontWeight="700"
              fontFamily={FONT}
            >
              חוק העצרת (!n): מאבנים (אותיות) לבתים (צירופים)
            </text>
          )}

          {/* Baseline */}
          <line x1="56" y1="308" x2="584" y2="308" stroke="#334155" strokeWidth="2" />

          {/* Growth Bars (RTL: 2 stones on right -> 7 stones on left) */}
          {bars.map((b, idx) => {
            const x = 534 - idx * 86;
            const visible = activeStep >= b.stepMin;
            const isPeak = idx === 5;
            const barTop = 308 - (visible ? b.h : 6);
            return (
              <g key={b.stones}>
                <rect
                  x={x - 28}
                  y={barTop}
                  width="56"
                  height={visible ? b.h : 6}
                  rx="8"
                  fill={isPeak ? 'url(#syGoldBeam)' : 'url(#syTurqBeam)'}
                  fillOpacity={visible ? 0.9 : 0.15}
                  filter={isPeak && visible ? 'url(#syGlow)' : undefined}
                  style={{ transition: 'all 0.6s ease' }}
                />
                {showLabels && visible && (
                  <text
                    x={x}
                    y={barTop - 10}
                    textAnchor="middle"
                    fill={isPeak ? '#fef3c7' : '#ccfbf1'}
                    fontSize={isPeak ? '16' : '14'}
                    fontWeight="800"
                    fontFamily={FONT}
                  >
                    {b.value}
                  </text>
                )}
                {showLabels && (
                  <text
                    x={x}
                    y="330"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily={FONT}
                  >
                    {b.stones}
                  </text>
                )}
              </g>
            );
          })}

          {showLabels && (
            <text
              x="320"
              y="360"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="12"
              fontFamily={FONT}
            >
              מכאן ואילך צא וחשוב מה שאין הפה יכול לדבר ואין האוזן יכולה לשמוע
            </text>
          )}
        </g>
      );
    }

    default:
      return <rect width="640" height="380" fill="url(#syVoid)" />;
  }
};
