import { useState, useEffect } from "react";
import type { GameState, DogType, Difficulty } from "@config/types";
import { useAudio } from "./hooks/useAudio";
import { useRhythmEngine } from "./hooks/useRhythmEngine";
import "./App.css";
import { MissCounter } from "./components/MissCounter";
import { SelectScreen } from "./screens/SelectScreen";
import { IntroScreen } from "./screens/IntroScreen";
import { CountdownScreen } from "./screens/CountdownScreen";
import { PlayingScreen } from "./screens/PlayingScreen";
import { ResultScreen } from "./screens/ResultScreen";

const DIFFICULTY_MAP: Record<DogType, Difficulty> = {
  1: "easy",
  2: "normal",
  3: "hard",
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>("select");
  const [selectedDog, setSelectedDog] = useState<DogType | null>(null);
  const [countdown, setCountdown] = useState(3);
  const [feedback, setFeedback] = useState<"GOOD" | "MISS" | null>(null);
  const [finalScore, setFinalScore] = useState<{
    hits: number;
    misses: number;
  } | null>(null);

  const { initAudio, playKick, playClap, getAudioContext } = useAudio();

  const handleSuccess = (hits: number, misses: number) => {
    setFinalScore({ hits, misses });
    setGameState("success");
  };

  const handleFail = () => {
    setGameState("fail");
  };

  const handleFeedback = (type: "GOOD" | "MISS") => {
    setFeedback(type);
    setTimeout(() => setFeedback(null), 500);
  };

  const difficulty = selectedDog ? DIFFICULTY_MAP[selectedDog] : "easy";

  const engine = useRhythmEngine(
    difficulty,
    getAudioContext(),
    playKick,
    playClap,
    handleFail,
    handleSuccess,
    handleFeedback,
  );

  // 현재 시간 실시간 갱신용
  const [currentTimeMs, setCurrentTimeMs] = useState(0);
  useEffect(() => {
    if (gameState === "playing") {
      let rafId: number;
      const updateTime = () => {
        setCurrentTimeMs(engine.currentTimeMs());
        rafId = requestAnimationFrame(updateTime);
      };
      rafId = requestAnimationFrame(updateTime);
      return () => cancelAnimationFrame(rafId);
    }
  }, [gameState, engine]);

  // 카운트다운 로직
  useEffect(() => {
    if (gameState === "countdown") {
      if (countdown > 0) {
        const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        setGameState("playing");
        engine.start();
      }
    }
  }, [gameState, countdown, engine]);

  const startGamePhase = async (dogType: DogType) => {
    setSelectedDog(dogType);
    setGameState("intro");
  };

  const startCountdown = async () => {
    await initAudio(); // 오디오 초기화 (브라우저 정책)
    setCountdown(3);
    setGameState("countdown");
  };

  const resetGame = () => {
    setGameState("select");
    setSelectedDog(null);
    setFinalScore(null);
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center font-sans overflow-hidden">
      <div className="max-w-md w-full h-[800px] max-h-screen p-6 bg-white rounded-2xl shadow-xl flex flex-col items-center relative overflow-hidden">
        {/* 상단 헤더 */}
        <div className="w-full flex justify-between items-center mb-6 mt-4">
          <h1 className="text-xl font-black text-gray-800 tracking-tight">
            모르는 개 산책
          </h1>
        </div>

        {/* 1. 개 선택 화면 */}
        {gameState === "select" && (
          <SelectScreen startGamePhase={startGamePhase} />
        )}

        {/* 2. 게임 설명 */}
        {gameState === "intro" && (
          <IntroScreen startCountdown={startCountdown} />
        )}

        {/* 3. 카운트다운 */}
        {gameState === "countdown" && <CountdownScreen countdown={countdown} />}

        {/* 4. 플레이 화면 */}
        {gameState === "playing" && selectedDog && (
          <PlayingScreen
            misses={engine.misses}
            handleTap={engine.handleTap}
            notes={engine.notes}
            currentTimeMs={currentTimeMs}
            feedback={feedback}
            selectedDog={selectedDog}
          />
        )}

        {/* 5. 결과 화면 */}
        {(gameState === "success" || gameState === "fail") && (
          <ResultScreen
            gameState={gameState}
            finalScore={finalScore}
            resetGame={resetGame}
          />
        )}
      </div>
    </div>
  );
}
