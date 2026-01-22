"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import clsx from "clsx";

const questions = [
    {
        question: "Les données sont-elles sécurisées ?",
        answer: "Oui, toutes les données sont hébergées de manière souveraine en France. Nous sommes 100% conformes RGPD et ne revendons aucune donnée personnelle."
    },
    {
        question: "Est-ce compatible avec nos emplois du temps ?",
        answer: "Absolument. Tacet se synchronise avec vos calendriers iCal, Outlook et Google Calendar pour adapter les sessions de déconnexion aux moments opportuns."
    },
    {
        question: "Quel équipement est nécessaire ?",
        answer: "Aucun équipement spécifique n'est requis. L'application fonctionne sur les smartphones iOS et Android de vos collaborateurs/étudiants."
    },
    {
        question: "Comment mesurer l'impact ?",
        answer: "Nous vous fournissons un tableau de bord mensuel avec des indicateurs clés : temps de reconcentration gagné, taux d'adoption, et feedback qualitatif."
    }
];

export default function FAQ() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    return (
        <section className="py-24 px-8 w-full max-w-4xl mx-auto">
            <h2 className="text-4xl font-display font-bold text-center mb-16">Questions fréquentes</h2>

            <div className="space-y-4">
                {questions.map((q, i) => (
                    <div
                        key={i}
                        className="border border-white/10 rounded-2xl overflow-hidden bg-white/5 hover:bg-white/10 transition-colors"
                    >
                        <button
                            onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                            className="w-full p-6 text-left flex items-center justify-between cursor-pointer"
                        >
                            <span className="font-bold text-lg">{q.question}</span>
                            <Plus
                                className={clsx(
                                    "w-6 h-6 transition-transform duration-300",
                                    activeIndex === i ? "rotate-45 text-accent-violet" : "rotate-0"
                                )}
                            />
                        </button>

                        <AnimatePresence>
                            {activeIndex === i && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5">
                                        {q.answer}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </section>
    );
}
