export type Suit = "S" | "H" | "D" | "C";
export type Rank =
  | "A"
  | "K"
  | "Q"
  | "J"
  | "10"
  | "9"
  | "8"
  | "7"
  | "6"
  | "5"
  | "4"
  | "3"
  | "2";

const SUIT_SYMBOL: Record<Suit, string> = {
  S: "♠︎",
  H: "♥︎",
  D: "♦︎",
  C: "♣︎",
};

const SUIT_NAME: Record<Suit, string> = {
  S: "spades",
  H: "hearts",
  D: "diamonds",
  C: "clubs",
};

const RANK_NAME: Record<Rank, string> = {
  A: "Ace",
  K: "King",
  Q: "Queen",
  J: "Jack",
  "10": "10",
  "9": "9",
  "8": "8",
  "7": "7",
  "6": "6",
  "5": "5",
  "4": "4",
  "3": "3",
  "2": "2",
};

// Pip positions inside a 100 x 140 card.
const PIPS: Record<string, [number, number][]> = {
  "2": [
    [50, 35],
    [50, 105],
  ],
  "3": [
    [50, 35],
    [50, 70],
    [50, 105],
  ],
  "4": [
    [32, 35],
    [68, 35],
    [32, 105],
    [68, 105],
  ],
  "5": [
    [32, 35],
    [68, 35],
    [50, 70],
    [32, 105],
    [68, 105],
  ],
  "6": [
    [32, 35],
    [68, 35],
    [32, 70],
    [68, 70],
    [32, 105],
    [68, 105],
  ],
  "7": [
    [32, 35],
    [68, 35],
    [50, 52],
    [32, 70],
    [68, 70],
    [32, 105],
    [68, 105],
  ],
  "8": [
    [32, 35],
    [68, 35],
    [50, 52],
    [32, 70],
    [68, 70],
    [50, 88],
    [32, 105],
    [68, 105],
  ],
  "9": [
    [32, 33],
    [68, 33],
    [32, 57],
    [68, 57],
    [50, 70],
    [32, 83],
    [68, 83],
    [32, 107],
    [68, 107],
  ],
  "10": [
    [32, 33],
    [68, 33],
    [50, 46],
    [32, 57],
    [68, 57],
    [32, 83],
    [68, 83],
    [50, 94],
    [32, 107],
    [68, 107],
  ],
};

export function cardLabel(rank: Rank, suit: Suit) {
  return `${RANK_NAME[rank]} of ${SUIT_NAME[suit]}`;
}

export default function PlayingCard({
  rank,
  suit,
  dim = false,
}: {
  rank: Rank;
  suit: Suit;
  dim?: boolean;
}) {
  const color = suit === "H" || suit === "D" ? "#c8102e" : "#1a1a1a";
  const sym = SUIT_SYMBOL[suit];
  const isFace = rank === "K" || rank === "Q" || rank === "J";

  const corner = (
    <g fill={color} fontFamily="Georgia, 'Times New Roman', serif">
      <text x="11" y="22" fontSize="18" fontWeight="700" textAnchor="middle">
        {rank}
      </text>
      <text x="11" y="38" fontSize="15" textAnchor="middle">
        {sym}
      </text>
    </g>
  );

  return (
    <svg
      viewBox="0 0 100 140"
      role="img"
      aria-label={cardLabel(rank, suit)}
      className={`h-auto w-full drop-shadow-sm transition-opacity ${dim ? "opacity-35" : ""}`}
    >
      <rect
        x="1"
        y="1"
        width="98"
        height="138"
        rx="8"
        fill="#fffdf8"
        stroke="#cfc8b8"
        strokeWidth="1.5"
      />
      {corner}
      <g transform="rotate(180 50 70)">{corner}</g>

      {rank === "A" && (
        <text
          x="50"
          y="86"
          fontSize="52"
          textAnchor="middle"
          fill={color}
        >
          {sym}
        </text>
      )}

      {isFace && (
        <g>
          <rect
            x="22"
            y="24"
            width="56"
            height="92"
            rx="4"
            fill="none"
            stroke={color}
            strokeWidth="1.5"
            opacity="0.6"
          />
          <text
            x="50"
            y="74"
            fontSize="40"
            fontWeight="700"
            textAnchor="middle"
            fill={color}
            fontFamily="Georgia, 'Times New Roman', serif"
          >
            {rank}
          </text>
          <text x="50" y="102" fontSize="22" textAnchor="middle" fill={color}>
            {sym}
          </text>
        </g>
      )}

      {PIPS[rank]?.map(([x, y], i) => (
        <text
          key={i}
          x={x}
          y={y + 7}
          fontSize="20"
          textAnchor="middle"
          fill={color}
          transform={y > 70 ? `rotate(180 ${x} ${y})` : undefined}
        >
          {sym}
        </text>
      ))}
    </svg>
  );
}
