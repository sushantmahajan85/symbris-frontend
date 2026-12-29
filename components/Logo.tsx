// Symbris Global logo. uid keeps the gradient ids unique when it is used twice.
const GAP = '#0D0818';
const S = 'M80.5 51 C77 47 72 45.3 66.5 45.3 C58.5 45.3 53.3 49.6 53.3 55.6 C53.3 62 58.6 64.4 66.5 66 C74.6 67.7 80 70.2 80 76.6 C80 82.9 74.6 86.8 66.5 86.8 C60.4 86.8 55 84.7 51.2 80.4';
const G = 'M118.1 70.2 A20.8 20.8 0 1 0 121.7 85.5 L105 85.5';
const DOTS = [[91, 17.5, 2.7], [98.2, 16, 1.6], [103.6, 14, 1.25], [110.6, 12.2, 1]];
const FONT = { fontFamily: "var(--font-display), 'Segoe UI', Arial, sans-serif" };

export function Logo({ uid, animate = false }: { uid: string; animate?: boolean }) {
  const id = (n: string) => `${n}-${uid}`;
  const url = (n: string) => `url(#${id(n)})`;
  return (
    <svg viewBox="22 6 136 146" className={`h-full w-full${animate ? ' sg-anim' : ''}`} role="img" aria-label="Symbris Global logo">
      <defs>
        <linearGradient id={id('gd')} gradientUnits="userSpaceOnUse" x1="28" y1="110" x2="120" y2="18"><stop offset="0" stopColor="#F59E0B" /><stop offset="1" stopColor="#FCD34D" /></linearGradient>
        <linearGradient id={id('pp')} gradientUnits="userSpaceOnUse" x1="80" y1="20" x2="135" y2="55"><stop offset="0" stopColor="#C4B5FD" /><stop offset="1" stopColor="#7C3AED" /></linearGradient>
        <linearGradient id={id('ss')} gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="95"><stop offset="0" stopColor="#DDD6FE" /><stop offset="1" stopColor="#8B5CF6" /></linearGradient>
        <mask id={id('ml')} maskUnits="userSpaceOnUse" x="0" y="0" width="182" height="172"><path className="sg-draw" pathLength="1" d="M40 52 C45 38 62 24 86 17" fill="none" stroke="#fff" strokeWidth="30" strokeLinecap="round" /></mask>
        <mask id={id('mr')} maskUnits="userSpaceOnUse" x="0" y="0" width="182" height="172"><path className="sg-draw sg-draw-r" pathLength="1" d="M78 31 C100 30 122 38 131 54" fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="round" /></mask>
      </defs>
      <g className="sg-arc sg-arc-l"><path mask={url('ml')} d="M28 52.5 L52 51.5 C55.5 42 65 29 85.5 18 C70 19.5 54 26 42 34 C34 40 29.5 46 28 52.5 Z" fill={url('gd')} /></g>
      <g className="sg-arc sg-arc-r"><path mask={url('mr')} d="M79 30 C90 26.8 104 27.5 114.5 34.5 C125 41 133.5 46.5 138.5 52.5 L120 52.5 C113.5 43 102 35.5 79 33.2 Z" fill={url('pp')} /></g>
      <g className="sg-dot" fill="#C4B5FD">{DOTS.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</g>
      <g className="sg-letters" fill="none" strokeWidth="10.5">
        <path d={G} stroke={url('gd')} />
        <path d={S} stroke={GAP} strokeWidth="14.5" />
        <path d={S} stroke={url('ss')} />
      </g>
      <path className="sg-line" pathLength="1" d="M29.5 116.5 L142.5 116" stroke={url('gd')} strokeWidth="3" strokeLinecap="round" fill="none" />
      <g className="sg-words" style={FONT}>
        <text x="27.5" y="137" fontSize="21.5" fontWeight="500" fill="#EDE9FE" textLength="118" lengthAdjust="spacing">SYMBRIS</text>
        <text x="92" y="148" fontSize="12.5" fontWeight="500" fill="#F5B83D" textLength="48" lengthAdjust="spacing">GLOBAL</text>
      </g>
    </svg>
  );
}
