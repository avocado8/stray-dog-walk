import { MAX_MISS_COUNT } from "@config/const";

export const MissCounter = ({ misses }: { misses: number }) => {
  return (
    <>
      <div className="flex gap-2">
        <div className="px-3 py-1 bg-red-100 rounded-full flex items-center gap-2">
          <span className="text-red-500 font-bold text-sm">MISS</span>
          <div className="flex gap-1">
            {[...Array(MAX_MISS_COUNT)].map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full ${i < misses ? "bg-red-500" : "bg-red-200"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
