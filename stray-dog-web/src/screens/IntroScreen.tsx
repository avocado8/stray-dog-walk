export const IntroScreen = ({
  startCountdown,
}: {
  startCountdown: () => void;
}) => {
  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center gap-8">
      <h2 className="text-2xl font-bold text-gray-800">게임 설명</h2>
      <div className="bg-gray-100 p-6 rounded-xl text-gray-700 text-center flex flex-col gap-4">
        <p>
          다가오는 링이 <br />
          <strong className="text-blue-600">중앙 기준선</strong>에 닿았을 때
          맞춰
          <br />
          화면의 빈 공간을 터치하세요!
        </p>
        <p className="text-sm text-gray-500 mt-2">
          MISS 가 3번 누적되면 실망한 개가 떠납니다.
        </p>
      </div>
      <button
        onClick={startCountdown}
        className="w-full py-4 bg-blue-600 text-white text-lg font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg active:scale-95"
      >
        산책 시작하기
      </button>
    </div>
  );
};
