"use client";

import { motion, useMotionValue } from "framer-motion";
import { useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

export default function HeroSection() {
    const scroll = useScroll();
    const opacity = useMotionValue(1);

    useFrame(() => {
        // Fade out relatively quickly as user scrolls (0 to 0.15 range roughly)
        // 1 - offset * 6 means at offset 0.16 it is 0.
        opacity.set(1 - scroll.offset * 6);
    });

    const handleStart = () => {
        // Scroll to the next section using the Drei scroll container to ensure 3D sync
        // Hero section is 100vh height, so we scroll down by window.innerHeight
        scroll.el.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    };

    return (
        <section className="h-screen w-full flex flex-col justify-end pb-[8vh] md:pb-[5vh] relative pointer-events-none snap-start">
            <motion.div
                className="w-full max-w-7xl mx-auto px-6 z-10 pointer-events-auto"
                style={{ opacity }}
            >
                <motion.h1
                    className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight flex flex-col gap-2 md:gap-4"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-left py-2 w-full block text-[#f9efcc]">Déconnectez-vous...</span>
                    <span className="text-right w-full block text-[#f9efcc]">...soyez récompensés</span>
                </motion.h1>

                <div className="w-full flex justify-center mt-12">
                    <motion.button
                        onClick={handleStart}
                        className="px-8 py-4 bg-gradient-to-r from-[#f9efcc] to-[#FFF8E0] text-[#2A2D43] rounded-2xl font-bold text-lg hover:scale-105 cursor-pointer shadow-[0_0_30px_rgba(255,248,224,0.3)] hover:shadow-[0_0_40px_rgba(255,248,224,0.5)] transition-all duration-300"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        Commencer l'expérience
                    </motion.button>
                </div>
            </motion.div>
        </section>
    );
}
