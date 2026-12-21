import { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { Group } from 'three';

const RobotModel = () => {
  const groupRef = useRef<Group>(null);
  const headRef = useRef<Group>(null);
  const coreRef = useRef<Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.45) * 0.35 + t * 0.12;
      groupRef.current.position.y = -0.15 + Math.sin(t * 1.4) * 0.06;
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.8) * 0.18;
    }
    if (coreRef.current) {
      coreRef.current.rotation.z = t * 0.9;
    }
  });

  return (
    <group>
      {/* Floating holo pedestal ring */}
      <mesh position={[0, -2.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.2, 1.38, 48]} />
        <meshBasicMaterial color="#00e5ff" transparent opacity={0.5} />
      </mesh>
      <mesh position={[0, -2.26, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.6, 1.66, 48]} />
        <meshBasicMaterial color="#39ff14" transparent opacity={0.35} />
      </mesh>

      <group ref={groupRef} position={[0, -0.15, 0]}>
        {/* Upper Torso Armor */}
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[1.28, 1.1, 0.66]} />
          <meshStandardMaterial color="#192544" roughness={0.28} metalness={0.72} />
        </mesh>

        {/* Waist / Abdomen */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.38, 0.45, 0.55, 16]} />
          <meshStandardMaterial color="#0f172a" roughness={0.4} metalness={0.65} />
        </mesh>

        {/* Pelvis */}
        <mesh position={[0, -0.82, 0]}>
          <boxGeometry args={[0.98, 0.34, 0.52]} />
          <meshStandardMaterial color="#192544" roughness={0.3} metalness={0.7} />
        </mesh>

        {/* Glowing Chest Core */}
        <group ref={coreRef} position={[0, 0.32, 0.345]}>
          <mesh>
            <ringGeometry args={[0.14, 0.21, 24]} />
            <meshBasicMaterial color="#00e5ff" />
          </mesh>
          <mesh>
            <circleGeometry args={[0.1, 24]} />
            <meshBasicMaterial color="#39ff14" />
          </mesh>
        </group>

        {/* Neck */}
        <mesh position={[0, 0.92, 0]}>
          <cylinderGeometry args={[0.18, 0.22, 0.26, 16]} />
          <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.75} />
        </mesh>

        {/* Head Assembly */}
        <group ref={headRef} position={[0, 1.38, 0]}>
          <mesh>
            <sphereGeometry args={[0.44, 32, 24]} />
            <meshStandardMaterial color="#213158" roughness={0.24} metalness={0.78} />
          </mesh>
          {/* Glowing Visor */}
          <mesh position={[0, 0.04, 0.34]}>
            <boxGeometry args={[0.56, 0.17, 0.16]} />
            <meshStandardMaterial
              color="#00e5ff"
              emissive="#00e5ff"
              emissiveIntensity={1.6}
              roughness={0.05}
            />
          </mesh>
          {/* Eye accents */}
          <mesh position={[-0.14, 0.04, 0.43]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color="#39ff14" emissive="#39ff14" emissiveIntensity={2} />
          </mesh>
          <mesh position={[0.14, 0.04, 0.43]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color="#39ff14" emissive="#39ff14" emissiveIntensity={2} />
          </mesh>
          {/* Side ear sensors */}
          <mesh position={[-0.45, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.11, 0.11, 0.08, 16]} />
            <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[0.45, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.11, 0.11, 0.08, 16]} />
            <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={0.6} />
          </mesh>
        </group>

        {/* Left Arm */}
        <group position={[-0.86, 0.52, 0]}>
          <mesh>
            <sphereGeometry args={[0.24, 20, 20]} />
            <meshStandardMaterial color="#24355e" roughness={0.28} metalness={0.75} />
          </mesh>
          <mesh position={[-0.04, -0.52, 0]}>
            <boxGeometry args={[0.26, 0.85, 0.28]} />
            <meshStandardMaterial color="#192544" roughness={0.3} metalness={0.7} />
          </mesh>
          <mesh position={[-0.04, -1.0, 0]}>
            <sphereGeometry args={[0.13, 16, 16]} />
            <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={0.8} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group position={[0.86, 0.52, 0]}>
          <mesh>
            <sphereGeometry args={[0.24, 20, 20]} />
            <meshStandardMaterial color="#24355e" roughness={0.28} metalness={0.75} />
          </mesh>
          <mesh position={[0.04, -0.52, 0]}>
            <boxGeometry args={[0.26, 0.85, 0.28]} />
            <meshStandardMaterial color="#192544" roughness={0.3} metalness={0.7} />
          </mesh>
          <mesh position={[0.04, -1.0, 0]}>
            <sphereGeometry args={[0.13, 16, 16]} />
            <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={0.8} />
          </mesh>
        </group>

        {/* Left Leg */}
        <group position={[-0.3, -1.35, 0]}>
          <mesh>
            <boxGeometry args={[0.34, 0.92, 0.36]} />
            <meshStandardMaterial color="#192544" roughness={0.3} metalness={0.7} />
          </mesh>
          <mesh position={[0, -0.58, 0.1]}>
            <boxGeometry args={[0.4, 0.22, 0.62]} />
            <meshStandardMaterial color="#24355e" roughness={0.28} metalness={0.76} />
          </mesh>
        </group>

        {/* Right Leg */}
        <group position={[0.3, -1.35, 0]}>
          <mesh>
            <boxGeometry args={[0.34, 0.92, 0.36]} />
            <meshStandardMaterial color="#192544" roughness={0.3} metalness={0.7} />
          </mesh>
          <mesh position={[0, -0.58, 0.1]}>
            <boxGeometry args={[0.4, 0.22, 0.62]} />
            <meshStandardMaterial color="#24355e" roughness={0.28} metalness={0.76} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

export default function HeroRobot3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-[360px] md:h-[420px] rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] flex items-center justify-center text-sm text-[var(--muted)]">
        Loading 3D Humanoid Model...
      </div>
    );
  }

  return (
    <div className="relative w-full h-[360px] md:h-[420px] rounded-2xl border border-[var(--glass-border)] bg-[rgba(5,9,22,0.75)] overflow-hidden shadow-2xl">
      <div className="absolute top-3 left-4 z-10 flex items-center gap-2 text-[11px] uppercase tracking-widest text-[var(--accent-cyan)]">
        <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
        Interactive 3D • Drag to rotate
      </div>
      <Canvas camera={{ position: [0, 0.4, 6.2], fov: 44 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.75} color="#dce7ff" />
        <directionalLight position={[5, 8, 7]} intensity={1.6} color="#ffffff" />
        <directionalLight position={[-6, 2, -4]} intensity={1.1} color="#39ff14" />
        <pointLight position={[0, 1.8, 3]} intensity={1.8} color="#00e5ff" />
        <OrbitControls enableDamping dampingFactor={0.06} enablePan={false} enableZoom={false} />
        <RobotModel />
      </Canvas>
    </div>
  );
}
