"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";

interface HeaderProps {
    onMenuOpen: () => void;
}

export default function Header({ onMenuOpen }: HeaderProps) {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center pointer-events-none">
            <Link href="/" className="pointer-events-auto">
                <Image
                    src="/Logo_Tacet_INVERTED_NoBG.svg"
                    alt="TACET Logo"
                    width={150}
                    height={45}
                    className="h-16 w-auto"
                />
            </Link>

            <button
                onClick={onMenuOpen}
                className="pointer-events-auto p-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors group cursor-pointer"
                aria-label="Ouvrir le menu"
            >
                <Menu className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            </button>
        </header>
    );
}
