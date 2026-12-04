import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

/** Groupe qui suit doucement la souris pour un effet de parallaxe. */
const ParallaxRig = ({ children }: { children: React.ReactNode }) => {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, x * 0.35, 3, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -y * 0.2, 3, delta);
  });
  return <group ref={group}>{children}</group>;
};

/** Noyau central : sphère organique orange qui respire. */
const Core = () => {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (mesh.current) mesh.current.rotation.y += delta * 0.15;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={mesh} scale={1.55}>
        <icosahedronGeometry args={[1, 24]} />
        <MeshDistortMaterial
          color="#f97316"
          emissive="#7c2d12"
          emissiveIntensity={0.35}
          roughness={0.15}
          metalness={0.45}
          distort={0.38}
          speed={1.6}
        />
      </mesh>
    </Float>
  );
};

/** Anneaux orbitaux métalliques. */
const Rings = () => {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (a.current) {
      a.current.rotation.x += delta * 0.25;
      a.current.rotation.y += delta * 0.1;
    }
    if (b.current) {
      b.current.rotation.y -= delta * 0.2;
      b.current.rotation.z += delta * 0.12;
    }
  });
  return (
    <>
      <mesh ref={a} rotation={[1.2, 0, 0]}>
        <torusGeometry args={[2.6, 0.025, 16, 160]} />
        <meshStandardMaterial color="#fdba74" metalness={1} roughness={0.2} emissive="#f97316" emissiveIntensity={0.6} />
      </mesh>
      <mesh ref={b} rotation={[0.4, 0.6, 0]}>
        <torusGeometry args={[3.2, 0.015, 16, 200]} />
        <meshStandardMaterial color="#cbd5e1" metalness={1} roughness={0.3} />
      </mesh>
    </>
  );
};

/** Petites formes en orbite, une par métier (informatique, papeterie, imprimerie...). */
const Satellites = () => {
  const group = useRef<THREE.Group>(null);
  const items = useMemo(
    () => [
      { kind: 'box', radius: 3.4, angle: 0, y: 0.8, color: '#f8fafc' },
      { kind: 'oct', radius: 3.0, angle: 1.3, y: -1.1, color: '#fb923c' },
      { kind: 'torus', radius: 3.7, angle: 2.6, y: 0.2, color: '#94a3b8' },
      { kind: 'box', radius: 3.1, angle: 3.9, y: 1.4, color: '#fbbf24' },
      { kind: 'oct', radius: 3.5, angle: 5.1, y: -0.6, color: '#e2e8f0' },
    ],
    []
  );
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.18;
  });
  return (
    <group ref={group}>
      {items.map((it, i) => (
        <Float key={i} speed={2 + i * 0.3} rotationIntensity={2} floatIntensity={1.2}>
          <group position={[Math.cos(it.angle) * it.radius, it.y, Math.sin(it.angle) * it.radius]}>
            {it.kind === 'box' && (
              <RoundedBox args={[0.42, 0.42, 0.42]} radius={0.06}>
                <meshStandardMaterial color={it.color} metalness={0.3} roughness={0.25} />
              </RoundedBox>
            )}
            {it.kind === 'oct' && (
              <mesh>
                <octahedronGeometry args={[0.3]} />
                <meshStandardMaterial color={it.color} metalness={0.6} roughness={0.2} flatShading />
              </mesh>
            )}
            {it.kind === 'torus' && (
              <mesh>
                <torusGeometry args={[0.22, 0.08, 16, 48]} />
                <meshStandardMaterial color={it.color} metalness={0.9} roughness={0.15} />
              </mesh>
            )}
          </group>
        </Float>
      ))}
    </group>
  );
};

const HeroScene = () => (
  <Canvas
    camera={{ position: [0, 0, 8.5], fov: 45 }}
    dpr={[1, 1.75]}
    gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
  >
    <ambientLight intensity={0.35} />
    <directionalLight position={[5, 5, 5]} intensity={1.6} color="#ffffff" />
    <pointLight position={[-4, -2, 3]} intensity={30} color="#f97316" />
    <pointLight position={[4, 3, -2]} intensity={20} color="#38bdf8" />
    <ParallaxRig>
      <Core />
      <Rings />
      <Satellites />
    </ParallaxRig>
    <Sparkles count={90} scale={[14, 8, 6]} size={2.2} speed={0.35} color="#fdba74" opacity={0.8} />
  </Canvas>
);

export default HeroScene;
