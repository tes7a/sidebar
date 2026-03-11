import { useState } from "react";

import actionBackIcon from "~/assets/icons/action_back.svg";
import actionNextIcon from "~/assets/icons/action_next.svg";
import starsIcon from "~/assets/icons/stars.svg";
import { Button } from "~/components/atoms/button";
import { cn } from "~/lib/utils";

const IDEA_TEXT =
  "Animate glowing rays pulsating from behind the bottle, leaves gently swaying, and golden sparkles floating upward for a natural, radiant effect.";

export function BackgroundIdeaInput() {
  const [ideaText, setIdeaText] = useState(IDEA_TEXT);

  return (
    <section className={cn("flex w-360 flex-col gap-3")}>
      <h3 className="h-17 w-full text-sm leading-[120%] font-semibold text-black">Background idea</h3>

      <div className={cn("flex h-195 w-360 flex-col rounded-xl border border-neutral-100 bg-white pt-4")}>
        <div className="h-116 w-full px-4">
          <textarea
            value={ideaText}
            onChange={(event) => setIdeaText(event.target.value)}
            className={cn(
              "no-scrollbar h-full w-full resize-none overflow-y-auto bg-transparent text-sm leading-[140%] font-medium text-black",
              "focus:outline-none",
            )}
          />
        </div>

        <footer
          className={cn(
            "mt-auto flex h-63 w-full items-center justify-between rounded-b-xl",
            "bg-gradient-to-t from-white via-white to-white/0 px-2.5 pb-[9px] pt-5",
          )}
        >
          <Button
            type="button"
            className={cn(
              "h-34 w-105 cursor-pointer justify-center gap-1 rounded-10 bg-transparent",
              "px-3 py-[7px] text-xs font-semibold text-black hover:bg-neutral-100",
            )}
          >
            <img src={starsIcon} alt="" aria-hidden="true" className="h-18 w-18" />
            <span>Regenerate</span>
          </Button>

          <div className="flex items-center gap-2 pl-2">
            <Button
              type="button"
              className={cn(
                "h-34 w-34 cursor-pointer rounded-10 bg-transparent p-[7px]",
                "hover:bg-neutral-100",
              )}
              aria-label="Previous prompt"
            >
              <img src={actionBackIcon} alt="" aria-hidden="true" className="h-5 w-5" />
            </Button>
            <Button
              type="button"
              className={cn("cursor-pointer h-34 w-34 rounded-10 bg-transparent p-[7px] hover:bg-neutral-100")}
              aria-label="Next prompt"
            >
              <img src={actionNextIcon} alt="" aria-hidden="true" className="h-5 w-5" />
            </Button>
          </div>
        </footer>
      </div>
    </section>
  );
}
