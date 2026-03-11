import { cn } from "~/lib/utils";

export function ProcessingBackgroundCard() {
  const progress = 25;
  const radius = 31;
  const circumference = 2 * Math.PI * radius;
  const dash = (progress / 100) * circumference;

  return (
    <article
      className={cn(
        "relative flex h-198 w-112 flex-col items-center justify-center rounded-xl bg-black text-white",
      )}
    >
      <div className="relative h-65 w-65">
        <svg
          viewBox="0 0 65 65"
          className="absolute inset-0 h-full w-full -rotate-90"
          aria-hidden="true"
        >
          <circle cx="32.5" cy="32.5" r={radius} fill="none" stroke="rgb(255 255 255 / 0.2)" strokeWidth="3" />
          <circle
            cx="32.5"
            cy="32.5"
            r={radius}
            fill="none"
            stroke="var(--color-progress-accent, #5BF0A5)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circumference}`}
          />
        </svg>

        <span className="absolute inset-0 flex items-center justify-center text-sm leading-none font-medium text-white">
          {progress}%
        </span>
      </div>

      <span className="absolute bottom-3.5 left-1/2 w-fit -translate-x-1/2 whitespace-nowrap text-xs leading-[120%] font-semibold">
        1 minute left
      </span>
    </article>
  );
}
