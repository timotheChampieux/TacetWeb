"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import { useStore } from "@/store/useStore";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const features = [
    {
        id: 'focus',
        label: 'Mode Focus',
        description: "Bloquez les distractions et gagnez des points en restant concentré.",
        activeClass: 'bg-gradient-to-br from-accent-violet to-purple-600 text-white border-white/20 shadow-[0_0_40px_rgba(139,92,246,0.6)] scale-110',
        inactiveClass: 'bg-bg-dark/40 border-accent-violet/30 text-accent-violet hover:bg-accent-violet/10'
    },
    {
        id: 'rewards',
        label: 'Récompenses',
        description: "Échangez vos points contre des réductions exclusives chez nos partenaires.",
        activeClass: 'bg-gradient-to-br from-accent-cream to-amber-200 text-bg-dark border-white/20 shadow-[0_0_40px_rgba(252,245,199,0.6)] scale-110',
        inactiveClass: 'bg-bg-dark/40 border-accent-cream/30 text-accent-cream hover:bg-accent-cream/10'
    },
    {
        id: 'stats',
        label: 'Statistiques',
        description: "Analysez votre temps de concentration et suivez vos progrès.",
        activeClass: 'bg-gradient-to-br from-accent-lilac to-pink-400 text-white border-white/20 shadow-[0_0_40px_rgba(183,160,187,0.6)] scale-110',
        inactiveClass: 'bg-bg-dark/40 border-accent-lilac/30 text-accent-lilac hover:bg-accent-lilac/10'
    },
] as const;

export default function InteractionSection() {
    const phoneMode = useStore((state) => state.phoneMode);
    const setPhoneMode = useStore((state) => state.setPhoneMode);
    const scroll = useScroll();

    // Animation Refs
    const focusRef = useRef<HTMLDivElement>(null);
    const rewardsRef = useRef<HTMLDivElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);
    const descriptionRef = useRef<HTMLDivElement>(null);

    useFrame(() => {
        // Scroll-driven Exit Animation
        if (!scroll) return;

        const exitProgress = scroll.range(0.4, 0.2);
        const opacity = 1 - exitProgress;

        if (focusRef.current) {
            focusRef.current.style.transform = `translateX(-${exitProgress * 150}%)`;
            focusRef.current.style.opacity = `${opacity}`;
        }
        if (rewardsRef.current) {
            rewardsRef.current.style.transform = `translateY(-${exitProgress * 200}%)`;
            rewardsRef.current.style.opacity = `${opacity}`;
        }
        if (statsRef.current) {
            statsRef.current.style.transform = `translateX(${exitProgress * 150}%)`;
            statsRef.current.style.opacity = `${opacity}`;
        }
        if (descriptionRef.current) {
            descriptionRef.current.style.opacity = `${opacity}`;
        }
    });

    const activeFeature = features.find(f => f.id === phoneMode);

    return (
        <section id="interaction-section" className="min-h-[60vh] w-full flex flex-col items-center justify-end pb-10 md:pb-20 relative pointer-events-none snap-center">
            <div className="flex flex-col items-center gap-6 md:gap-8 pointer-events-auto w-full px-4">
                {/* Description Area */}
                <div
                    ref={descriptionRef}
                    className="h-16 md:h-12 flex items-center justify-center w-full max-w-3xl will-change-opacity"
                >
                    {activeFeature && (
                        <div
                            className={cn(
                                "text-center font-medium text-sm md:text-lg px-6 py-3 rounded-2xl backdrop-blur-md bg-bg-dark/80 border border-white/10 shadow-lg",
                                activeFeature.id === 'focus' && "text-accent-violet",
                                activeFeature.id === 'rewards' && "text-accent-cream",
                                activeFeature.id === 'stats' && "text-accent-lilac"
                            )}
                        >
                            {activeFeature.description}
                        </div>
                    )}
                </div>

                {/* Buttons */}
                <div className="flex flex-col md:flex-row gap-3 md:gap-4 w-full md:w-auto items-stretch md:items-center justify-center px-4 overflow-visible">
                    {features.map((feature) => {
                        const isActive = phoneMode === feature.id;
                        let ref = null;
                        if (feature.id === 'focus') ref = focusRef;
                        if (feature.id === 'rewards') ref = rewardsRef;
                        if (feature.id === 'stats') ref = statsRef;

                        return (
                            <div key={feature.id} ref={ref} className="relative transition-transform will-change-transform">
                                <button
                                    onClick={() => setPhoneMode(feature.id)}
                                    className={cn(
                                        "px-6 py-3 md:px-8 md:py-4 rounded-full border-2 font-bold text-base md:text-lg transition-all duration-300 w-full md:w-auto cursor-pointer",
                                        isActive
                                            ? feature.activeClass
                                            : `${feature.inactiveClass} hover:scale-105`
                                    )}
                                >
                                    {feature.label}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
