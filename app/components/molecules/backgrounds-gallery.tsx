import { useState } from "react";

import background1 from "~/assets/img/background-1.png";
import background2 from "~/assets/img/background-2.png";
import background3 from "~/assets/img/background-3.png";
import background4 from "~/assets/img/background-4.png";
import womanImage from "~/assets/img/woman.png";
import { Button } from "~/components/atoms/button";
import { ProcessingBackgroundCard } from "~/components/molecules/processing-background-card";
import { cn } from "~/lib/utils";

const BACKGROUNDS = [
  { id: "default", image: womanImage, isDefault: true },
  { id: "bg-1", image: background1 },
  { id: "bg-2", image: background2 },
  { id: "bg-3", image: background3 },
  { id: "bg-4", image: background4 },
];

export function BackgroundsGallery() {
  const [selectedId, setSelectedId] = useState<string>("default");

  return (
    <section className="flex w-360 flex-col gap-3 mt-4">
      <h3 className="h-17 w-full text-sm leading-[120%] font-semibold text-black">Your backgrounds</h3>

      <div className="flex w-360 flex-wrap gap-2.5">
        <ProcessingBackgroundCard />

        {BACKGROUNDS.map((item) => {
          const isSelected = selectedId === item.id;

          return (
            <Button
            key={item.id}
            type="button"
            onClick={() => setSelectedId(item.id)}
            className={cn(
              "relative h-198 w-112 overflow-hidden rounded-xl bg-black p-0",
              isSelected ? "border-2 border-black" : "",
            )}
          >
            <img src={item.image} alt="Generated background" className="h-full w-full object-cover" />

            {item.isDefault ? (
              <span
                className={cn(
                  "absolute left-2 top-2 inline-flex items-end rounded-5 border border-black/5 bg-white",
                  "px-1 py-1.5 text-[10px] leading-[100%] font-bold tracking-[0%] text-gray-500 uppercase",
                  "backdrop-blur-[15px]",
                )}
              >
                DEFAULT
              </span>
            ) : null}
            </Button>
          );
        })}
      </div>
    </section>
  );
}
