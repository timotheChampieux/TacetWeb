import Manifesto from "@/components/about/Manifesto";
import Timeline from "@/components/about/Timeline";
import TeamSection from "@/components/about/TeamSection";
import MetricsTicker from "@/components/about/MetricsTicker";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "À Propos | Tacet",
    description: "L'histoire de Tacet, notre mission contre l'esclavage de la notification, et l'équipe derrière le projet.",
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-bg-dark text-white">
            <Manifesto />
            <Timeline />
            <TeamSection />
            <MetricsTicker />
        </main>
    );
}
