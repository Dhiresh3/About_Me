import { Component, Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Error boundary ensuring graceful fallback if WebGL initialization fails.
 */
class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Interactive multi-layered geometric sculpture responding to mouse pointer and hover state.
 */
function CyberCoreSculpture({ hovered, setHovered }) {
  const groupRef = useRef(null);
  const coreRef = useRef(null);
  const cageRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);

  const orbitalNodes = useMemo(() => {
    const angles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
    return angles.map((angle, i) => ({
      x: Math.cos(angle) * 2.05,
      y: Math.sin(angle * 2) * 0.45,
      z: Math.sin(angle) * 2.05,
      color: i % 2 === 0 ? '#06B6D4' : '#0284C7',
    }));
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const speedBoost = hovered ? 1.65 : 1.0;

    if (groupRef.current) {
      const targetX = state.pointer.y * 0.35;
      const targetY = state.pointer.x * 0.45;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, delta * 3.5);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, delta * 3.5);
      const targetScale = hovered ? 1.07 : 1.0;
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, delta * 5));
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.42 * speedBoost;
      coreRef.current.rotation.x += delta * 0.22 * speedBoost;
    }

    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.3 * speedBoost;
      cageRef.current.rotation.z += delta * 0.18 * speedBoost;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.45 * speedBoost;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.35 * speedBoost;
    }
  });

  return (
    <Float speed={2.2} rotationIntensity={0.35} floatIntensity={0.65}>
      <group
        ref={groupRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Inner Faceted Cyan Crystal */}
        <mesh ref={coreRef} castShadow>
          <icosahedronGeometry args={[1.08, 1]} />
          <meshPhysicalMaterial
            color={hovered ? '#22D3EE' : '#06B6D4'}
            emissive="#0891B2"
            emissiveIntensity={hovered ? 0.35 : 0.2}
            roughness={0.14}
            metalness={0.28}
            clearcoat={1}
            clearcoatRoughness={0.1}
            ior={1.45}
            reflectivity={0.9}
            flatShading
          />
        </mesh>

        {/* Outer Precision Wireframe Geodesic Cage */}
        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshStandardMaterial
            color="#0F172A"
            wireframe
            transparent
            opacity={hovered ? 0.55 : 0.34}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <group rotation={[Math.PI / 3.2, Math.PI / 7, 0]}>
          <mesh ref={ringARef}>
            <torusGeometry args={[2.05, 0.025, 16, 100]} />
            <meshStandardMaterial
              color="#06B6D4"
              metalness={0.65}
              roughness={0.2}
              emissive="#0891B2"
              emissiveIntensity={hovered ? 0.6 : 0.25}
            />
          </mesh>
          {orbitalNodes.map((node, idx) => (
            <mesh key={idx} position={[node.x, node.y, node.z]}>
              <octahedronGeometry args={[0.12, 0]} />
              <meshStandardMaterial
                color={node.color}
                metalness={0.7}
                roughness={0.15}
                emissive={node.color}
                emissiveIntensity={0.35}
              />
            </mesh>
          ))}
        </group>

        {/* Orbital Ring 2 */}
        <group rotation={[-Math.PI / 3.6, -Math.PI / 5, 0]}>
          <mesh ref={ringBRef}>
            <torusGeometry args={[2.35, 0.018, 16, 100]} />
            <meshStandardMaterial
              color="#0F172A"
              metalness={0.8}
              roughness={0.25}
              transparent
              opacity={0.55}
            />
          </mesh>
        </group>

        {/* Subtle Particle Halo */}
        <Sparkles
          count={48}
          scale={5.2}
          size={2.6}
          speed={0.45}
          color="#0891B2"
          opacity={0.65}
        />
      </group>
    </Float>
  );
}

/**
 * Interactive 3D Hero Centerpiece built with React Three Fiber.
 */
export default function HeroCanvas3D() {
  const [hovered, setHovered] = useState(false);

  const fallbackUI = (
    <div className="glass-card flex h-full w-full flex-col items-center justify-center rounded-3xl p-8 text-center">
      <div className="h-32 w-32 animate-pulse rounded-full bg-gradient-to-tr from-cyan-500 to-sky-600 opacity-80 blur-[1px]" />
      <p className="mt-4 font-mono text-xs uppercase tracking-widest text-cyan-800">
        Interactive 3D Core
      </p>
    </div>
  );

  return (
    <div className="relative h-[380px] w-full sm:h-[440px] lg:h-[510px]">
      {/* Soft luminous cyan halo behind the 3D object */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-cyan-400/30 via-sky-300/25 to-blue-400/20 blur-3xl transition-transform duration-700 ${
          hovered ? 'scale-110' : 'scale-100'
        }`}
      />

      <CanvasErrorBoundary fallback={fallbackUI}>
        <Suspense fallback={fallbackUI}>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 6.2], fov: 42 }}
            gl={{ antialias: true, alpha: true }}
            className="cursor-grab active:cursor-grabbing"
          >
            <ambientLight intensity={1.15} />
            <directionalLight position={[5, 6, 5]} intensity={2.2} color="#ffffff" />
            <directionalLight position={[-5, -4, -3]} intensity={1.1} color="#22D3EE" />
            <pointLight position={[0, 3, 2]} intensity={1.4} color="#38BDF8" />

            <CyberCoreSculpture hovered={hovered} setHovered={setHovered} />

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              rotateSpeed={0.65}
              dampingFactor={0.08}
              enableDamping
            />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>

      {/* Interactive HUD hint pill */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2">
        <div className="glass-card-strong inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium text-slate-700">
          <span
            className={`h-2 w-2 rounded-full transition-colors ${
              hovered ? 'bg-cyan-500 shadow-[0_0_8px_#06B6D4]' : 'bg-slate-900'
            }`}
          />
          <span>{hovered ? '3D Mesh Active — Drag to Rotate' : 'Interactive 3D Mesh · Hover or Drag'}</span>
        </div>
      </div>
    </div>
  );
}
