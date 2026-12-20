import { Component, type ReactNode, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PointMaterial, Points } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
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

function AmbientParticles({ isMobile }: { isMobile: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = isMobile ? 160 : 380;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4.5 + ((i * 73) % 100) * 0.08;
      const theta = ((i * 137.5) % 360) * (Math.PI / 180);
      const phi = (((i * 29) % 180) - 90) * (Math.PI / 180);
      positions[i * 3] = r * Math.cos(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * 0.72;
      positions[i * 3 + 2] = r * Math.cos(phi) * Math.sin(theta) - 2.5;
    }
    return positions;
  }, [isMobile]);

  useFrame((state, delta) => {
    const pointerX = state.pointer.x * 0.14;
    const pointerY = state.pointer.y * 0.12;

    if (pointsRef.current) {
      pointsRef.current.rotation.y -= delta * 0.022;
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        -pointerY * 0.35,
        0.03
      );
      pointsRef.current.rotation.z = THREE.MathUtils.lerp(
        pointsRef.current.rotation.z,
        pointerX * 0.25,
        0.03
      );
    }
  });

  return (
    <Points ref={pointsRef} positions={particlePositions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#93c5fd"
        size={isMobile ? 0.028 : 0.022}
        sizeAttenuation
        depthWrite={false}
        opacity={0.42}
      />
    </Points>
  );
}

export function HeroBackdropCanvas() {
  const [canRender3D] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  });

  if (!canRender3D) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-75">
      <WebGLErrorBoundary>
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 7.4], fov: 45 }}
          gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
        >
          <AmbientParticles isMobile={isMobile} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
