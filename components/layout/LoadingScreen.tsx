"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function LoadingScreen() {
    return (
        <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-dark"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mb-12"
            >
                <Image
                    src="/Logo_Tacet_INVERTED_NoBG.svg"
                    alt="TACET"
                    width={300}
                    height={90}
                    className="w-64 md:w-80 h-auto"
                    priority
                />
            </motion.div>

            <div className="w-64 h-1 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-accent-violet shadow-[0_0_15px_rgba(139,92,246,0.5)]"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2.2, ease: "easeInOut" }}
                />
            </div>

            <motion.p
                className="mt-4 text-sm text-gray-400 font-sans tracking-widest uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
            >
                Déconnectez vous...
            </motion.p>
        </motion.div>
    );
}
