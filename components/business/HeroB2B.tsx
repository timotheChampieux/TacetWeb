"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function HeroB2B() {
    return (
        <section className="min-h-screen w-full flex flex-col items-center justify-center p-8 bg-bg-dark relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-violet/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-cream/5 rounded-full blur-[100px]" />

            <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center z-10 pt-20">
                {/* Text Content */}
                <div className="flex flex-col gap-6">
                    <motion.h1
                        className="font-display text-5xl md:text-7xl font-bold leading-tight"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        L'attention est la nouvelle <br />
                        <span className="text-accent-violet">ressource rare.</span>
                    </motion.h1>

                    <motion.p
                        className="text-xl text-gray-300 leading-relaxed"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        Écoles : améliorez les résultats. <br />
                        Entreprises : boostez la QVT. <br />
                        Une solution clé en main, RGPD-friendly.
                    </motion.p>

                    <motion.button
                        className="w-fit px-8 py-4 bg-white text-[#2A2D43] cursor-pointer rounded-full font-bold flex items-center gap-2 hover:bg-accent-cream transition-colors"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.05 }}
                        transition={{ delay: 0.4 }}
                        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                    >
                        Demander une démo
                        <ArrowDown className="w-5 h-5" />
                    </motion.button>
                </div>

                {/* 2.5D Visual */}
                <motion.div
                    className="relative perspective-1000"
                    initial={{ opacity: 0, scale: 0.8, rotateX: 20, rotateY: -20 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 10, rotateY: -10 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    {/* Fake Dashboard */}
                    <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl transform transition-transform hover:rotate-0 duration-500">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-3 h-3 rounded-full bg-red-400" />
                            <div className="w-3 h-3 rounded-full bg-yellow-400" />
                            <div className="w-3 h-3 rounded-full bg-green-400" />
                            <div className="h-2 w-32 bg-white/10 rounded-full ml-auto" />
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-8">
                            <div className="h-24 rounded-xl bg-accent-violet/20 border border-accent-violet/30 p-4">
                                <div className="text-2xl font-bold mb-1">+45%</div>
                                <div className="text-xs text-gray-400">Concentration</div>
                            </div>
                            <div className="h-24 rounded-xl bg-accent-lilac/20 border border-accent-lilac/30 p-4">
                                <div className="text-2xl font-bold mb-1">-2h</div>
                                <div className="text-xs text-gray-400">Temps d'écran</div>
                            </div>
                            <div className="h-24 rounded-xl bg-accent-cream/20 border border-accent-cream/30 p-4">
                                <div className="text-2xl font-bold mb-1">98%</div>
                                <div className="text-xs text-gray-400">Satisfaction</div>
                            </div>
                        </div>

                        {/* Fake Chart */}
                        <div className="h-48 bg-white/5 rounded-xl flex items-end justify-between p-4 gap-2">
                            {[40, 60, 45, 70, 85, 60, 75, 90].map((h, i) => (
                                <motion.div
                                    key={i}
                                    className="w-full bg-accent-violet rounded-t-sm"
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ delay: 1 + i * 0.1, duration: 1 }}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
