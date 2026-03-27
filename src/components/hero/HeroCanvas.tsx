"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";
import { useMemo, useRef } from "react";

function usePointerNdc() {
  const { viewport } = useThree();
  const ndc = useRef(new THREE.Vector2(0, 0));

  return {
    ndc,
    viewport,
  };
}

function Head() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { ndc } = usePointerNdc();

  useFrame(({ pointer }) => {
    ndc.current.set(pointer.x, pointer.y);
    const mesh = meshRef.current;
    if (!mesh) return;

    const targetY = Math.atan2(ndc.current.x, 1) * 0.6;
    const targetX = Math.atan2(ndc.current.y, 1) * 0.35;
    mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, targetY, 0.12);
    mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, -targetX, 0.12);
  });

  return (
    <mesh ref={meshRef} castShadow>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial color="#d8d8d8" roughness={0.55} metalness={0.05} />
    </mesh>
  );
}

function Eyes() {
  const leftRef = useRef<THREE.Mesh>(null);
  const rightRef = useRef<THREE.Mesh>(null);

  const eyePositions = useMemo(
    () => ({
      left: new THREE.Vector3(-0.35, 0.2, 0.9),
      right: new THREE.Vector3(0.35, 0.2, 0.9),
    }),
    [],
  );

  useFrame(({ pointer }) => {
    const lookX = THREE.MathUtils.clamp(pointer.x * 0.18, -0.18, 0.18);
    const lookY = THREE.MathUtils.clamp(pointer.y * 0.12, -0.12, 0.12);

    for (const ref of [leftRef, rightRef]) {
      const m = ref.current;
      if (!m) continue;
      m.position.x = (m.userData.base as THREE.Vector3).x + lookX;
      m.position.y = (m.userData.base as THREE.Vector3).y + lookY;
    }
  });

  return (
    <group>
      <mesh
        ref={leftRef}
        position={eyePositions.left}
        userData={{ base: eyePositions.left }}
      >
        <sphereGeometry args={[0.14, 32, 32]} />
        <meshStandardMaterial color="#ffffff" roughness={0.2} />
      </mesh>
      <mesh
        ref={rightRef}
        position={eyePositions.right}
        userData={{ base: eyePositions.right }}
      >
        <sphereGeometry args={[0.14, 32, 32]} />
        <meshStandardMaterial color="#ffffff" roughness={0.2} />
      </mesh>

      <mesh position={[-0.35, 0.2, 1.02]}>
        <sphereGeometry args={[0.06, 24, 24]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[0.35, 0.2, 1.02]}>
        <sphereGeometry args={[0.06, 24, 24]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
    </group>
  );
}

function GlowPlane() {
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(({ pointer }) => {
    const m = matRef.current;
    if (!m) return;
    const intensity = 0.18 + (Math.abs(pointer.x) + Math.abs(pointer.y)) * 0.18;
    m.opacity = THREE.MathUtils.lerp(m.opacity, intensity, 0.08);
  });

  return (
    <mesh position={[0, 0, -1.5]}>
      <planeGeometry args={[8, 4]} />
      <meshBasicMaterial
        ref={matRef}
        color="#7c3aed"
        transparent
        opacity={0.22}
      />
    </mesh>
  );
}

export function HeroCanvas() {
  return (
    <div className="relative h-[360px] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-white/10 dark:bg-zinc-950">
      <Canvas
        shadows
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 3, 5]} intensity={1.1} castShadow />
        <Environment preset="city" />

        <GlowPlane />
        <group position={[0, -0.1, 0]}>
          <Head />
          <Eyes />
        </group>
      </Canvas>
    </div>
  );
}

