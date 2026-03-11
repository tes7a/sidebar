import { create } from "zustand";

type BackgroundSidebarStore = {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  open: () => void;
  close: () => void;
};

export const useBackgroundSidebarStore = create<BackgroundSidebarStore>((set) => ({
  isOpen: false,
  setOpen: (open) => set({ isOpen: open }),
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
