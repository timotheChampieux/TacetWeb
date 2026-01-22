"use client";

import { motion } from "framer-motion";
import { GraduationCap, BarChart, Activity, ArrowRight } from "lucide-react";
import Link from "next/link";

const cards = [
    {
        id: 1,
        title: "Écoles",
        subtitle: "Boostez la réussite scolaire",
        icon: GraduationCap,
        gradient: "from-accent-violet/20 to-accent-lilac/20",
        description: "Améliorez la concentration en amphi et réduisez le décrochage."
    },
    {
        id: 2,
        title: "Entreprises",
        subtitle: "QVT & RSE",
        icon: Activity,
        gradient: "from-accent-cream/20 to-orange-200/20",
        description: "Des équipes plus productives et moins stressées."
    },
    {
        id: 3,
        title: "Data",
        subtitle: "Pilotage temps réel",
        icon: BarChart,
        gradient: "from-blue-400/20 to-cyan-300/20",
        description: "Analysez les tendances de déconnexion de votre organisation."
    }
];

export default function B2BSection() {
    return (
        <section className="h-screen w-full flex flex-col items-center justify-center p-8 pointer-events-none">
            <div className="pointer-events-auto max-w-6xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Pour les organisations</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Transformez la culture numérique de vos équipes.
                    </p>
                </motion.div>

                <div className="w-full overflow-hidden mask-gradient-sides">
                    <motion.div
                        className="flex gap-8 w-max"
                        animate={{ x: "-50%" }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 30
                        }}
                    >
                        {[...cards, ...cards].map((card, index) => (
                            <div
                                key={`${card.id}-${index}`}
                                className={`
                    min-w-[350px] p-8 rounded-3xl backdrop-blur-md bg-white/5 border border-white/10
                    flex flex-col gap-6 bg-gradient-to-br ${card.gradient} hover:border-white/20 transition-all
                    group cursor-pointer hover:-translate-y-2
                `}
                            >
                                <div className="p-4 rounded-2xl bg-white/10 w-fit">
                                    <card.icon className="w-8 h-8 text-white" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold font-display mb-1">{card.title}</h3>
                                    <p className="text-accent-cream text-sm font-semibold uppercase tracking-wider mb-2">
                                        {card.subtitle}
                                    </p>
                                    <p className="text-gray-300 leading-relaxed">
                                        {card.description}
                                    </p>
                                </div>

                                <div className="mt-auto pt-4 flex items-center gap-2 text-white/50 group-hover:text-white transition-colors">
                                    <span className="text-sm font-bold">En savoir plus</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                <div className="text-center mt-12">
                    <Link
                        href="/business"
                        className="w-fit px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition-colors font-bold flex items-center gap-2 mx-auto cursor-pointer"
                    >
                        Découvrir l'offre Campus
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
