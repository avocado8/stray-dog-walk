import { HIT_WINDOW_MS } from "@config/const";
import type { Note } from "@config/types";
import { useEffect, useState } from "react";

// Ring 컴포넌트는 requestAnimationFrame로 각자의 진행률을 그립니다.
export const NoteRing = ({
  note,
  currentTimeMs,
}: {
  note: Note;
  currentTimeMs: number;
}) => {
  const [scale, setScale] = useState(2.0);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    let rafId: number;
    // 애니메이션 지속 시간 (등장 ~ 판정선 도달) -> 약 1.5초 전부터 등장
    const animationDurationMs = 1500;
    const spawnTime = note.targetTime - animationDurationMs;

    const update = () => {
      if (note.hit) return; // 히트 시 렌더링 X

      const diff = note.targetTime - currentTimeMs;

      if (currentTimeMs >= spawnTime && diff > -HIT_WINDOW_MS) {
        // scale 2.0 -> 1.0 (타겟 시간에 딱 도달)
        const progress = (currentTimeMs - spawnTime) / animationDurationMs;
        const currentScale = Math.max(1.0, 2.0 - progress);
        setScale(currentScale);

        // 투명도 페이드인
        setOpacity(Math.min(1, progress * 2));
      } else {
        setOpacity(0);
      }
      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, [note, currentTimeMs]);

  if (note.hit || opacity === 0) return null;

  return (
    <div
      className="absolute border-4 border-blue-500 rounded-full select-none pointer-events-none"
      style={{
        width: "280px",
        height: "280px",
        top: "50%",
        left: "50%",
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity: opacity,
        transition: "none",
      }}
    />
  );
};
