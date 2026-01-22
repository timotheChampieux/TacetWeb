"use client";

import { motion } from "framer-motion";

const milestones = [
    { year: "2023", title: "Le Constat", description: "En amphi, 95% des étudiants sont distraits par leur smartphone." },
    { year: "2024", title: "Projet Ydays", description: "Une équipe de 5 étudiants s'unit pour créer une solution." },
    { year: "2025", title: "Naissance de Tacet", description: "Lancement de la première version bêta sur les campus." },
    { year: "Vision", title: "L'Avenir", description: "Devenir la référence européenne de la déconnexion choisie." },
];

export default function Timeline() {
    return (
        <section className="py-24 px-8 max-w-4xl mx-auto">
            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-4xl font-display font-bold text-center mb-16"
            >
                Notre Histoire
            </motion.h2>

            <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 md:pl-0 space-y-12">
                {milestones.map((item, index) => (
                    <motion.div
                        key={index}
                        className="relative pl-8 md:pl-12"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.2 }}
                    >
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent-violet border-4 border-bg-dark" />

                        <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6">
                            <span className="text-accent-lilac font-bold font-display text-xl">{item.year}</span>
                            <h3 className="text-2xl font-bold">{item.title}</h3>
                        </div>
                        <p className="text-gray-400 mt-2 max-w-lg">
                            {item.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
