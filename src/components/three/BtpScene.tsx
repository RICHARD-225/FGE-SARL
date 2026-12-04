import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

type Building = { x: number; z: number; w: number; d: number; h: number; delay: number; accent: boolean };

/** Petit générateur pseudo-aléatoire déterministe : la ville est la même à chaque visite. */
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

/** Immeuble qui « pousse » depuis le sol au chargement. */
const Tower = ({ b }: { b: Building }) => {
  const ref = useRef<THREE.Group>(null);
  const start = useRef<number | null>(null);
  useFrame((state) => {
    if (!ref.current) return;
    if (start.current === null) start.current = state.clock.elapsedTime;
    const t = Math.min(Math.max((state.clock.elapsedTime - start.current - b.delay) / 1.4, 0), 1);
    const eased = 1 - Math.pow(1 - t, 3);
    ref.current.scale.y = Math.max(eased, 0.001);
  });
  return (
    <group ref={ref} position={[b.x, 0, b.z]}>
      <mesh position={[0, b.h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[b.w, b.h, b.d]} />
        <meshStandardMaterial color={b.accent ? '#334155' : '#1e293b'} metalness={0.4} roughness={0.5} />
      </mesh>
      {/* bandeaux lumineux façon fenêtres */}
      {Array.from({ length: Math.floor(b.h / 0.55) }).map((_, i) => (
        <mesh key={i} position={[0, 0.35 + i * 0.55, b.d / 2 + 0.002]}>
          <planeGeometry args={[b.w * 0.8, 0.08]} />
          <meshBasicMaterial color={b.accent ? '#fb923c' : '#fde68a'} transparent opacity={b.accent ? 0.9 : 0.35} />
        </mesh>
      ))}
      <mesh position={[0, b.h + 0.02, 0]}>
        <boxGeometry args={[b.w + 0.04, 0.04, b.d + 0.04]} />
        {b.accent ? (
          <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.6} />
        ) : (
          <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.4} />
        )}
      </mesh>
    </group>
  );
};

/** Grue de chantier dont la flèche tourne lentement. */
const Crane = () => {
  const jib = useRef<THREE.Group>(null);
  const hook = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (jib.current) jib.current.rotation.y += delta * 0.25;
    if (hook.current) hook.current.position.y = -1.2 - Math.sin(state.clock.elapsedTime * 0.8) * 0.6;
  });
  const yellow = <meshStandardMaterial color="#f59e0b" metalness={0.5} roughness={0.35} />;
  return (
    <group position={[1.6, 0, -0.6]}>
      <mesh position={[0, 3, 0]}>
        <boxGeometry args={[0.18, 6, 0.18]} />
        {yellow}
      </mesh>
      <group ref={jib} position={[0, 6, 0]}>
        <mesh position={[1.3, 0, 0]}>
          <boxGeometry args={[4.2, 0.14, 0.14]} />
          {yellow}
        </mesh>
        <mesh position={[-0.9, -0.15, 0]}>
          <boxGeometry args={[0.5, 0.35, 0.35]} />
          <meshStandardMaterial color="#475569" />
        </mesh>
        <mesh position={[2.9, -0.6, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 1.2]} />
          <meshBasicMaterial color="#cbd5e1" />
        </mesh>
        <mesh ref={hook} position={[2.9, -1.2, 0]}>
          <boxGeometry args={[0.25, 0.25, 0.25]} />
          <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.4} />
        </mesh>
      </group>
    </group>
  );
};

const City = () => {
  const rig = useRef<THREE.Group>(null);
  const buildings = useMemo<Building[]>(() => {
    const rand = seeded(42);
    const list: Building[] = [];
    for (let gx = -4; gx <= 4; gx++) {
      for (let gz = -4; gz <= 3; gz++) {
        if (rand() < 0.35) continue;
        if (Math.abs(gx - 1) < 1 && Math.abs(gz) < 1) continue; // place de la grue
        const dist = Math.hypot(gx, gz);
        list.push({
          x: gx * 1.1,
          z: gz * 1.1,
          w: 0.6 + rand() * 0.3,
          d: 0.6 + rand() * 0.3,
          h: Math.max(0.6, (4.5 - dist * 0.6) * (0.5 + rand())),
          delay: dist * 0.12 + rand() * 0.3,
          accent: rand() > 0.82,
        });
      }
    }
    return list;
  }, []);

  useFrame((state, delta) => {
    if (!rig.current) return;
    rig.current.rotation.y += delta * 0.05;
    const targetX = state.pointer.y * 0.08;
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, targetX, 2, delta);
  });

  return (
    <group ref={rig} position={[0, -1.6, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[9, 64]} />
        <meshStandardMaterial color="#0b1120" />
      </mesh>
      <gridHelper args={[18, 36, '#f97316', '#1e293b']} position={[0, 0.01, 0]} />
      {buildings.map((b, i) => (
        <Tower key={i} b={b} />
      ))}
      <Crane />
    </group>
  );
};

const BtpScene = () => (
  <Canvas
    shadows
    camera={{ position: [12, 8.5, 12], fov: 38 }}
    dpr={[1, 1.75]}
    gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    onCreated={({ camera }) => camera.lookAt(0, 0.6, 0)}
  >
    <fog attach="fog" args={['#070b16', 12, 26]} />
    <ambientLight intensity={0.4} />
    <directionalLight
      position={[6, 10, 4]}
      intensity={1.8}
      castShadow
      shadow-mapSize={[1024, 1024]}
      shadow-camera-left={-10}
      shadow-camera-right={10}
      shadow-camera-top={10}
      shadow-camera-bottom={-10}
    />
    <pointLight position={[-5, 3, -3]} intensity={25} color="#f97316" />
    <City />
    <Sparkles count={60} scale={[16, 8, 16]} size={2} speed={0.25} color="#fdba74" opacity={0.6} />
  </Canvas>
);

export default BtpScene;
