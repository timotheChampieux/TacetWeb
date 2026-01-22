"use client";

import { motion } from "framer-motion";

// Placeholder data - In real app, use real images
const team = [
    { name: "Tim", role: "Mobile Lead", type: "Tech" },
    { name: "Joud", role: "Backend Architect", type: "Tech" },
    { name: "Tom", role: "Web Developer", type: "Tech" },
    { name: "Romain", role: "Head of Growth", type: "Impact" },
    { name: "Marco", role: "Partenariats", type: "Impact" },
];

export default function TeamSection() {
    return (
        <section className="py-24 px-8 w-full max-w-7xl mx-auto">
            <h2 className="text-4xl font-display font-bold text-center mb-16">Les Fondateurs</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                {team.map((member, index) => (
                    <motion.div
                        key={member.name}
                        className="group relative h-80 rounded-2xl overflow-hidden bg-white/5 border border-white/10 cursor-pointer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        {/* Hover Content */}
                        <div className="absolute inset-0 bg-accent-violet/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-4 z-10">
                            <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                            <span className="text-accent-cream font-bold uppercase text-sm tracking-widest">{member.role}</span>
                        </div>

                        {/* Base Content (Visual Placeholder) */}
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white/5 to-white/0 group-hover:scale-110 transition-transform duration-500">
                            <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center text-2xl font-bold text-white/30">
                                {member.name[0]}
                            </div>
                        </div>

                        <div className="absolute bottom-4 left-4 text-sm text-gray-400 group-hover:opacity-0 transition-opacity">
                            {member.type}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
