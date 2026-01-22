"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { X } from "lucide-react";

interface MenuOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

const menuItems = [
    { title: "Accueil", href: "/" },
    { title: "Offre Campus & Pro", href: "/business" },
    { title: "À propos", href: "/about" },
];

export default function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-40 bg-bg-dark/95 backdrop-blur-xl flex flex-col items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <button
                        onClick={onClose}
                        className="absolute top-8 right-8 p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors group"
                        aria-label="Fermer le menu"
                    >
                        <X className="w-8 h-8 text-white group-hover:rotate-90 transition-transform duration-300" />
                    </button>

                    <nav className="flex flex-col items-center gap-12">
                        {menuItems.map((item, index) => (
                            <motion.div
                                key={item.href}
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 50 }}
                                transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
                            >
                                <Link
                                    href={item.href}
                                    onClick={onClose}
                                    className="font-display text-4xl md:text-6xl font-bold text-white hover:text-accent-violet transition-colors relative group"
                                >
                                    {item.title}
                                    <span className="absolute -bottom-2 left-0 w-0 h-1 bg-accent-violet transition-all duration-300 group-hover:w-full" />
                                </Link>
                            </motion.div>
                        ))}
                    </nav>

                    <motion.div
                        className="absolute bottom-12 text-gray-400 font-sans text-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        © 2024 TACET. Tous droits réservés.
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
