import { X } from "lucide-react";

import backgroundImage from "~/assets/img/woman.png";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "~/components/atoms/sheet";
import { BackgroundIdeaInput } from "~/components/molecules/background-idea-input";
import { BackgroundsGallery } from "~/components/molecules/backgrounds-gallery";
import { ChangeBackgroundAction } from "~/components/molecules/change-background-action";
import { GenerateBackgroundButton } from "~/components/molecules/generate-background-button";
import { useBackgroundSidebarStore } from "~/lib/stores/use-background-sidebar-store";

export function BackgroundPreviewCard() {
  const isOpen = useBackgroundSidebarStore((state) => state.isOpen);
  const setOpen = useBackgroundSidebarStore((state) => state.setOpen);
  const open = useBackgroundSidebarStore((state) => state.open);

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <section className="relative h-500 w-281 overflow-hidden rounded-10">
        <div
          className="absolute left-0 top-0 h-500 w-281 rounded-10 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />

        <div className="absolute left-1/2 top-2 h-34 w-153 -translate-x-1/2 rounded-10 bg-button-overlay">
          <SheetTrigger asChild>
            <ChangeBackgroundAction onClick={open} />
          </SheetTrigger>
        </div>
      </section>
      <SheetContent
        side="right"
        className="h-screen w-full max-w-400 overflow-x-hidden overflow-y-scroll border-none bg-white p-5"
      >
        <header className="flex items-start justify-between">
          <h2 className="h-26 w-202 text-[22px] leading-[120%] font-bold text-black">
            Change background
          </h2>
          <SheetClose
            className="inline-flex h-6 w-6 items-center justify-center text-black"
            aria-label="Close sidebar"
          >
            <X className="h-6 w-6 cursor-pointer" />
          </SheetClose>
        </header>

        <section className="mt-6 flex w-360 flex-col gap-6">
          <BackgroundIdeaInput />
          <GenerateBackgroundButton />
          <BackgroundsGallery />
        </section>
      </SheetContent>
    </Sheet>
  );
}
