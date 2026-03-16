import { DOG_LABEL } from "@config/const";
import type { DogType, Note } from "@config/types";
import { NoteRing } from "../components/NoteRing";
import { MissCounter } from "../components/MissCounter";

export const PlayingScreen = ({
  misses,
  handleTap,
  notes,
  currentTimeMs,
  feedback,
  selectedDog,
}: {
  misses: number;
  handleTap: () => void;
  notes: Note[];
  currentTimeMs: number;
  feedback: string | null;
  selectedDog: DogType;
}) => {
  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center relative">
      <MissCounter misses={misses} />

      <div
        className="flex-1 flex flex-col items-center justify-center relative cursor-crosshair bg-gray-50/50 rounded-2xl active:bg-gray-100/50 touch-manipulation"
        onPointerDown={(e) => {
          // 브라우저 기본 드래그 등 방지
          e.preventDefault();
          handleTap();
        }}
      >
        {/* 판정 기준 원 (고정) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full border-4 border-gray-300 pointer-events-none z-10" />

        {/* 다가오는 노트 링 */}
        {notes.map((note) => (
          <NoteRing key={note.id} note={note} currentTimeMs={currentTimeMs} />
        ))}

        {/* 개 이미지 */}
        <div className="z-20 relative flex flex-col items-center justify-center pointer-events-none">
          <img
            src={DOG_LABEL[selectedDog].img}
            alt="산책중인 개"
            className={`w-40 h-40 object-contain transition-transform duration-75 ${
              feedback === "GOOD" ? "scale-110" : "scale-100"
            }`}
            draggable="false"
          />

          {/* 판정 피드백 (GOOD / MISS) */}
          {feedback && (
            <div
              className={`absolute top-0 -translate-y-full text-3xl font-black tracking-widest ${
                feedback === "GOOD"
                  ? "text-green-500 anim-good"
                  : "text-red-500 anim-miss"
              }`}
              style={{ textShadow: "0 2px 10px rgba(0,0,0,0.1)" }}
            >
              {feedback}
            </div>
          )}
        </div>

        <p className="absolute bottom-6 text-gray-400 font-medium text-sm animate-pulse pointer-events-none">
          화면 중앙 캐릭터 주변을 터치하세요
        </p>
      </div>
    </div>
  );
};
