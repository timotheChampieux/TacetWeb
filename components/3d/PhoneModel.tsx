"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF, useScroll, useTexture } from "@react-three/drei";
import { useStore } from "@/store/useStore";
import * as THREE from "three";
import { dampC } from "maath/easing";

export default function PhoneModel() {
    const meshRef = useRef<THREE.Group>(null);
    const scroll = useScroll();
    const phoneMode = useStore((state) => state.phoneMode);
    const { gl } = useThree();

    // Load the GLTF model
    const { scene, nodes, materials } = useGLTF("/iPhone14Pro.glb");

    // Load all textures
    const [focusTexture, rewardsTexture, statsTexture, logoTexture] = useTexture([
        "/focus_wallpaper.svg",
        "/rewards_wallpaper.svg",
        "/stats_wallpaper.svg",
        "/idle_wallpaper.svg"
    ]);

    // Configuration helper
    const configureTexture = (texture: THREE.Texture) => {
        texture.flipY = false;
        texture.anisotropy = gl.capabilities.getMaxAnisotropy();
        texture.generateMipmaps = true;
        texture.minFilter = THREE.LinearMipMapLinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.wrapS = THREE.ClampToEdgeWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
    };

    configureTexture(focusTexture);
    configureTexture(rewardsTexture);
    configureTexture(statsTexture);
    configureTexture(logoTexture);

    // Fix Logo Distortion (Wide logo on tall screen)
    logoTexture.repeat.set(1, 4); // Scale vertically (zoom out) to fit width properly
    // logoTexture.offset.set(0, 0); // Center is handled below?
    // Center the texture
    logoTexture.center.set(0.5, 0.5);



    useFrame((state, delta) => {
        if (!meshRef.current) return;

        // Scroll animation
        const offset = scroll.offset;

        // Rotation: Float gently
        meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
        meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.3) * 0.05;

        // Scroll Logic: Entry -> Sticky Hold -> Exit
        const targetZ = 1.0;
        let targetY = 0;

        if (offset < 0.2) {
            // Entry Animation
            targetY = THREE.MathUtils.lerp(-0.6, -0.4, offset / 0.2);
        } else if (offset < 0.4) {
            // Sticky Position
            targetY = -0.45;
        } else {
            // Exit Animation (Sync with content scroll)
            const exitProgress = (offset - 0.4) / 0.4;
            targetY = THREE.MathUtils.lerp(-0.4, 5.0, exitProgress);
        }

        meshRef.current.position.y = targetY;
        meshRef.current.position.z = targetZ;

        // Screen color/texture transition based on mode
        scene.traverse((child) => {
            if (child instanceof THREE.Mesh) {
                const matName = child.material.name.toLowerCase();
                if (child.material && (matName.includes("screen") || matName.includes("display"))) {

                    let targetTexture = null;
                    if (phoneMode === 'focus') targetTexture = focusTexture;
                    if (phoneMode === 'rewards') targetTexture = rewardsTexture;
                    if (phoneMode === 'stats') targetTexture = statsTexture;

                    if (targetTexture) {
                        // Apply texture
                        if (child.material.map !== targetTexture) {
                            child.material.map = targetTexture;
                            child.material.color.set(0xffffff);

                            // Important: Disable tone mapping to show exact colors
                            child.material.toneMapped = false;

                            // Use emissive to ensure visibility but rely on toneMapped=false for color accuracy
                            child.material.emissiveMap = targetTexture;
                            child.material.emissive.set(0xffffff);
                            child.material.emissiveIntensity = 1.0;

                            child.material.needsUpdate = true;
                        }
                    } else {
                        // Idle Mode: Show Idle Wallpaper (Logo + Soft Purple BG)
                        if (child.material.map !== logoTexture) {
                            child.material.map = logoTexture;

                            // Important: Disable tone mapping to show exact colors
                            child.material.toneMapped = false;

                            // Use emissive to ensure visibility
                            child.material.emissiveMap = logoTexture;
                            child.material.emissive.set(0xffffff);
                            child.material.emissiveIntensity = 1.0;

                            // Reset color to white so texture matches SVG exactly
                            child.material.color.set(0xffffff);

                            child.material.needsUpdate = true;
                        }
                    }
                }
            }
        });
    });

    return (
        <group ref={meshRef}>
            <primitive object={scene} scale={1} rotation={[0, 0, 0]} />
        </group>
    );
}

useGLTF.preload("/iPhone14Pro.glb");
