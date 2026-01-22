"use client";

import { motion } from "framer-motion";

const items = [
    "23 min pour se reconcentrer",
    "•",
    "2600 touchs par jour",
    "•",
    "95% d'étudiants distraits",
    "•",
    "1 solution : Tacet",
    "•",
];

export default function MetricsTicker() {
    return (
        <section className="py-12 bg-accent-violet text-bg-dark overflow-hidden">
            <div className="flex whitespace-nowrap">
                <motion.div
                    className="flex gap-16 font-display text-4xl font-bold uppercase tracking-wider items-center"
                    animate={{ x: "-50%" }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 20,
                    }}
                >
                    {items.map((item, i) => (
                        <span key={i}>{item}</span>
                    ))}
                    {items.map((item, i) => (
                        <span key={`clone-${i}`}>{item}</span>
                    ))}
                    {items.map((item, i) => (
                        <span key={`clone-2-${i}`}>{item}</span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
