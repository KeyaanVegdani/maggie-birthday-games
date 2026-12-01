// Tile codes:
//   m1-m9  Characters (萬)
//   p1-p9  Dots (circles)
//   s1-s9  Bamboo
//   E S W N  Winds
//   C  Red dragon (中)   F  Green dragon (發)   P  White dragon (白)
export type TileCode = string;

const CJK_FONT =
  "'Noto Serif SC','Noto Serif CJK SC','Songti SC','STSong','SimSun','WenQuanYi Zen Hei',serif";

const NUMERALS = ["一", "二", "三", "四", "五", "六", "七", "八", "九"];

const RED = "#c62828";
const GREEN = "#1b7a3e";
const BLUE = "#1f3f8f";
const INK = "#1c2541";

const HONORS: Record<string, { char: string; color: string; name: string }> = {
  E: { char: "東", color: INK, name: "East wind" },
  S: { char: "南", color: INK, name: "South wind" },
  W: { char: "西", color: INK, name: "West wind" },
  N: { char: "北", color: INK, name: "North wind" },
  C: { char: "中", color: RED, name: "Red dragon" },
  F: { char: "發", color: GREEN, name: "Green dragon" },
};

export function tileLabel(code: TileCode) {
  if (code === "P") return "White dragon";
  if (HONORS[code]) return HONORS[code].name;
  const n = code.slice(1);
  const suit = { m: "Characters", p: "Dots", s: "Bamboo" }[code[0]];
  return `${n} of ${suit}`;
}

// ---- Dots --------------------------------------------------------------
const DOTS: Record<number, { r: number; pts: [number, number][] }> = {
  1: { r: 16, pts: [[30, 40]] },
  2: {
    r: 10,
    pts: [
      [30, 23],
      [30, 57],
    ],
  },
  3: {
    r: 8.5,
    pts: [
      [16, 20],
      [30, 40],
      [44, 60],
    ],
  },
  4: {
    r: 9,
    pts: [
      [19, 25],
      [41, 25],
      [19, 55],
      [41, 55],
    ],
  },
  5: {
    r: 8,
    pts: [
      [18, 22],
      [42, 22],
      [30, 40],
      [18, 58],
      [42, 58],
    ],
  },
  6: {
    r: 7.5,
    pts: [
      [20, 20],
      [40, 20],
      [20, 40],
      [40, 40],
      [20, 60],
      [40, 60],
    ],
  },
  7: {
    r: 6.3,
    pts: [
      [16, 15],
      [30, 22],
      [44, 29],
      [21, 47],
      [39, 47],
      [21, 63],
      [39, 63],
    ],
  },
  8: {
    r: 6.3,
    pts: [
      [21, 16],
      [39, 16],
      [21, 32],
      [39, 32],
      [21, 48],
      [39, 48],
      [21, 64],
      [39, 64],
    ],
  },
  9: {
    r: 6.2,
    pts: [
      [16, 22],
      [30, 22],
      [44, 22],
      [16, 40],
      [30, 40],
      [44, 40],
      [16, 58],
      [30, 58],
      [44, 58],
    ],
  },
};

function dotColor(n: number, i: number) {
  if (n === 1) return RED;
  if (n === 5 && i === 2) return RED;
  if (n === 7) return i < 3 ? GREEN : RED;
  if (n === 9) return [BLUE, RED, GREEN][Math.floor(i / 3)];
  if (n === 6) return i < 2 ? GREEN : RED;
  if (n === 3) return [BLUE, RED, GREEN][i];
  return i % 2 === 0 ? BLUE : GREEN;
}

function Dots({ n }: { n: number }) {
  const { r, pts } = DOTS[n];
  return (
    <g>
      {pts.map(([x, y], i) => {
        const c = dotColor(n, i);
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill={c} />
            <circle cx={x} cy={y} r={r * 0.72} fill="#fbf7ec" />
            <circle cx={x} cy={y} r={r * 0.5} fill={c} />
            <circle cx={x} cy={y} r={r * 0.18} fill="#fbf7ec" />
          </g>
        );
      })}
    </g>
  );
}

// ---- Bamboo ------------------------------------------------------------
const BAMBOO: Record<number, { h: number; pts: [number, number, boolean?][] }> = {
  2: {
    h: 22,
    pts: [
      [30, 24],
      [30, 56],
    ],
  },
  3: {
    h: 22,
    pts: [
      [30, 24],
      [19, 56],
      [41, 56],
    ],
  },
  4: {
    h: 22,
    pts: [
      [20, 24],
      [40, 24],
      [20, 56],
      [40, 56],
    ],
  },
  5: {
    h: 22,
    pts: [
      [17, 24],
      [43, 24],
      [30, 40, true],
      [17, 56],
      [43, 56],
    ],
  },
  6: {
    h: 22,
    pts: [
      [16, 24],
      [30, 24],
      [44, 24],
      [16, 56],
      [30, 56],
      [44, 56],
    ],
  },
  7: {
    h: 16,
    pts: [
      [30, 17, true],
      [16, 40],
      [30, 40],
      [44, 40],
      [16, 62],
      [30, 62],
      [44, 62],
    ],
  },
  8: {
    h: 22,
    pts: [
      [13, 24],
      [24, 24],
      [36, 24],
      [47, 24],
      [13, 56],
      [24, 56],
      [36, 56],
      [47, 56],
    ],
  },
  9: {
    h: 16,
    pts: [
      [16, 18],
      [30, 18, true],
      [44, 18],
      [16, 40],
      [30, 40, true],
      [44, 40],
      [16, 62],
      [30, 62, true],
      [44, 62],
    ],
  },
};

function Stick({ x, y, h, red }: { x: number; y: number; h: number; red?: boolean }) {
  const c = red ? RED : GREEN;
  const w = 6;
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={2.5} fill={c} />
      <rect x={x - w / 2 - 0.8} y={y - 1} width={w + 1.6} height={2} rx={1} fill={c} />
      <line
        x1={x}
        y1={y - h / 2 + 2}
        x2={x}
        y2={y + h / 2 - 2}
        stroke="#fbf7ec"
        strokeWidth="1"
        opacity="0.7"
      />
    </g>
  );
}

function Bamboo({ n }: { n: number }) {
  if (n === 1) {
    // The 1 of bamboo is traditionally a bird.
    return (
      <g>
        <path d="M30 62 L24 70 M30 62 L36 70" stroke={RED} strokeWidth="2" />
        <ellipse cx="30" cy="46" rx="11" ry="15" fill={GREEN} />
        <path d="M22 50 Q12 64 18 72 Q26 62 28 52 Z" fill={BLUE} />
        <path d="M38 50 Q48 64 42 72 Q34 62 32 52 Z" fill={BLUE} />
        <circle cx="30" cy="27" r="7" fill={GREEN} />
        <circle cx="32" cy="25.5" r="1.6" fill="#fbf7ec" />
        <path d="M36 27 L42 29 L36 30 Z" fill={RED} />
        <path d="M27 20 Q30 12 34 18" stroke={RED} strokeWidth="2" fill="none" />
        <circle cx="30" cy="46" r="4" fill={RED} />
      </g>
    );
  }
  const { h, pts } = BAMBOO[n];
  return (
    <g>
      {pts.map(([x, y, red], i) => (
        <Stick key={i} x={x} y={y} h={h} red={red} />
      ))}
    </g>
  );
}

// ---- Tile --------------------------------------------------------------
function Face({ code }: { code: TileCode }) {
  if (code === "P") {
    return (
      <rect
        x="15"
        y="17"
        width="30"
        height="46"
        rx="3"
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
      />
    );
  }
  const honor = HONORS[code];
  if (honor) {
    return (
      <text
        x="30"
        y="53"
        fontSize="36"
        textAnchor="middle"
        fill={honor.color}
        fontFamily={CJK_FONT}
        fontWeight="700"
      >
        {honor.char}
      </text>
    );
  }
  const suit = code[0];
  const n = Number(code.slice(1));
  if (suit === "p") return <Dots n={n} />;
  if (suit === "s") return <Bamboo n={n} />;
  // Characters
  return (
    <g fontFamily={CJK_FONT} fontWeight="700" textAnchor="middle">
      <text x="30" y="35" fontSize="24" fill={INK}>
        {NUMERALS[n - 1]}
      </text>
      <text x="30" y="68" fontSize="26" fill={RED}>
        萬
      </text>
    </g>
  );
}

export default function MahjongTile({ code }: { code: TileCode }) {
  return (
    <svg
      viewBox="0 0 64 86"
      role="img"
      aria-label={tileLabel(code)}
      className="h-auto w-full"
    >
      {/* tile body (green back peeking out) */}
      <rect x="3" y="5" width="60" height="80" rx="7" fill="#2e7d5b" />
      <rect x="1" y="1" width="60" height="80" rx="7" fill="#fbf7ec" stroke="#d8ceb4" strokeWidth="1.2" />
      <g transform="translate(1 1)">
        <Face code={code} />
      </g>
    </svg>
  );
}
