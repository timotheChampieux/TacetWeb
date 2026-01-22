"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "./LoadingScreen";
import Header from "./Header";
import MenuOverlay from "./MenuOverlay";

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isLoading, setIsLoading] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        // Simulate initial loading
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    // Close menu on route change
    useEffect(() => {
        setIsMenuOpen(false);
    }, [pathname]);

    return (
        <>
            <AnimatePresence mode="wait">
                {isLoading && <LoadingScreen key="loader" />}
            </AnimatePresence>

            {!isLoading && (
                <>
                    <Header onMenuOpen={() => setIsMenuOpen(true)} />
                    <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
                    <main className={`min-h-screen ${pathname !== '/' ? 'pt-20' : ''}`}>
                        {children}
                    </main>
                </>
            )}
        </>
    );
}
