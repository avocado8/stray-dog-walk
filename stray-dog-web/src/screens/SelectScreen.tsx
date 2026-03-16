import type { DogType } from "@config/types";

import { DOG_LABEL } from "@config/const";

export const SelectScreen = ({
  startGamePhase,
}: {
  startGamePhase: (dogType: DogType) => void;
}) => {
  return (
    <div className="w-full flex flex-col items-center gap-6 mt-10">
      <p className="text-gray-500 font-medium">산책시킬 개를 선택하세요</p>
      <div className="flex flex-col gap-4 w-full">
        <SelectButton dogType={1} startGamePhase={startGamePhase} />
        <SelectButton dogType={2} startGamePhase={startGamePhase} />
        <SelectButton dogType={3} startGamePhase={startGamePhase} />
      </div>
    </div>
  );
};

const SelectButton = ({
  dogType,
  startGamePhase,
}: {
  dogType: DogType;
  startGamePhase: (dogType: DogType) => void;
}) => {
  return (
    <button
      onClick={() => startGamePhase(dogType)}
      className={`w-full p-4 bg-${DOG_LABEL[dogType].color}-50 border-2 border-${DOG_LABEL[dogType].color}-200 rounded-xl hover:bg-${DOG_LABEL[dogType].color}-100 hover:border-${DOG_LABEL[dogType].color}-400 transition-all flex items-center gap-4`}
    >
      <img
        src={DOG_LABEL[dogType].img}
        alt={DOG_LABEL[dogType].name}
        className="w-20 h-20 object-contain"
      />
      <div className="flex flex-col items-start gap-1">
        <span
          className={`font-bold text-${DOG_LABEL[dogType].color}-700 text-lg`}
        >
          {DOG_LABEL[dogType].name}
        </span>
        <span
          className={`text-sm px-2 py-0.5 bg-white rounded text-${DOG_LABEL[dogType].color}-500 font-medium`}
        >
          난이도: {DOG_LABEL[dogType].difficulty}
        </span>
      </div>
    </button>
  );
};
