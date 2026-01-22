"use client";

import { motion } from "framer-motion";
import { BarChart3, Lock, Heart, ShieldCheck } from "lucide-react";

export default function BentoGrid() {
    return (
        <section className="py-24 px-8 w-full max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 md:grid-rows-2 gap-6 h-[800px] md:h-[600px]">
                {/* Feature 1: Large Left */}
                <motion.div
                    className="md:col-span-2 md:row-span-2 rounded-3xl bg-white/5 border border-white/10 p-8 flex flex-col justify-between hover:bg-white/10 transition-colors group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                >
                    <div>
                        <div className="w-12 h-12 rounded-full bg-accent-violet/20 flex items-center justify-center mb-6">
                            <BarChart3 className="w-6 h-6 text-accent-violet" />
                        </div>
                        <h3 className="text-3xl font-display font-bold mb-4">Pilotage de la donnée</h3>
                        <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                            Accédez à des vues agrégées par promotion ou par équipe. Analysez les tendances de déconnexion sans jamais compromettre la confidentialité individuelle.
                        </p>
                    </div>
                    <div className="mt-8 h-48 bg-gradient-to-t from-accent-violet/10 to-transparent rounded-xl border border-white/5 relative overflow-hidden">
                        <div className="absolute inset-0 flex items-end justify-around px-4 pb-0">
                            {/* Static decorative bars */}
                            <div className="w-8 h-[40%] bg-accent-violet/40 rounded-t-md" />
                            <div className="w-8 h-[70%] bg-accent-violet/60 rounded-t-md" />
                            <div className="w-8 h-[50%] bg-accent-violet/50 rounded-t-md" />
                            <div className="w-8 h-[90%] bg-accent-violet/80 rounded-t-md" />
                        </div>
                    </div>
                </motion.div>

                {/* Feature 2: Top Right */}
                <motion.div
                    className="rounded-3xl bg-white/5 border border-white/10 p-8 flex flex-col hover:bg-white/10 transition-colors"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <div className="w-12 h-12 rounded-full bg-accent-cream/20 flex items-center justify-center mb-4">
                        <ShieldCheck className="w-6 h-6 text-accent-cream" />
                    </div>
                    <h3 className="text-xl font-display font-bold mb-2">SSO & Intégration</h3>
                    <p className="text-gray-400 text-sm">
                        Compatible avec Microsoft Azure & Google Workspace. Déploiement instantané.
                    </p>
                </motion.div>

                {/* Feature 3: Bottom Right */}
                <motion.div
                    className="rounded-3xl bg-white/5 border border-white/10 p-8 flex flex-col hover:bg-white/10 transition-colors"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="w-12 h-12 rounded-full bg-accent-lilac/20 flex items-center justify-center mb-4">
                        <Heart className="w-6 h-6 text-accent-lilac" />
                    </div>
                    <h3 className="text-xl font-display font-bold mb-2">Marque Employeur</h3>
                    <p className="text-gray-400 text-sm">
                        Montrez concrètement que la santé mentale de vos équipes est une priorité.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
