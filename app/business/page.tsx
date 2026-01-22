import HeroB2B from "@/components/business/HeroB2B";
import BentoGrid from "@/components/business/BentoGrid";
import FAQ from "@/components/business/FAQ";
import ContactForm from "@/components/business/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Offre Campus & Pro | Tacet",
    description: "Boostez la réussite scolaire et la QVT avec Tacet. Solution de déconnexion numérique pour écoles et entreprises.",
};

export default function BusinessPage() {
    return (
        <main className="min-h-screen bg-bg-dark text-white">
            <HeroB2B />
            <BentoGrid />
            <FAQ />
            <ContactForm />
        </main>
    );
}
