import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function BrassLanternMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const flameRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const haloRef = useRef<THREE.Points>(null);

  // Orbiting golden dust / firefly particles around the lantern
  const particlePositions = useMemo(() => {
    const count = 46;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.6;
      const radius = 1.25 + Math.random() * 1.15;
      const y = (Math.random() - 0.5) * 2.8;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return arr;
  }, []);

  // Brass guard bars radially spaced
  const barAngles = useMemo(() => [0, 1, 2, 3, 4, 5].map((i) => (i * Math.PI) / 3), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Gentle levitation + continuous rotation + smooth mouse follow
      groupRef.current.position.y = Math.sin(t * 1.15) * 0.14;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        t * 0.28 + state.pointer.x * 0.55,
        0.06
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.25 + 0.08,
        0.06
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -state.pointer.x * 0.14,
        0.06
      );
    }

    // Warm living candle-flame flicker
    const flicker = 1 + Math.sin(t * 7.3) * 0.07 + Math.cos(t * 13.1) * 0.04;
    if (flameRef.current) {
      flameRef.current.scale.set(1, flicker * 1.15, 1);
    }
    if (lightRef.current) {
      lightRef.current.intensity = 4.4 * flicker;
    }
    if (haloRef.current) {
      haloRef.current.rotation.y = -t * 0.12;
      haloRef.current.position.y = Math.sin(t * 0.7) * 0.08;
    }
  });

  return (
    <group>
      <group ref={groupRef} scale={0.94}>
        {/* Tiered Antique Brass Base */}
        <mesh position={[0, -1.12, 0]}>
          <cylinderGeometry args={[0.72, 0.86, 0.22, 32]} />
          <meshStandardMaterial color="#8A6932" metalness={0.86} roughness={0.32} />
        </mesh>
        <mesh position={[0, -0.94, 0]}>
          <cylinderGeometry args={[0.58, 0.72, 0.16, 32]} />
          <meshStandardMaterial color="#D4A857" metalness={0.9} roughness={0.25} />
        </mesh>

        {/* Glass Chamber Cylinder */}
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.56, 0.52, 1.56, 32, 1, true]} />
          <meshPhysicalMaterial
            color="#F5D99B"
            transparent
            opacity={0.28}
            roughness={0.12}
            metalness={0.05}
            transmission={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Inner Warm Candle Pedestal & Glowing Flame */}
        <mesh position={[0, -0.68, 0]}>
          <cylinderGeometry args={[0.14, 0.18, 0.32, 20]} />
          <meshStandardMaterial color="#E6D8BD" roughness={0.7} />
        </mesh>
        <mesh ref={flameRef} position={[0, -0.34, 0]}>
          <coneGeometry args={[0.12, 0.36, 16]} />
          <meshStandardMaterial
            color="#FFF2CC"
            emissive="#FFB84D"
            emissiveIntensity={3.2}
            toneMapped={false}
          />
        </mesh>
        {/* Warm Core Halo Sphere */}
        <mesh position={[0, -0.25, 0]}>
          <sphereGeometry args={[0.36, 20, 20]} />
          <meshBasicMaterial color="#D4A857" transparent opacity={0.22} />
        </mesh>

        <pointLight ref={lightRef} position={[0, -0.22, 0]} color="#FFBE55" intensity={4.5} distance={7} />

        {/* Six Radial Brass Guard Rods */}
        {barAngles.map((ang, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(ang) * 0.62, -0.05, Math.sin(ang) * 0.62]}
          >
            <cylinderGeometry args={[0.022, 0.022, 1.66, 10]} />
            <meshStandardMaterial color="#C89B4B" metalness={0.92} roughness={0.24} />
          </mesh>
        ))}

        {/* Mid Brass Band */}
        <mesh position={[0, -0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.62, 0.025, 12, 36]} />
          <meshStandardMaterial color="#D4A857" metalness={0.9} roughness={0.25} />
        </mesh>

        {/* Upper Collar & Conical Forest Hood */}
        <mesh position={[0, 0.78, 0]}>
          <cylinderGeometry args={[0.66, 0.62, 0.14, 32]} />
          <meshStandardMaterial color="#B98E42" metalness={0.88} roughness={0.28} />
        </mesh>
        <mesh position={[0, 1.06, 0]}>
          <coneGeometry args={[0.74, 0.44, 32]} />
          <meshStandardMaterial color="#0F3D32" metalness={0.55} roughness={0.38} />
        </mesh>
        <mesh position={[0, 1.32, 0]}>
          <cylinderGeometry args={[0.2, 0.28, 0.18, 24]} />
          <meshStandardMaterial color="#D4A857" metalness={0.92} roughness={0.22} />
        </mesh>

        {/* Top Hanging Ring */}
        <mesh position={[0, 1.56, 0]}>
          <torusGeometry args={[0.18, 0.028, 12, 28]} />
          <meshStandardMaterial color="#D4A857" metalness={0.95} roughness={0.2} />
        </mesh>
      </group>

      {/* Orbiting Golden Fireflies */}
      <points ref={haloRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#F0CA7A"
          size={0.055}
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function LanternScene3D() {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.2, 5.2], fov: 38 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} color="#B8D4C9" />
        <directionalLight position={[4, 5, 4]} intensity={1.6} color="#F4DFB0" />
        <directionalLight position={[-4, -2, -3]} intensity={0.85} color="#1E6B58" />
        <BrassLanternMesh />
      </Canvas>
    </div>
  );
}
