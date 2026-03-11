import starsIcon from "~/assets/icons/stars.svg";
import { Button } from "~/components/atoms/button";
import { cn } from "~/lib/utils";

export function GenerateBackgroundButton() {
  return (
    <Button
      type="button"
      className={cn("h-12 w-360 rounded-full bg-black cursor-pointer", 
        "px-7 text-sm leading-[80%] font-semibold text-white hover:bg-black/90")}
    >
      <img src={starsIcon} alt="" aria-hidden="true" className="h-4 w-4" />
      <span>Generate BG for 1 credit</span>
    </Button>
  );
}
