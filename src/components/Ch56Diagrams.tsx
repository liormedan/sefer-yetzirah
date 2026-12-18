import React from 'react';
import { VisualDiagramId } from '../data/types';

interface Ch56DiagramsProps {
  diagramId: VisualDiagramId;
  activeStep: number;
  showLabels: boolean;
}

const PESHUTOT_12 = [
  { letter: 'ה', sense: 'ראייה', month: 'ניסן', zodiac: 'טלה' },
  { letter: 'ו', sense: 'שמיעה', month: 'אייר', zodiac: 'שור' },
  { letter: 'ז', sense: 'ריח', month: 'סיון', zodiac: 'תאומים' },
  { letter: 'ח', sense: 'שיחה', month: 'תמוז', zodiac: 'סרטן' },
  { letter: 'ט', sense: 'לעיטה', month: 'אב', zodiac: 'אריה' },
  { letter: 'י', sense: 'תשמיש', month: 'אלול', zodiac: 'בתולה' },
  { letter: 'ל', sense: 'מעשה', month: 'תשרי', zodiac: 'מאזניים' },
  { letter: 'נ', sense: 'הילוך', month: 'חשוון', zodiac: 'עקרב' },
  { letter: 'ס', sense: 'רוגז', month: 'כסלו', zodiac: 'קשת' },
  { letter: 'ע', sense: 'שחוק', month: 'טבת', zodiac: 'גדי' },
  { letter: 'צ', sense: 'הרהור', month: 'שבט', zodiac: 'דלי' },
  { letter: 'ק', sense: 'שינה', month: 'אדר', zodiac: 'דגים' },
];

export const Ch56Diagrams: React.FC<Ch56DiagramsProps> = ({
  diagramId,
  activeStep,
  showLabels,
}) => {
  const s1 = activeStep >= 1;
  const s2 = activeStep >= 2;

  switch (diagramId) {
    case 'sy-ch5-senses': {
      const cx = 320;
      const cy = 198;
      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />
          {showLabels && (
            <text
              x={320}
              y={26}
              textAnchor="middle"
              fill="#fae09b"
              fontSize="14"
              fontWeight="700"
            >
              שתים־עשרה פשוטות ו־12 החושים ופעולות האדם
            </text>
          )}

          {/* Outer guide ring */}
          <circle
            cx={cx}
            cy={cy}
            r={104}
            fill="none"
            stroke="#2dd4bf"
            strokeOpacity={0.35}
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />

          {/* Spokes connecting to center in step 2 */}
          {PESHUTOT_12.map((item, i) => {
            const angle = (i * 30 - 90) * (Math.PI / 180);
            const lx = cx + Math.cos(angle) * 104;
            const ly = cy + Math.sin(angle) * 104;
            const tx = cx + Math.cos(angle) * 172;
            const ty = cy + Math.sin(angle) * 140;
            return (
              <g key={item.letter}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={lx}
                  y2={ly}
                  stroke={s2 ? 'url(#syTurqBeam)' : '#334155'}
                  strokeWidth={s2 ? 1.8 : 0.9}
                  strokeOpacity={s2 ? 0.85 : 0.35}
                  style={{ transition: 'all 0.55s ease' }}
                />
                <circle
                  cx={lx}
                  cy={ly}
                  r={15}
                  fill={s1 ? '#132542' : '#0f172a'}
                  stroke={s2 ? '#fae09b' : '#2dd4bf'}
                  strokeWidth={s2 ? 2 : 1.5}
                  filter={s2 ? 'url(#syGlow)' : undefined}
                  style={{ transition: 'all 0.55s ease' }}
                />
                <text
                  x={lx}
                  y={ly + 5}
                  textAnchor="middle"
                  fill="#fae09b"
                  fontSize="13"
                  fontWeight="700"
                >
                  {item.letter}
                </text>
                {showLabels && (
                  <g
                    opacity={s1 ? 1 : 0.18}
                    style={{ transition: 'opacity 0.55s ease' }}
                  >
                    <rect
                      x={tx - 28}
                      y={ty - 11}
                      width={56}
                      height={20}
                      rx={10}
                      fill="#0b172d"
                      stroke="#2dd4bf"
                      strokeOpacity={0.45}
                      strokeWidth={1}
                    />
                    <text
                      x={tx}
                      y={ty + 3}
                      textAnchor="middle"
                      fill="#ccfbf1"
                      fontSize="10.5"
                      fontWeight="600"
                    >
                      {item.sense}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Center consciousness hub */}
          <circle
            cx={cx}
            cy={cy}
            r={s2 ? 40 : 32}
            fill="#0b172d"
            stroke="url(#syGoldBeam)"
            strokeWidth={2.4}
            filter={s2 ? 'url(#syGlow)' : undefined}
            style={{ transition: 'all 0.55s ease' }}
          />
          {showLabels && (
            <g>
              <text
                x={cx}
                y={cy - 4}
                textAnchor="middle"
                fill="#fae09b"
                fontSize="12"
                fontWeight="700"
              >
                12 ערוצים
              </text>
              <text
                x={cx}
                y={cy + 13}
                textAnchor="middle"
                fill="#99f6e4"
                fontSize="10"
              >
                {s2 ? 'חוויה שלמה' : 'לב התודעה'}
              </text>
            </g>
          )}
        </g>
      );
    }

    case 'sy-ch5-diagonals': {
      // Isometric cube vertices around (320, 198)
      const cx = 320;
      const cy = 198;
      // Front square (shifted slightly down-left) & Back square (shifted up-right)
      const fTL = { x: 245, y: 150 };
      const fTR = { x: 355, y: 150 };
      const fBR = { x: 355, y: 260 };
      const fBL = { x: 245, y: 260 };
      const bTL = { x: 295, y: 105 };
      const bTR = { x: 405, y: 105 };
      const bBR = { x: 405, y: 215 };
      const bBL = { x: 295, y: 215 };

      const edges = [
        [fTL, fTR],
        [fTR, fBR],
        [fBR, fBL],
        [fBL, fTL],
        [bTL, bTR],
        [bTR, bBR],
        [bBR, bBL],
        [bBL, bTL],
        [fTL, bTL],
        [fTR, bTR],
        [fBR, bBR],
        [fBL, bBL],
      ];

      const rays = [
        { x: 145, y: 80 },
        { x: 495, y: 78 },
        { x: 520, y: 270 },
        { x: 135, y: 310 },
        { x: 320, y: 55 },
        { x: 320, y: 342 },
      ];

      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />
          {showLabels && (
            <text
              x={320}
              y={26}
              textAnchor="middle"
              fill="#fae09b"
              fontSize="14"
              fontWeight="700"
            >
              שנים־עשר גבולי אלכסון — ״מתרחבין עד עדי עד״
            </text>
          )}

          {/* Step 2: Infinite expansion rays */}
          {rays.map((r, idx) => (
            <line
              key={idx}
              x1={cx}
              y1={cy}
              x2={r.x}
              y2={r.y}
              stroke="url(#syGoldBeam)"
              strokeWidth={1.6}
              strokeDasharray="6 5"
              opacity={s2 ? 0.85 : 0}
              style={{ transition: 'opacity 0.6s ease' }}
            />
          ))}

          {/* Step 0: 6 cardinal axes */}
          <g stroke="#2dd4bf" strokeOpacity={0.5} strokeWidth={1.4}>
            <line x1={cx} y1={95} x2={cx} y2={295} />
            <line x1={205} y1={cy} x2={445} y2={cy} />
            <line x1={255} y1={245} x2={395} y2={135} />
          </g>

          {/* Step 1: 12 diagonal edges of the cube */}
          {edges.map(([a, b], i) => (
            <line
              key={i}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={s2 ? '#fae09b' : '#2dd4bf'}
              strokeWidth={s1 ? 2.4 : 0.6}
              strokeOpacity={s1 ? 0.92 : 0.15}
              filter={s2 ? 'url(#syGlow)' : undefined}
              style={{ transition: 'all 0.55s ease' }}
            />
          ))}

          {/* 8 cube corners */}
          {[fTL, fTR, fBR, fBL, bTL, bTR, bBR, bBL].map((p, idx) => (
            <circle
              key={idx}
              cx={p.x}
              cy={p.y}
              r={s1 ? 4.5 : 2.5}
              fill="#fae09b"
              opacity={s1 ? 1 : 0.25}
              style={{ transition: 'all 0.55s ease' }}
            />
          ))}

          {/* Center point */}
          <circle
            cx={cx}
            cy={cy}
            r={8}
            fill="#fae09b"
            filter="url(#syGlow)"
          />

          {/* 6 Cardinal Labels */}
          {showLabels && (
            <g fill="#ccfbf1" fontSize="11.5" fontWeight="700">
              <text x={320} y={76} textAnchor="middle">
                רום (מעלה)
              </text>
              <text x={320} y={322} textAnchor="middle">
                תחת (מטה)
              </text>
              <text x={492} y={196} textAnchor="middle">
                מזרח
              </text>
              <text x={156} y={196} textAnchor="middle">
                מערב
              </text>
              <text x={450} y={110} textAnchor="middle" fill="#fae09b" opacity={s1 ? 1 : 0.3}>
                מזרח־רום
              </text>
              <text x={182} y={272} textAnchor="middle" fill="#fae09b" opacity={s1 ? 1 : 0.3}>
                מערב־תחת
              </text>
              <text
                x={320}
                y={356}
                textAnchor="middle"
                fill="#fae09b"
                fontSize="12"
                opacity={s2 ? 1 : 0.45}
              >
                {s2
                  ? '12 מקצועות הקובייה מתרחבים כ״זרועות עולם״ עד עדי עד'
                  : '6 פאות המרחב + 12 גבולי אלכסון = שלד תלת־ממדי שלם'}
              </text>
            </g>
          )}
        </g>
      );
    }

    case 'sy-ch5-zodiac-months': {
      const cx = 320;
      const cy = 198;
      const seasons = [
        { label: 'אביב', x: 470, y: 72, color: '#34d399' },
        { label: 'קיץ', x: 470, y: 332, color: '#fbbf24' },
        { label: 'סתיו', x: 170, y: 332, color: '#fb923c' },
        { label: 'חורף', x: 170, y: 72, color: '#38bdf8' },
      ];
      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />
          {showLabels && (
            <text
              x={320}
              y={26}
              textAnchor="middle"
              fill="#fae09b"
              fontSize="14"
              fontWeight="700"
            >
              12 חודשי השנה (ניסן–אדר) ו־12 המזלות בעולם
            </text>
          )}

          {/* Concentric rings */}
          <circle
            cx={cx}
            cy={cy}
            r={92}
            fill="none"
            stroke="#2dd4bf"
            strokeWidth={1.6}
            strokeOpacity={0.55}
          />
          <circle
            cx={cx}
            cy={cy}
            r={142}
            fill="none"
            stroke="#fae09b"
            strokeWidth={1.4}
            strokeOpacity={s1 ? 0.6 : 0.15}
            style={{ transition: 'stroke-opacity 0.55s ease' }}
          />

          {/* 4 Season quadrant dividers in step 2 */}
          <g
            stroke="#fae09b"
            strokeOpacity={s2 ? 0.45 : 0.1}
            strokeDasharray="5 4"
            style={{ transition: 'stroke-opacity 0.55s ease' }}
          >
            <line x1={cx} y1={52} x2={cx} y2={344} />
            <line x1={174} y1={cy} x2={466} y2={cy} />
          </g>

          {/* 12 Months + Zodiacs */}
          {PESHUTOT_12.map((item, i) => {
            const angle = (i * 30 - 75) * (Math.PI / 180);
            const mx = cx + Math.cos(angle) * 92;
            const my = cy + Math.sin(angle) * 92;
            const zx = cx + Math.cos(angle) * 148;
            const zy = cy + Math.sin(angle) * 136;
            return (
              <g key={item.month}>
                <circle
                  cx={mx}
                  cy={my}
                  r={17}
                  fill="#0b172d"
                  stroke="#2dd4bf"
                  strokeWidth={1.4}
                />
                {showLabels && (
                  <text
                    x={mx}
                    y={my + 4}
                    textAnchor="middle"
                    fill="#ccfbf1"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    {item.month}
                  </text>
                )}
                {showLabels && (
                  <text
                    x={zx}
                    y={zy + 4}
                    textAnchor="middle"
                    fill="#fae09b"
                    fontSize="10"
                    fontWeight="600"
                    opacity={s1 ? 1 : 0.12}
                    style={{ transition: 'opacity 0.55s ease' }}
                  >
                    {item.zodiac}
                  </text>
                )}
              </g>
            );
          })}

          {/* 4 Seasons badges in step 2 */}
          {showLabels &&
            seasons.map((se) => (
              <g
                key={se.label}
                opacity={s2 ? 1 : 0}
                style={{ transition: 'opacity 0.6s ease' }}
              >
                <rect
                  x={se.x - 32}
                  y={se.y - 12}
                  width={64}
                  height={22}
                  rx={11}
                  fill="#0f172a"
                  stroke={se.color}
                  strokeWidth={1.4}
                />
                <text
                  x={se.x}
                  y={se.y + 3}
                  textAnchor="middle"
                  fill={se.color}
                  fontSize="11"
                  fontWeight="700"
                >
                  {se.label}
                </text>
              </g>
            ))}

          {/* Center hub */}
          <circle
            cx={cx}
            cy={cy}
            r={34}
            fill="#0b172d"
            stroke="url(#syGoldBeam)"
            strokeWidth={2}
            filter="url(#syGlow)"
          />
          {showLabels && (
            <g>
              <text
                x={cx}
                y={cy - 3}
                textAnchor="middle"
                fill="#fae09b"
                fontSize="12"
                fontWeight="700"
              >
                גלגל השנה
              </text>
              <text
                x={cx}
                y={cy + 13}
                textAnchor="middle"
                fill="#99f6e4"
                fontSize="10"
              >
                12 חודשים
              </text>
            </g>
          )}
        </g>
      );
    }

    case 'sy-ch5-organs-balance': {
      const cx = 320;
      const cy = 198;
      const imot = ['א', 'מ', 'ש'];
      const kefulot = ['ב', 'ג', 'ד', 'כ', 'פ', 'ר', 'ת'];
      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />
          {showLabels && (
            <text
              x={320}
              y={26}
              textAnchor="middle"
              fill="#fae09b"
              fontSize="14"
              fontWeight="700"
            >
              איזון 22 האותיות כשלם אחד: 3 + 7 + 12 = 22
            </text>
          )}

          {/* Ring 3: 12 Simple letters & organs */}
          <circle
            cx={cx}
            cy={cy}
            r={136}
            fill="none"
            stroke="#2dd4bf"
            strokeWidth={2}
            strokeOpacity={s2 ? 0.85 : 0.18}
            style={{ transition: 'stroke-opacity 0.55s ease' }}
          />
          {PESHUTOT_12.map((item, i) => {
            const a = (i * 30 - 90) * (Math.PI / 180);
            const x = cx + Math.cos(a) * 136;
            const y = cy + Math.sin(a) * 136;
            return (
              <g
                key={item.letter}
                opacity={s2 ? 1 : 0.15}
                style={{ transition: 'opacity 0.55s ease' }}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={13}
                  fill="#0b172d"
                  stroke="#2dd4bf"
                  strokeWidth={1.4}
                />
                <text
                  x={x}
                  y={y + 4}
                  textAnchor="middle"
                  fill="#ccfbf1"
                  fontSize="11.5"
                  fontWeight="700"
                >
                  {item.letter}
                </text>
              </g>
            );
          })}

          {/* Ring 2: 7 Double letters */}
          <circle
            cx={cx}
            cy={cy}
            r={88}
            fill="none"
            stroke="#fae09b"
            strokeWidth={1.8}
            strokeOpacity={s1 ? 0.85 : 0.2}
            style={{ transition: 'stroke-opacity 0.55s ease' }}
          />
          {kefulot.map((l, i) => {
            const a = (i * (360 / 7) - 90) * (Math.PI / 180);
            const x = cx + Math.cos(a) * 88;
            const y = cy + Math.sin(a) * 88;
            return (
              <g
                key={l}
                opacity={s1 ? 1 : 0.2}
                style={{ transition: 'opacity 0.55s ease' }}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={13}
                  fill="#132542"
                  stroke="#fae09b"
                  strokeWidth={1.5}
                />
                <text
                  x={x}
                  y={y + 4}
                  textAnchor="middle"
                  fill="#fae09b"
                  fontSize="12"
                  fontWeight="700"
                >
                  {l}
                </text>
              </g>
            );
          })}

          {/* Ring 1: 3 Mother letters */}
          <circle
            cx={cx}
            cy={cy}
            r={44}
            fill="#0b172d"
            stroke="url(#syGoldBeam)"
            strokeWidth={2.2}
            filter="url(#syGlow)"
          />
          {imot.map((l, i) => {
            const a = (i * 120 - 90) * (Math.PI / 180);
            const x = cx + Math.cos(a) * 24;
            const y = cy + Math.sin(a) * 24;
            return (
              <text
                key={l}
                x={x}
                y={y + 5}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="14"
                fontWeight="800"
              >
                {l}
              </text>
            );
          })}

          {/* Side Legend */}
          {showLabels && (
            <g>
              <text x={96} y={136} textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
                3 אמות (אמ״ש)
              </text>
              <text x={96} y={154} textAnchor="middle" fill="#94a3b8" fontSize="10.5">
                יסודות הליבה
              </text>

              <text
                x={96}
                y={202}
                textAnchor="middle"
                fill="#fae09b"
                fontSize="12"
                fontWeight="700"
                opacity={s1 ? 1 : 0.35}
              >
                7 כפולות
              </text>
              <text
                x={96}
                y={220}
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="10.5"
                opacity={s1 ? 1 : 0.35}
              >
                ימים ותמורות
              </text>

              <text
                x={96}
                y={268}
                textAnchor="middle"
                fill="#2dd4bf"
                fontSize="12"
                fontWeight="700"
                opacity={s2 ? 1 : 0.35}
              >
                12 פשוטות
              </text>
              <text
                x={96}
                y={286}
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="10.5"
                opacity={s2 ? 1 : 0.35}
              >
                12 מנהיגים בנפש
              </text>

              <text
                x={548}
                y={192}
                textAnchor="middle"
                fill="#fae09b"
                fontSize="16"
                fontWeight="800"
                opacity={s2 ? 1 : 0.3}
              >
                22
              </text>
              <text
                x={548}
                y={212}
                textAnchor="middle"
                fill="#ccfbf1"
                fontSize="11"
                opacity={s2 ? 1 : 0.3}
              >
                מערכת אחת שלמה
              </text>
            </g>
          )}
        </g>
      );
    }

    case 'sy-ch6-three-witnesses': {
      // Three overlapping Venn circles: Olam, Shana, Nefesh
      const cTop = { x: 320, y: 146, title: 'עולם', sub: 'מרחב וטבע', color: '#38bdf8' };
      const cRight = { x: 396, y: 244, title: 'שנה', sub: 'זמן ומחזור', color: '#fae09b' };
      const cLeft = { x: 244, y: 244, title: 'נפש', sub: 'אדם ותודעה', color: '#2dd4bf' };
      const circles = [cTop, cRight, cLeft];
      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />
          {showLabels && (
            <text
              x={320}
              y={26}
              textAnchor="middle"
              fill="#fae09b"
              fontSize="14"
              fontWeight="700"
            >
              עדים נאמנים: עולם, שנה ונפש (עש״ן)
            </text>
          )}

          {circles.map((c) => (
            <g key={c.title}>
              <circle
                cx={c.x}
                cy={c.y}
                r={86}
                fill={c.color}
                fillOpacity={0.1}
                stroke={c.color}
                strokeWidth={2.2}
                filter={s2 ? 'url(#syGlow)' : undefined}
              />
              {showLabels && (
                <g>
                  <text
                    x={c.x}
                    y={c.y === 146 ? c.y - 24 : c.y + 16}
                    textAnchor="middle"
                    fill={c.color}
                    fontSize="15"
                    fontWeight="800"
                  >
                    {c.title}
                  </text>
                  <text
                    x={c.x}
                    y={c.y === 146 ? c.y - 7 : c.y + 34}
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11"
                  >
                    {c.sub}
                  </text>
                  <text
                    x={c.x}
                    y={c.y === 146 ? c.y + 11 : c.y + 52}
                    textAnchor="middle"
                    fill="#fae09b"
                    fontSize="10.5"
                    fontWeight="700"
                    opacity={s1 ? 1 : 0}
                    style={{ transition: 'opacity 0.55s ease' }}
                  >
                    3 ← 7 ← 12
                  </text>
                </g>
              )}
            </g>
          ))}

          {/* Unity Center */}
          <circle
            cx={320}
            cy={208}
            r={s2 ? 26 : 14}
            fill="#0b172d"
            stroke="url(#syGoldBeam)"
            strokeWidth={2.4}
            filter="url(#syGlow)"
            style={{ transition: 'all 0.55s ease' }}
          />
          {showLabels && (
            <text
              x={320}
              y={213}
              textAnchor="middle"
              fill="#ffffff"
              fontSize={s2 ? '12' : '10'}
              fontWeight="800"
            >
              {s2 ? 'יוצר אחד' : 'אחד'}
            </text>
          )}
        </g>
      );
    }

    case 'sy-ch6-teli-galgal-lev': {
      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />
          {showLabels && (
            <text
              x={320}
              y={26}
              textAnchor="middle"
              fill="#fae09b"
              fontSize="14"
              fontWeight="700"
            >
              תלי בעולם, גלגל בשנה, לב בנפש
            </text>
          )}

          {/* Panel 1 (Right in RTL reading order): Teli */}
          <g opacity={1}>
            <rect
              x={436}
              y={66}
              width={176}
              height={254}
              rx={16}
              fill="#0b172d"
              stroke="#38bdf8"
              strokeWidth={activeStep === 0 ? 2.4 : 1.3}
              strokeOpacity={activeStep === 0 ? 1 : 0.45}
            />
            {/* Cosmic Axis */}
            <line
              x1={524}
              y1={108}
              x2={524}
              y2={236}
              stroke="url(#syGoldBeam)"
              strokeWidth={3}
              filter="url(#syGlow)"
            />
            <ellipse
              cx={524}
              cy={172}
              rx={52}
              ry={20}
              fill="none"
              stroke="#38bdf8"
              strokeWidth={1.6}
            />
            <circle cx={524} cy={172} r={9} fill="#fae09b" />
            {showLabels && (
              <g>
                <text x={524} y={94} textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="800">
                  תלי בעולם
                </text>
                <text x={524} y={268} textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">
                  כמלך על כסאו
                </text>
                <text x={524} y={288} textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
                  ציר יציב למרחב
                </text>
              </g>
            )}
          </g>

          {/* Panel 2 (Center): Galgal */}
          <g opacity={s1 ? 1 : 0.25} style={{ transition: 'opacity 0.55s ease' }}>
            <rect
              x={232}
              y={66}
              width={176}
              height={254}
              rx={16}
              fill="#0b172d"
              stroke="#fae09b"
              strokeWidth={activeStep === 1 ? 2.4 : 1.3}
              strokeOpacity={activeStep === 1 ? 1 : 0.45}
            />
            {/* Rotating Wheel */}
            <circle
              cx={320}
              cy={172}
              r={46}
              fill="none"
              stroke="url(#syGoldBeam)"
              strokeWidth={2.2}
              filter={s1 ? 'url(#syGlow)' : undefined}
            />
            <circle
              cx={320}
              cy={172}
              r={24}
              fill="none"
              stroke="#2dd4bf"
              strokeWidth={1.4}
              strokeDasharray="4 4"
            />
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={320}
                  y1={172}
                  x2={320 + Math.cos(rad) * 46}
                  y2={172 + Math.sin(rad) * 46}
                  stroke="#fae09b"
                  strokeOpacity={0.5}
                  strokeWidth={1.2}
                />
              );
            })}
            <circle cx={320} cy={172} r={7} fill="#fae09b" />
            {showLabels && (
              <g>
                <text x={320} y={94} textAnchor="middle" fill="#fae09b" fontSize="14" fontWeight="800">
                  גלגל בשנה
                </text>
                <text x={320} y={268} textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">
                  כמלך במדינה
                </text>
                <text x={320} y={288} textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
                  מחזור סובב בזמן
                </text>
              </g>
            )}
          </g>

          {/* Panel 3 (Left): Lev */}
          <g opacity={s2 ? 1 : 0.25} style={{ transition: 'opacity 0.55s ease' }}>
            <rect
              x={28}
              y={66}
              width={176}
              height={254}
              rx={16}
              fill="#0b172d"
              stroke="#2dd4bf"
              strokeWidth={activeStep === 2 ? 2.4 : 1.3}
              strokeOpacity={activeStep === 2 ? 1 : 0.45}
            />
            {/* Radiant Heart Pulse */}
            <circle
              cx={116}
              cy={172}
              r={46}
              fill="#2dd4bf"
              fillOpacity={0.1}
              stroke="#2dd4bf"
              strokeWidth={1.6}
              strokeDasharray="6 4"
            />
            <polygon
              points="116,136 146,172 116,208 86,172"
              fill="#0f2942"
              stroke="url(#syGoldBeam)"
              strokeWidth={2.2}
              filter={s2 ? 'url(#syGlow)' : undefined}
            />
            <circle cx={116} cy={172} r={9} fill="#2dd4bf" />
            {showLabels && (
              <g>
                <text x={116} y={94} textAnchor="middle" fill="#2dd4bf" fontSize="14" fontWeight="800">
                  לב בנפש
                </text>
                <text x={116} y={268} textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">
                  כמלך במלחמה
                </text>
                <text x={116} y={288} textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
                  בחירה וגבורת חיים
                </text>
              </g>
            )}
          </g>

          {showLabels && (
            <text x={320} y={356} textAnchor="middle" fill="#99f6e4" fontSize="11.5">
              בכל ממד יש נקודת מרכז אחת המנהיגה ומאחדת את כל חלקיו
            </text>
          )}
        </g>
      );
    }

    case 'sy-ch6-hierarchy-balance': {
      // 4 tiers: 1 -> 3 -> 7 -> 12
      const t1 = [{ x: 320, y: 74 }];
      const t3 = [220, 320, 420].map((x) => ({ x, y: 146 }));
      const t7 = [140, 200, 260, 320, 380, 440, 500].map((x) => ({ x, y: 222 }));
      const t12 = Array.from({ length: 12 }, (_, i) => ({
        x: 78 + i * 44,
        y: 298,
      }));

      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />
          {showLabels && (
            <text
              x={320}
              y={26}
              textAnchor="middle"
              fill="#fae09b"
              fontSize="14"
              fontWeight="700"
            >
              1 ← 3 ← 7 ← 12 — ״וכולן אדוקין זה בזה״
            </text>
          )}

          {/* Connecting energy lines (highlighted in step 2) */}
          <g
            stroke="url(#syGoldBeam)"
            strokeOpacity={s2 ? 0.65 : 0.16}
            strokeWidth={s2 ? 1.5 : 1}
            style={{ transition: 'all 0.55s ease' }}
          >
            {t3.map((p, i) => (
              <line key={`1-3-${i}`} x1={t1[0].x} y1={t1[0].y} x2={p.x} y2={p.y} />
            ))}
            {t7.map((p, i) => {
              const parent = t3[i < 2 ? 0 : i < 5 ? 1 : 2];
              return <line key={`3-7-${i}`} x1={parent.x} y1={parent.y} x2={p.x} y2={p.y} />;
            })}
            {t12.map((p, i) => {
              const parent = t7[Math.min(6, Math.floor((i * 7) / 12))];
              return <line key={`7-12-${i}`} x1={parent.x} y1={parent.y} x2={p.x} y2={p.y} />;
            })}
          </g>

          {/* Tier 1: One */}
          <circle
            cx={320}
            cy={74}
            r={22}
            fill="#132542"
            stroke="url(#syGoldBeam)"
            strokeWidth={2.5}
            filter="url(#syGlow)"
          />
          <text x={320} y={79} textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">
            1
          </text>
          {showLabels && (
            <text x={420} y={78} textAnchor="middle" fill="#fae09b" fontSize="11.5" fontWeight="700">
              אחד (מלך נאמן)
            </text>
          )}

          {/* Tier 2: Three */}
          {t3.map((p, i) => (
            <g key={i}>
              <circle
                cx={p.x}
                cy={p.y}
                r={15}
                fill="#0b172d"
                stroke={i === 1 ? '#fae09b' : '#38bdf8'}
                strokeWidth={2}
              />
              <text x={p.x} y={p.y + 4} textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">
                {i === 0 ? 'חובה' : i === 1 ? 'מכריע' : 'זכות'}
              </text>
            </g>
          ))}
          {showLabels && (
            <text x={548} y={150} textAnchor="middle" fill="#38bdf8" fontSize="11.5" fontWeight="700">
              3 אמות
            </text>
          )}

          {/* Tier 3: Seven */}
          <g opacity={s1 ? 1 : 0.2} style={{ transition: 'opacity 0.55s ease' }}>
            {t7.map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={i === 3 ? 13 : 10}
                fill="#0b172d"
                stroke={i === 3 ? '#fae09b' : '#2dd4bf'}
                strokeWidth={1.8}
              />
            ))}
            {showLabels && (
              <text x={576} y={226} textAnchor="middle" fill="#2dd4bf" fontSize="11.5" fontWeight="700">
                7 כפולות
              </text>
            )}
          </g>

          {/* Tier 4: Twelve */}
          <g opacity={s1 ? 1 : 0.2} style={{ transition: 'opacity 0.55s ease' }}>
            {t12.map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={8.5}
                fill="#0b172d"
                stroke={i % 2 === 0 ? '#fae09b' : '#2dd4bf'}
                strokeWidth={1.5}
              />
            ))}
            {showLabels && (
              <text x={320} y={336} textAnchor="middle" fill="#ccfbf1" fontSize="11.5" fontWeight="700">
                12 פשוטות באיזון ״זה לעומת זה״ — כולן אדוקין במקור האחד
              </text>
            )}
          </g>
        </g>
      );
    }

    case 'sy-ch6-abraham-covenant':
    default: {
      return (
        <g>
          <rect width="640" height="380" fill="url(#syVoid)" />
          {showLabels && (
            <text
              x={320}
              y={26}
              textAnchor="middle"
              fill="#fae09b"
              fontSize="14"
              fontWeight="700"
            >
              אברהם אבינו — גילוי אדון הכל וברית היחוד
            </text>
          )}

          {/* 32 subtle radial wisdom rays from top */}
          {Array.from({ length: 16 }, (_, i) => {
            const xEnd = 60 + i * 34.5;
            return (
              <line
                key={i}
                x1={320}
                y1={56}
                x2={xEnd}
                y2={336}
                stroke="#fae09b"
                strokeOpacity={s1 ? 0.14 : 0.05}
                strokeWidth={1}
                style={{ transition: 'stroke-opacity 0.6s ease' }}
              />
            );
          })}

          {/* Step 1: Beam of revelation from above */}
          <line
            x1={320}
            y1={64}
            x2={320}
            y2={204}
            stroke="url(#syGoldBeam)"
            strokeWidth={s1 ? 4 : 1.2}
            strokeOpacity={s1 ? 0.95 : 0.25}
            filter={s1 ? 'url(#syGlow)' : undefined}
            style={{ transition: 'all 0.55s ease' }}
          />

          {/* Top crown: Master of All */}
          <circle
            cx={320}
            cy={74}
            r={26}
            fill="#132542"
            stroke="url(#syGoldBeam)"
            strokeWidth={2.4}
            filter="url(#syGlow)"
          />
          {showLabels && (
            <text x={320} y={79} textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
              אדון הכל
            </text>
          )}

          {/* Step 2: Two intertwined covenants (Tongue & Action/Circumcision) */}
          <g opacity={s2 ? 1 : 0.22} style={{ transition: 'opacity 0.55s ease' }}>
            <circle
              cx={428}
              cy={222}
              r={72}
              fill="#2dd4bf"
              fillOpacity={0.1}
              stroke="#2dd4bf"
              strokeWidth={2.2}
            />
            <circle
              cx={212}
              cy={222}
              r={72}
              fill="#fae09b"
              fillOpacity={0.1}
              stroke="#fae09b"
              strokeWidth={2.2}
            />
            {showLabels && (
              <g>
                <text x={438} y={214} textAnchor="middle" fill="#99f6e4" fontSize="13.5" fontWeight="800">
                  ברית הלשון
                </text>
                <text x={438} y={234} textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
                  22 האותיות והדיבור
                </text>
                <text x={438} y={250} textAnchor="middle" fill="#cbd5e1" fontSize="10">
                  (בין עשר אצבעות ידיו)
                </text>

                <text x={202} y={214} textAnchor="middle" fill="#fae09b" fontSize="13.5" fontWeight="800">
                  ברית המעור
                </text>
                <text x={202} y={234} textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
                  המעשה, החיים והדורות
                </text>
                <text x={202} y={250} textAnchor="middle" fill="#cbd5e1" fontSize="10">
                  (בין עשר אצבעות רגליו)
                </text>
              </g>
            )}
          </g>

          {/* Center: Abraham's Contemplation */}
          <circle
            cx={320}
            cy={222}
            r={44}
            fill="#0b172d"
            stroke="url(#syGoldBeam)"
            strokeWidth={2.6}
            filter="url(#syGlow)"
          />
          {showLabels && (
            <g>
              <text x={320} y={216} textAnchor="middle" fill="#fae09b" fontSize="13" fontWeight="800">
                אברהם אבינו
              </text>
              <text x={320} y={234} textAnchor="middle" fill="#ccfbf1" fontSize="10.5">
                {s1 ? '״אברהם אוהבי״' : 'ל״ב נתיבות'}
              </text>
              <text x={320} y={346} textAnchor="middle" fill="#fae09b" fontSize="12" fontWeight="700">
                {s2
                  ? 'נעוץ סופו בתחילתו: התבוננות ← אהבה ← ברית בדיבור ובמעשה'
                  : 'הביט וראה והבין וחקר — ומצא את אחדות הבריאה'}
              </text>
            </g>
          )}
        </g>
      );
    }
  }
};
