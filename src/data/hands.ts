import type { Rank, Suit } from "@/components/PlayingCard";
import type { TileCode } from "@/components/MahjongTile";

export type PokerHand = {
  name: string;
  description: string;
  // [rank, suit, counts toward the hand?]
  cards: [Rank, Suit, boolean][];
};

// Strongest to weakest.
export const POKER_HANDS: PokerHand[] = [
  {
    name: "Royal Flush",
    description: "A, K, Q, J, 10, all the same suit. The best hand in poker.",
    cards: [
      ["A", "S", true],
      ["K", "S", true],
      ["Q", "S", true],
      ["J", "S", true],
      ["10", "S", true],
    ],
  },
  {
    name: "Straight Flush",
    description: "Five cards in a row, all the same suit.",
    cards: [
      ["9", "H", true],
      ["8", "H", true],
      ["7", "H", true],
      ["6", "H", true],
      ["5", "H", true],
    ],
  },
  {
    name: "Four of a Kind",
    description: "Four cards of the same rank.",
    cards: [
      ["Q", "C", true],
      ["Q", "D", true],
      ["Q", "H", true],
      ["Q", "S", true],
      ["7", "D", false],
    ],
  },
  {
    name: "Full House",
    description: "Three of a kind plus a pair.",
    cards: [
      ["K", "S", true],
      ["K", "H", true],
      ["K", "D", true],
      ["4", "C", true],
      ["4", "H", true],
    ],
  },
  {
    name: "Flush",
    description: "Any five cards of the same suit, not in a row.",
    cards: [
      ["A", "D", true],
      ["J", "D", true],
      ["8", "D", true],
      ["6", "D", true],
      ["3", "D", true],
    ],
  },
  {
    name: "Straight",
    description: "Five cards in a row, in any suits.",
    cards: [
      ["10", "C", true],
      ["9", "D", true],
      ["8", "S", true],
      ["7", "H", true],
      ["6", "C", true],
    ],
  },
  {
    name: "Three of a Kind",
    description: "Three cards of the same rank.",
    cards: [
      ["8", "S", true],
      ["8", "H", true],
      ["8", "D", true],
      ["K", "C", false],
      ["3", "S", false],
    ],
  },
  {
    name: "Two Pair",
    description: "Two different pairs.",
    cards: [
      ["J", "H", true],
      ["J", "C", true],
      ["5", "S", true],
      ["5", "D", true],
      ["A", "H", false],
    ],
  },
  {
    name: "One Pair",
    description: "Two cards of the same rank.",
    cards: [
      ["10", "H", true],
      ["10", "S", true],
      ["A", "C", false],
      ["7", "D", false],
      ["4", "S", false],
    ],
  },
  {
    name: "High Card",
    description: "No match at all, so the highest card plays.",
    cards: [
      ["A", "S", true],
      ["J", "D", false],
      ["9", "C", false],
      ["6", "H", false],
      ["2", "D", false],
    ],
  },
];

export type TileGroup = { label: string; tiles: TileCode[] };

export type MahjongHand = {
  name: string;
  chinese?: string;
  description: string;
  groups: TileGroup[];
};

const chow = (t: TileCode[]): TileGroup => ({ label: "Chow", tiles: t });
const pung = (t: TileCode): TileGroup => ({ label: "Pung", tiles: [t, t, t] });
const pair = (t: TileCode): TileGroup => ({ label: "Pair", tiles: [t, t] });

export const MAHJONG_HANDS: MahjongHand[] = [
  {
    name: "Basic Winning Hand",
    chinese: "胡",
    description:
      "Every winning hand has 14 tiles: four sets plus one pair (the “eyes”). A set is a Chow (three in a row, same suit) or a Pung (three identical tiles).",
    groups: [
      chow(["m1", "m2", "m3"]),
      pung("p5"),
      chow(["s6", "s7", "s8"]),
      pung("E"),
      pair("C"),
    ],
  },
  {
    name: "All Chows",
    chinese: "平胡",
    description: "Four Chows and a pair, with no Pungs.",
    groups: [
      chow(["m2", "m3", "m4"]),
      chow(["m6", "m7", "m8"]),
      chow(["p3", "p4", "p5"]),
      chow(["s5", "s6", "s7"]),
      pair("p9"),
    ],
  },
  {
    name: "All Pungs",
    chinese: "對對胡",
    description: "Four Pungs and a pair, with no Chows.",
    groups: [pung("m2"), pung("p7"), pung("s4"), pung("N"), pair("F")],
  },
  {
    name: "Half Flush",
    chinese: "混一色",
    description: "Tiles from only one suit, plus honor tiles (winds and dragons).",
    groups: [
      chow(["s1", "s2", "s3"]),
      chow(["s4", "s5", "s6"]),
      pung("s8"),
      pung("W"),
      pair("C"),
    ],
  },
  {
    name: "Full Flush",
    chinese: "清一色",
    description: "Every tile is from the same suit, with no honors.",
    groups: [
      chow(["p1", "p2", "p3"]),
      chow(["p3", "p4", "p5"]),
      chow(["p6", "p7", "p8"]),
      pung("p9"),
      pair("p2"),
    ],
  },
  {
    name: "Seven Pairs",
    chinese: "七對子",
    description: "A special hand: seven different pairs instead of sets.",
    groups: [
      pair("m1"),
      pair("m9"),
      pair("p4"),
      pair("s2"),
      pair("s7"),
      pair("E"),
      pair("F"),
    ],
  },
  {
    name: "Big Three Dragons",
    chinese: "大三元",
    description: "Pungs of all three dragons: red, green and white.",
    groups: [pung("C"), pung("F"), pung("P"), chow(["m4", "m5", "m6"]), pair("s3")],
  },
  {
    name: "Big Four Winds",
    chinese: "大四喜",
    description: "Pungs of all four winds: East, South, West and North.",
    groups: [pung("E"), pung("S"), pung("W"), pung("N"), pair("p6")],
  },
  {
    name: "All Honors",
    chinese: "字一色",
    description: "Made entirely of wind and dragon tiles.",
    groups: [pung("E"), pung("S"), pung("C"), pung("F"), pair("N")],
  },
  {
    name: "Thirteen Orphans",
    chinese: "十三幺",
    description:
      "One of every 1 and 9 of each suit, every wind and every dragon, plus one extra to make a pair.",
    groups: [
      {
        label: "One of each terminal and honor",
        tiles: ["m1", "m9", "p1", "p9", "s1", "s9", "E", "S", "W", "N", "C", "F", "P"],
      },
      { label: "+ pair", tiles: ["m1"] },
    ],
  },
  {
    name: "Nine Gates",
    chinese: "九蓮寶燈",
    description:
      "1-1-1-2-3-4-5-6-7-8-9-9-9 of one suit, plus any tile of that suit. One of the rarest hands in the game.",
    groups: [
      {
        label: "Nine Gates",
        tiles: ["m1", "m1", "m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m9", "m9"],
      },
      { label: "+ winning tile", tiles: ["m5"] },
    ],
  },
];
