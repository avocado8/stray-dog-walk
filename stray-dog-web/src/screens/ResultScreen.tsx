import type { GameState } from "@config/types";

export const ResultScreen = ({
  gameState,
  finalScore,
  resetGame,
}: {
  gameState: GameState;
  finalScore: { hits: number; misses: number } | null;
  resetGame: () => void;
}) => {
  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center gap-6 py-8">
      <ResultTitle gameState={gameState} />

      <ResultCard gameState={gameState} finalScore={finalScore} />

      <div className="flex-1"></div>
      <button
        onClick={resetGame}
        className="w-full py-4 bg-gray-800 text-white font-bold text-lg rounded-xl hover:bg-gray-700 transition-colors shadow-lg active:scale-95"
      >
        다른 개와 산책하기
      </button>
    </div>
  );
};

const ResultTitle = ({ gameState }: { gameState: GameState }) => {
  return (
    <>
      <div
        className={`text-6xl mb-2 ${gameState === "success" ? "text-green-500" : "text-red-500"} animate-bounce`}
      >
        {gameState === "success" ? "🎉" : "💦"}
      </div>
      <h2
        className={`text-3xl font-black ${gameState === "success" ? "text-green-600" : "text-red-600"}`}
      >
        {gameState === "success" ? "산책 성공!" : "산책 실패..."}
      </h2>
    </>
  );
};

const ResultCard = ({
  gameState,
  finalScore,
}: {
  gameState: GameState;
  finalScore: { hits: number; misses: number } | null;
}) => {
  return (
    <div className="bg-gray-50 border-2 border-gray-100 px-8 py-6 rounded-2xl flex flex-col items-center w-full mt-4 gap-4 shadow-sm">
      <p className="text-gray-600 font-medium">
        {gameState === "success"
          ? "강아지가 아주 만족스러운 산책을 마쳤습니다!"
          : "강아지가 박자를 놓쳐 실망하고 돌아갔습니다."}
      </p>

      {finalScore && (
        <div className="flex gap-8 w-full justify-center pt-4 border-t border-gray-200">
          <div className="flex flex-col items-center gap-1">
            <span className="text-sm font-bold text-gray-400 tracking-wider">
              GOOD
            </span>
            <span className="text-3xl font-black text-green-500">
              {finalScore.hits}
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-sm font-bold text-gray-400 tracking-wider">
              MISS
            </span>
            <span className="text-3xl font-black text-red-500">
              {finalScore.misses}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
