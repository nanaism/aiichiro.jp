import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { useScrollProgress } from '../../hooks/useScrollProgress';

const TechObject = () => {
  const meshRef = useRef<THREE.Group>(null);
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);
  const scrollProgress = useScrollProgress();

  useFrame((state) => {
    const progress = scrollProgress.current;

    if (meshRef.current) {
      // Rotation based on scroll + time
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1 + progress * Math.PI * 2;
      meshRef.current.rotation.x = progress * Math.PI * 0.5;

      // Gentle movement
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }

    if (ringRef1.current) {
      ringRef1.current.rotation.x = state.clock.elapsedTime * 0.2 + progress * 2;
      ringRef1.current.rotation.z = state.clock.elapsedTime * 0.1;
      const scale = 1 + progress * 0.5;
      ringRef1.current.scale.set(scale, scale, scale);
    }

    if (ringRef2.current) {
      ringRef2.current.rotation.y = -state.clock.elapsedTime * 0.2 - progress * 2;
      ringRef2.current.rotation.x = Math.PI / 2;
      const scale = 0.8 + progress * 0.3;
      ringRef2.current.scale.set(scale, scale, scale);
    }

  });

  return (
    <group ref={meshRef}>
      {/* Outer Ring */}
      <mesh ref={ringRef1}>
        <torusGeometry args={[2.5, 0.02, 16, 100]} />
        <meshStandardMaterial color="#111" emissive="#FFCC00" emissiveIntensity={0.5} wireframe />
      </mesh>

      {/* Inner Ring */}
      <mesh ref={ringRef2}>
        <torusGeometry args={[1.8, 0.05, 16, 50]} />
        <meshStandardMaterial color="#333" wireframe />
      </mesh>

      {/* Central Core - Wireframe */}
      <mesh>
        <icosahedronGeometry args={[1, 4]} />
        <meshBasicMaterial color="#222" wireframe transparent opacity={0.4} />
      </mesh>

    </group>
  );
};

const FloatingParticles = () => {
  const count = 150;
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const particles = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      data.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
        ),
        scale: Math.random() * 0.06 + 0.02,
        // Each particle drifts in a unique direction
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.6,
          (Math.random() - 0.5) * 0.6,
          (Math.random() - 0.5) * 0.6,
        ),
        // Individual rotation speed
        rotSpeed: (Math.random() - 0.5) * 2,
        // Phase offset for organic movement
        phase: Math.random() * Math.PI * 2,
      });
    }
    return data;
  }, []);

  const colors = useMemo(() => {
    const col = new Float32Array(count * 3);
    const accentColor = new THREE.Color("#FFCC00");
    const grayColor = new THREE.Color("#CCC");

    for (let i = 0; i < count; i++) {
      const c = i % 3 === 0 ? accentColor : grayColor;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return col;
  }, []);

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.geometry.setAttribute(
        'color',
        new THREE.InstancedBufferAttribute(colors, 3)
      );
    }
  }, [colors]);

  const tempMatrix = useMemo(() => new THREE.Matrix4(), []);
  const tempQuat = useMemo(() => new THREE.Quaternion(), []);
  const tempScale = useMemo(() => new THREE.Vector3(), []);
  const tempEuler = useMemo(() => new THREE.Euler(), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const bound = 12;

    for (let i = 0; i < count; i++) {
      const p = particles[i];

      // Move position with velocity + subtle sine wave for organic feel
      p.position.x += p.velocity.x * 0.008 + Math.sin(t * 0.3 + p.phase) * 0.002;
      p.position.y += p.velocity.y * 0.008 + Math.cos(t * 0.4 + p.phase) * 0.002;
      p.position.z += p.velocity.z * 0.008;

      // Wrap around bounds for seamless looping
      if (p.position.x > bound) p.position.x = -bound;
      if (p.position.x < -bound) p.position.x = bound;
      if (p.position.y > bound) p.position.y = -bound;
      if (p.position.y < -bound) p.position.y = bound;
      if (p.position.z > bound) p.position.z = -bound;
      if (p.position.z < -bound) p.position.z = bound;

      // Individual rotation
      tempEuler.set(t * p.rotSpeed * 0.5, t * p.rotSpeed * 0.3, 0);
      tempQuat.setFromEuler(tempEuler);
      tempScale.set(p.scale, p.scale, p.scale);
      tempMatrix.compose(p.position, tempQuat, tempScale);

      meshRef.current.setMatrixAt(i, tempMatrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial transparent opacity={0.6} vertexColors />
    </instancedMesh>
  );
};

const ReadyReporter = ({ onReady }: { onReady: () => void }) => {
  const reported = useRef(false);
  useFrame(() => {
    if (!reported.current) {
      reported.current = true;
      setTimeout(onReady, 0);
    }
  });
  return null;
};

interface BackgroundSceneProps {
  onReady?: () => void;
}

export const BackgroundScene = ({ onReady }: BackgroundSceneProps) => {
  return (
    <div aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <Canvas gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={35} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <Environment preset="city" />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2}>
          <TechObject />
        </Float>

        <FloatingParticles />

        <ContactShadows opacity={0.3} scale={20} blur={2} far={4} color="#000" />

        {onReady && <ReadyReporter onReady={onReady} />}
      </Canvas>
    </div>
  );
};
