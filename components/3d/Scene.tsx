"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, ScrollControls, Scroll, useScroll } from "@react-three/drei";
import PhoneModel from "./PhoneModel";
import { useEffect, Suspense } from "react";

interface SceneProps {
    children?: React.ReactNode;
}

function ScrollSnapManager() {
    const scroll = useScroll();
    useEffect(() => {
        if (scroll.el) {
            scroll.el.style.scrollSnapType = 'y mandatory';
            // Optional: scroll-padding if header overlays?
        }
    }, [scroll.el]);
    return null;
}

export default function Scene({ children }: SceneProps) {
    useEffect(() => {
        // Prevent double scrollbar only when ScrolLControls are active (Home page)
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = '';
        };
    }, []);

    return (
        <div className="h-screen w-full relative z-10 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <Suspense fallback={null}>
                    <Environment preset="night" />
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />

                    <ScrollControls pages={2.6} damping={0.3}>
                        {/* 3D Content Layer */}
                        <PhoneModel />
                        <ScrollSnapManager />

                        {/* HTML Overlay Layer */}
                        <Scroll html style={{ width: '100%' }}>
                            {children}
                        </Scroll>
                    </ScrollControls>
                </Suspense>
            </Canvas>
        </div>
    );
}
