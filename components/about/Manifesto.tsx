"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Manifesto() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start end", "end start"],
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

    return (
        <section ref={targetRef} className="min-h-[60vh] flex items-center overflow-hidden bg-bg-dark text-white">
            <motion.div
                style={{ x }}
                className="whitespace-nowrap flex gap-12"
            >
                <h2 className="text-[10rem] md:text-[15rem] font-display font-bold leading-none text-white/10 uppercase">
                    Digital Zen • Digital Zen • Digital Zen •
                </h2>
            </motion.div>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4 text-center">
                <motion.p
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="text-3xl md:text-5xl font-display font-bold leading-snug max-w-5xl text-accent-cream"
                >
                    "Nous ne sommes pas contre la technologie.<br />
                    Nous sommes contre l'esclavage de la notification."
                </motion.p>
            </div>
        </section>
    );
}
