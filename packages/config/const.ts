import type { Pattern, Difficulty } from "./types";
import dog1 from "../assets/dog-1.png";
import dog2 from "../assets/dog-2.png";
import dog3 from "../assets/dog-3.png";

export const DOG_LABEL = {
  1: { name: "파란 개", difficulty: "쉬움", color: "blue", img: dog1 },
  2: { name: "보라 개", difficulty: "보통", color: "purple", img: dog2 },
  3: { name: "견", difficulty: "어려움", color: "green", img: dog3 },
};

export const MAX_MISS_COUNT = 3;
export const HIT_WINDOW_MS = 200; // ±200ms

export const BAR_COUNT = 8; // 1마디 칸 수

export const DIFFICULTY_CONFIG: Record<
  Difficulty,
  {
    bpm: number; // bpm
    measures: number; // 전체 마디 수
  }
> = {
  easy: { bpm: 90, measures: 8 },
  normal: { bpm: 110, measures: 8 },
  hard: { bpm: 130, measures: 10 },
};

// 1마디 = 8칸. weight는 랜덤 뽑기에 사용될 가중치
export const PATTERNS: Pattern[] = [
  // Easy Patterns
  { id: "e1", length: BAR_COUNT, hits: [0, 4], weight: 10, difficulty: "easy" },
  {
    id: "e2",
    length: BAR_COUNT,
    hits: [0, 2, 4, 6],
    weight: 5,
    difficulty: "easy",
  },
  {
    id: "e3",
    length: BAR_COUNT,
    hits: [0, 2, 4],
    weight: 3,
    difficulty: "easy",
  },
  {
    id: "e4",
    length: BAR_COUNT,
    hits: [0, 3, 4],
    weight: 2,
    difficulty: "easy",
  },

  // Normal Patterns
  {
    id: "n1",
    length: BAR_COUNT,
    hits: [0, 2, 4, 6],
    weight: 5,
    difficulty: "normal",
  },
  {
    id: "n2",
    length: BAR_COUNT,
    hits: [0, 1, 2, 4, 6],
    weight: 3,
    difficulty: "normal",
  },
  {
    id: "n3",
    length: BAR_COUNT,
    hits: [0, 2, 4, 5, 6],
    weight: 3,
    difficulty: "normal",
  },
  {
    id: "n4",
    length: BAR_COUNT,
    hits: [0, 2, 5, 6],
    weight: 2,
    difficulty: "normal",
  },
  {
    id: "n5",
    length: BAR_COUNT,
    hits: [0, 3, 4, 6],
    weight: 2,
    difficulty: "normal",
  },

  // Hard Patterns
  {
    id: "h1",
    length: BAR_COUNT,
    hits: [0, 1, 2, 3, 4],
    weight: 3,
    difficulty: "hard",
  },
  {
    id: "h2",
    length: BAR_COUNT,
    hits: [0, 1, 3, 4, 6],
    weight: 2,
    difficulty: "hard",
  },
  {
    id: "h3",
    length: BAR_COUNT,
    hits: [0, 2, 3, 4, 5, 6],
    weight: 2,
    difficulty: "hard",
  },
  {
    id: "h4",
    length: BAR_COUNT,
    hits: [0, 1, 4, 5],
    weight: 2,
    difficulty: "hard",
  },
  {
    id: "h5",
    length: BAR_COUNT,
    hits: [0, 1, 2, 4, 5, 6],
    weight: 1,
    difficulty: "hard",
  },
];
