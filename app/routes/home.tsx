import { BackgroundPreviewCard } from "~/components/organisms/background-preview-card";

export function meta() {
  return [
    { title: "Sidebar | React + TS + shadcn" },
    {
      name: "description",
      content: "React Router app with Tailwind, shadcn/ui and Zustand",
    },
  ];
}

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white">
      <BackgroundPreviewCard />
    </main>
  );
}
