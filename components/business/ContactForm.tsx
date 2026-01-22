"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function ContactForm() {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            setStatus('success');
        }, 1500);
    };

    return (
        <section className="py-24 px-8 w-full">
            <div className="max-w-2xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden">
                {/* Glow effect */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent-violet/20 blur-[80px] -z-10" />

                <div className="text-center mb-10">
                    <h2 className="text-3xl font-display font-bold mb-2">Passez à l'action</h2>
                    <p className="text-gray-400">Demandez votre démonstration personnalisée.</p>
                </div>

                {status === 'success' ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-12"
                    >
                        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Send className="w-10 h-10 text-green-400" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Message reçu !</h3>
                        <p className="text-gray-400">Notre équipe vous recontactera sous 24h.</p>
                    </motion.div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold ml-1">Nom complet</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-violet transition-colors"
                                    placeholder="Jean Dupont"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold ml-1">Organisation</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-violet transition-colors"
                                    placeholder="École / Entreprise"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold ml-1">Email professionnel</label>
                            <input
                                type="email"
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-violet transition-colors"
                                placeholder="jean@entreprise.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold ml-1">Type de structure</label>
                            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-violet transition-colors appearance-none">
                                <option className="bg-bg-dark">Entreprise</option>
                                <option className="bg-bg-dark">École / Université</option>
                                <option className="bg-bg-dark">Autre</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'submitting'}
                            className="w-full bg-accent-violet hover:bg-accent-violet/90 text-white font-bold py-4 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                        >
                            {status === 'submitting' ? 'Envoi en cours...' : 'Envoyer la demande'}
                            {!status && <Send className="w-4 h-4" />}
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
}
