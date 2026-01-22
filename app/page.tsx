import Image from "next/image";

import Scene from "@/components/3d/Scene";
import HeroSection from "@/components/home/HeroSection";
import InteractionSection from "@/components/home/InteractionSection";
import B2BSection from "@/components/home/B2BSection";

export default function Home() {
  return (
    <main className="h-screen w-full bg-bg-dark text-white">
      <Scene>
        <HeroSection />
        <InteractionSection />
        <B2BSection />
      </Scene>
    </main>
  );
}
