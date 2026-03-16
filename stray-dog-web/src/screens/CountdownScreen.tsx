export const CountdownScreen = ({ countdown }: { countdown: number }) => {
  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center">
      <div className="text-8xl font-black text-blue-600 animate-pulse">
        {countdown}
      </div>
      <p className="text-gray-500 mt-4 text-lg">준비하세요!</p>
    </div>
  );
};
