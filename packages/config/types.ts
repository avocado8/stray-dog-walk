export type GameState =
  | "select"
  | "intro"
  | "countdown"
  | "playing"
  | "success"
  | "fail";
export type DogType = 1 | 2 | 3;
export type Difficulty = "easy" | "normal" | "hard";

export type Pattern = {
  id: string;
  length: number; // 1마디 = 8칸 (기본)
  hits: number[]; // 노트가 나오는 grid index 배열
  weight: number;
  difficulty: Difficulty;
};

// 화면에 렌더링될 실제 노트
export type Note = {
  id: string;
  targetTime: number; // 노트가 판정선에 닿아야 할 절대 시각(ms)
  hit: boolean; // 아직 판정되지 않았으면 false, 처리되었으면 true
};
