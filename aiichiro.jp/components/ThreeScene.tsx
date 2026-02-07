import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import '../types';

const TechObject = () => {
  const meshRef = useRef<THREE.Group>(null);
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const scrollY = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const progress = Math.min(scrollY / (maxScroll || 1), 1);
    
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
    
    if (coreRef.current) {
       // Core pulses
       const pulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
       coreRef.current.scale.set(pulse, pulse, pulse);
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

      {/* Central Core */}
      <group>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#111" flatShading wireframe />
        </mesh>
        <mesh scale={[0.9, 0.9, 0.9]}>
           <icosahedronGeometry args={[1, 0]} />
           <meshBasicMaterial color="#FFCC00" wireframe transparent opacity={0.1} />
        </mesh>
      </group>

      {/* Floating Particles */}
      <FloatingParticles />
    </group>
  );
};

const FloatingParticles = () => {
  const count = 40;
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 8;
      const y = (Math.random() - 0.5) * 8;
      const z = (Math.random() - 0.5) * 8;
      temp.push({ position: [x, y, z] as [number, number, number], scale: Math.random() * 0.05 + 0.02 });
    }
    return temp;
  }, []);

  return (
    <group>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position}>
          <boxGeometry args={[p.scale, p.scale, p.scale]} />
          <meshBasicMaterial color={i % 3 === 0 ? "#FFCC00" : "#CCC"} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
};

export const ThreeScene: React.FC = () => {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <Canvas gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={35} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <Environment preset="city" />
        
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2}>
           <TechObject />
        </Float>
        
        <ContactShadows opacity={0.3} scale={20} blur={2} far={4} color="#000" />
      </Canvas>
    </div>
  );
};