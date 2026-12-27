"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";

function CyberSphere({ isMobile }: { isMobile: boolean }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (outerRef.current) {
      outerRef.current.rotation.y += dt * 0.22;
      outerRef.current.rotation.x += dt * 0.1;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.3;
      innerRef.current.rotation.z += dt * 0.12;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.35;
      ring1Ref.current.rotation.x = Math.PI * 0.35 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * 0.28;
      ring2Ref.current.rotation.y = Math.PI * 0.25 + Math.cos(state.clock.elapsedTime * 0.4) * 0.1;
    }
    if (groupRef.current && !isMobile) {
      const targetX = state.pointer.x * 0.35;
      const targetY = state.pointer.y * 0.25;
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.05);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05);
    }
  });

  return (
    <group ref={groupRef} scale={isMobile ? 0.82 : 1.08}>
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
        {/* Outer wireframe geodesic sphere */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.65, 2]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.32} />
        </mesh>

        {/* Inner glowing violet/blue geometric core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#4f46e5"
            emissive="#6366f1"
            emissiveIntensity={0.9}
            roughness={0.25}
            metalness={0.8}
            wireframe
          />
        </mesh>

        {/* Solid dark core */}
        <mesh>
          <sphereGeometry args={[0.72, 32, 32]} />
          <meshStandardMaterial
            color="#060b19"
            emissive="#0ea5e9"
            emissiveIntensity={0.25}
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>

        {/* Orbiting neon cyan ring */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.15, 0.018, 16, 100]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.65} />
        </mesh>

        {/* Orbiting neon violet ring */}
        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.45, 0.015, 16, 100]} />
          <meshBasicMaterial color="#a855f7" transparent opacity={0.5} />
        </mesh>
      </Float>

      <Sparkles
        count={isMobile ? 35 : 75}
        scale={5.5}
        size={1.8}
        speed={0.35}
        color="#38bdf8"
        opacity={0.65}
      />
    </group>
  );
}

export default function FuturisticHero3D() {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (reducedMotion) {
    return (
      <div
        aria-hidden
        className="w-full h-full rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22),rgba(139,92,246,0.12)_45%,transparent_70%)]"
      />
    );
  }

  return (
    <div className="w-full h-full" aria-hidden>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.4], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[4, 4, 4]} intensity={2.2} color="#38bdf8" />
        <pointLight position={[-4, -3, 2]} intensity={1.8} color="#a855f7" />
        <Suspense fallback={null}>
          <CyberSphere isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
