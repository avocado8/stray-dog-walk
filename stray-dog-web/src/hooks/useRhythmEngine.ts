import { useState, useEffect, useRef, useCallback } from "react";
import type { Difficulty, Note, Pattern } from "@config/types";
import {
  DIFFICULTY_CONFIG,
  PATTERNS,
  HIT_WINDOW_MS,
  MAX_MISS_COUNT,
  BAR_COUNT,
} from "@config/const";

export type RhythmState = "idle" | "playing" | "finished";
const SECONDS_PER_MINUTE = 60;
const MS_PER_SECOND = 1000;

const generateRandomPattern = (
  patterns: Pattern[],
  totalWeight: number,
): Pattern => {
  // 가중치 비례 랜덤 선택
  const rand = Math.random() * totalWeight;
  let cumulative = 0; // 누적합
  for (const p of patterns) {
    cumulative += p.weight;
    if (cumulative > rand) {
      return p;
    }
  }
  return patterns[patterns.length - 1];
};

function generateNotes(difficulty: Difficulty): Note[] {
  const config = DIFFICULTY_CONFIG[difficulty];
  const { bpm, measures } = config;

  // 1박자 = 비트 1개의 길이 = 60 / BPM (초)
  const beatDurationMs = (SECONDS_PER_MINUTE / bpm) * MS_PER_SECOND;
  // 1마디 길이 = 비트 4개(4박자) = (60 / BPM) * 4 (초)
  const measureDurationMs = beatDurationMs * 4;
  // 1칸 길이 (1마디 = 8칸 기준)
  const stepDurationMs = measureDurationMs / BAR_COUNT;

  const validPatterns = PATTERNS.filter((p) => p.difficulty === difficulty);

  const notes: Note[] = [];
  let currentMeasureStartMs = 1 * MS_PER_SECOND; // 게임 시작 후 1초 뒤 첫 마디 시작 (여유시간)

  const totalWeight = validPatterns.reduce((sum, p) => sum + p.weight, 0);
  for (let m = 0; m < measures; m++) {
    // 가중치 비례 랜덤 선택
    const selectedPattern = generateRandomPattern(validPatterns, totalWeight);

    selectedPattern.hits.forEach((hitIndex) => {
      notes.push({
        id: `m${m}_h${hitIndex}_${Math.random().toString(36).substr(2, 5)}`,
        targetTime: currentMeasureStartMs + hitIndex * stepDurationMs,
        hit: false,
      });
    });

    currentMeasureStartMs += measureDurationMs;
  }

  return notes;
}

export function useRhythmEngine(
  difficulty: Difficulty,
  audioCtx: AudioContext | null,
  playKick: (time: number) => void,
  playClap: () => void,
  onFail: () => void,
  onSuccess: (hits: number, misses: number) => void,
  onFeedback: (type: "GOOD" | "MISS") => void,
) {
  const [state, setState] = useState<RhythmState>("idle");
  const [notes, setNotes] = useState<Note[]>([]);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);

  // AudioContext의 currentTime 기준 타이머
  const startTimeRef = useRef<number>(0);
  const notesRef = useRef<Note[]>([]);
  const nextKickTimeRef = useRef<number>(0);
  const missesRef = useRef<number>(0);
  const hitsRef = useRef<number>(0);

  // requestAnimationFrame 루프 ID 참조
  const rafRef = useRef<number>(0);

  const start = useCallback(() => {
    if (!audioCtx) return;
    const generated = generateNotes(difficulty);
    setNotes(generated);
    notesRef.current = [...generated];

    setHits(0);
    setMisses(0);
    hitsRef.current = 0;
    missesRef.current = 0;

    setState("playing");

    // 시작 오디오 타임라인 기준 설정
    startTimeRef.current = audioCtx.currentTime;
    // 첫 메트로놈 비트
    nextKickTimeRef.current = startTimeRef.current + 1.0;
  }, [difficulty, audioCtx]);

  // 메인 게임 루프 - 메트로놈 스케줄링 및 흘려보낸 노트 MISS 판정
  useEffect(() => {
    if (state !== "playing" || !audioCtx) return;

    const config = DIFFICULTY_CONFIG[difficulty];
    const beatDurationSec = SECONDS_PER_MINUTE / config.bpm;

    const gameLoop = () => {
      const now = audioCtx.currentTime;
      const elapsedTimeMs = (now - startTimeRef.current) * MS_PER_SECOND;

      // 메트로놈 킥 어헤드 스케줄링 (200ms 미리 스케줄)
      if (nextKickTimeRef.current < now + 0.2) {
        playKick(nextKickTimeRef.current);
        nextKickTimeRef.current += beatDurationSec;
      }

      // 지나간 노트 검사 (+200ms 경과 시 MISS)
      let currentNotes = notesRef.current;
      let missedCount = 0;

      const nextNotes = currentNotes.map((note) => {
        if (!note.hit && elapsedTimeMs > note.targetTime + HIT_WINDOW_MS) {
          missedCount++;
          onFeedback("MISS");
          return { ...note, hit: true }; // 처리됨
        }
        return note;
      });

      if (missedCount > 0) {
        notesRef.current = nextNotes;
        missesRef.current += missedCount;
        setMisses(missesRef.current);
        setNotes([...nextNotes]);

        if (missesRef.current >= MAX_MISS_COUNT) {
          setState("finished");
          onFail();
          return; // 루프 종료
        }
      }

      // 모든 노트가 히트했거나 시간이 초과되었는지 확인
      const allProcessed = notesRef.current.every((n) => n.hit);
      if (allProcessed && notesRef.current.length > 0) {
        // 성공 처리
        setState("finished");
        onSuccess(hitsRef.current, missesRef.current);
        return;
      }

      rafRef.current = requestAnimationFrame(gameLoop);
    };

    rafRef.current = requestAnimationFrame(gameLoop);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [state, audioCtx, difficulty, playKick, onFail, onSuccess, onFeedback]);

  // 터치(클릭) 핸들러
  const handleTap = useCallback(() => {
    if (state !== "playing" || !audioCtx) return;

    const now = audioCtx.currentTime;
    const elapsedTimeMs = (now - startTimeRef.current) * 1000;

    // 첫 노트의 판정 시작시간 (-200ms) 이전인 경우 허공 터치 카운트 안 함
    const firstNoteTime = notesRef.current[0]?.targetTime || 0;
    if (elapsedTimeMs < firstNoteTime - HIT_WINDOW_MS) {
      return;
    }

    // 아직 hit 처리 안 된 가장 가까운 노트 찾기
    const unhitNotes = notesRef.current.filter((n) => !n.hit);
    if (unhitNotes.length === 0) return;

    let closestNote = unhitNotes[0];
    let minDiff = Math.abs(elapsedTimeMs - closestNote.targetTime);

    for (let i = 1; i < unhitNotes.length; i++) {
      const diff = Math.abs(elapsedTimeMs - unhitNotes[i].targetTime);
      if (diff < minDiff) {
        minDiff = diff;
        closestNote = unhitNotes[i];
      }
    }

    let isGood = minDiff <= HIT_WINDOW_MS;

    const nextNotes = notesRef.current.map((n) => {
      if (n.id === closestNote.id) {
        // GOOD이든 MISS든 가장 가까운 해당 노트를 소모형태로 처리
        return { ...n, hit: true };
      }
      return n;
    });

    notesRef.current = nextNotes;
    setNotes([...nextNotes]);

    if (isGood) {
      playClap();
      hitsRef.current += 1;
      setHits(hitsRef.current);
      onFeedback("GOOD");
    } else {
      missesRef.current += 1;
      setMisses(missesRef.current);
      onFeedback("MISS");

      if (missesRef.current >= MAX_MISS_COUNT) {
        setState("finished");
        onFail();
      }
    }
  }, [state, audioCtx, playClap, onFail, onFeedback]);

  return {
    state,
    notes,
    hits,
    misses,
    start,
    handleTap,
    currentTimeMs: () =>
      audioCtx ? (audioCtx.currentTime - startTimeRef.current) * 1000 : 0,
  };
}
