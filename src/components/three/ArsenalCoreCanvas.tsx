import { Component, type ComponentRef, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

class CanvasFallbackBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function LiquidNeuralOrb({ accentHex }: { accentHex: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring1MatRef = useRef<THREE.MeshBasicMaterial>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const ring3MatRef = useRef<THREE.MeshBasicMaterial>(null);
  const coreMatRef = useRef<ComponentRef<typeof MeshDistortMaterial>>(null);
  const targetColor = useRef(new THREE.Color(accentHex));

  useEffect(() => {
    targetColor.current.set(accentHex);
  }, [accentHex]);

  const satelliteAngles = useMemo(() => [0, 1.57, 3.14, 4.71], []);

  useFrame((state, delta) => {
    const px = state.pointer.x * 0.45;
    const py = state.pointer.y * 0.35;

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, py * 0.85, 0.06);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -px * 0.45, 0.06);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.42;
    }

    if (ring1MatRef.current) {
      ring1MatRef.current.color.lerp(targetColor.current, 0.08);
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.3;
      ring2Ref.current.rotation.y += delta * 0.22;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.z -= delta * 0.26;
    }

    if (ring3MatRef.current) {
      ring3MatRef.current.color.lerp(targetColor.current, 0.08);
    }

    if (coreMatRef.current) {
      coreMatRef.current.color.lerp(targetColor.current, 0.08);
      coreMatRef.current.emissive.lerp(targetColor.current, 0.08);
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 5, 5]} intensity={2.1} color="#ffffff" />
      <pointLight position={[-4, -3, 3]} intensity={2.0} color={accentHex} />
      <pointLight position={[3, 4, -2]} intensity={1.6} color="#a78bfa" />

      <Sparkles
        count={42}
        scale={4.2}
        size={2.2}
        speed={0.45}
        opacity={0.75}
        color={accentHex}
      />

      <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.55}>
        <group ref={groupRef}>
          {/* Sculpted Liquid-Metal / Glass Morphing Neural Orb */}
          <mesh>
            <sphereGeometry args={[1.08, 64, 64]} />
            <MeshDistortMaterial
              ref={coreMatRef}
              color={accentHex}
              emissive={accentHex}
              emissiveIntensity={0.28}
              roughness={0.14}
              metalness={0.85}
              distort={0.34}
              speed={2.4}
            />
          </mesh>

          {/* Tilted Luminous Orbital Ring 1 + Satellite Spheres */}
          <group ref={ring1Ref} rotation={[Math.PI / 2.6, 0.35, 0]}>
            <mesh>
              <torusGeometry args={[1.62, 0.018, 16, 120]} />
              <meshBasicMaterial ref={ring1MatRef} color={accentHex} transparent opacity={0.72} />
            </mesh>
            {satelliteAngles.map((a) => (
              <mesh key={a} position={[Math.cos(a) * 1.62, Math.sin(a) * 1.62, 0]}>
                <sphereGeometry args={[0.065, 20, 20]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive={accentHex}
                  emissiveIntensity={1.2}
                  roughness={0.1}
                />
              </mesh>
            ))}
          </group>

          {/* Counter-Tilted Orbital Ring 2 */}
          <mesh ref={ring2Ref} rotation={[-Math.PI / 3.1, -0.55, 0.25]}>
            <torusGeometry args={[1.95, 0.014, 16, 120]} />
            <meshBasicMaterial color="#cbd5e1" transparent opacity={0.38} />
          </mesh>

          {/* Outer Halo Ring 3 */}
          <mesh ref={ring3Ref} rotation={[0.45, Math.PI / 4, -0.35]}>
            <torusGeometry args={[2.22, 0.01, 16, 120]} />
            <meshBasicMaterial ref={ring3MatRef} color={accentHex} transparent opacity={0.35} />
          </mesh>
        </group>
      </Float>
    </>
  );
}

export function ArsenalCoreCanvas({ accentHex }: { accentHex: string }) {
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  if (!enabled) {
    return (
      <div className="flex h-60 w-full items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--bg)]/40">
        <div
          className="h-28 w-28 rounded-full"
          style={{
            background: `radial-gradient(circle at 35% 35%, #fff, ${accentHex})`,
            boxShadow: `0 0 48px ${accentHex}55`,
          }}
        />
      </div>
    );
  }

  return (
    <div className="relative h-64 w-full sm:h-72">
      {/* Soft radial backlight glow behind the 3D orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full blur-3xl transition-colors duration-700"
        style={{ background: `radial-gradient(circle, ${accentHex}33 0%, transparent 70%)` }}
      />
      <CanvasFallbackBoundary>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <LiquidNeuralOrb accentHex={accentHex} />
        </Canvas>
      </CanvasFallbackBoundary>
    </div>
  );
}
