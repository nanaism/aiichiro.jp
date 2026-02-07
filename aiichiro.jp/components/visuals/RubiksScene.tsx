import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, RoundedBox, Environment, ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Modern Speedcube Colors (slightly vibrant)
const CUBE_COLORS = {
  base: "#1a1a1a",  // Matte Black Plastic
  up: "#FFFFFF",    // White
  down: "#FFD500",  // Yellow
  front: "#009E60", // Green
  back: "#0051BA",  // Blue
  right: "#C41E3A", // Red
  left: "#FF5800",  // Orange
};

interface StickerProps {
  material: THREE.Material;
  position: [number, number, number];
  rotation: [number, number, number];
}

const Sticker: React.FC<StickerProps> = ({ material, position, rotation }) => (
  <group position={position} rotation={rotation}>
    {/* High Gloss Plastic Tile/Sticker - Optimized Geometry */}
    <RoundedBox 
        args={[0.85, 0.85, 0.02]} 
        radius={0.05} 
        smoothness={2} // Reduced from 4 for performance
        material={material}
    />
  </group>
);

const CubePiece: React.FC<{ position: [number, number, number], materials: any }> = ({ position, materials }) => {
    const [x, y, z] = position;
    // Offset for stickers to sit slightly above the surface
    const OFFSET = 0.48; 

    return (
        <group position={position}>
            {/* Base Black Cube Frame - Optimized Geometry */}
            <RoundedBox 
                args={[0.96, 0.96, 0.96]} 
                radius={0.08} 
                smoothness={4} // Reduced from 8 for performance
                material={materials.base}
            />

            {/* Stickers applied to faces based on position */}
            {x === 1 && <Sticker material={materials.right} position={[OFFSET, 0, 0]} rotation={[0, Math.PI / 2, 0]} />}
            {x === -1 && <Sticker material={materials.left} position={[-OFFSET, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />}
            
            {y === 1 && <Sticker material={materials.up} position={[0, OFFSET, 0]} rotation={[-Math.PI / 2, 0, 0]} />}
            {y === -1 && <Sticker material={materials.down} position={[0, -OFFSET, 0]} rotation={[Math.PI / 2, 0, 0]} />}
            
            {z === 1 && <Sticker material={materials.front} position={[0, 0, OFFSET]} rotation={[0, 0, 0]} />}
            {z === -1 && <Sticker material={materials.back} position={[0, 0, -OFFSET]} rotation={[0, Math.PI, 0]} />}
        </group>
    );
};

const RubiksCubeModel = () => {
    // Memoize materials to prevent recreation on every render (drastically reduces draw overhead)
    const materials = useMemo(() => {
        const stickerSettings = {
            roughness: 0.1,
            metalness: 0.0,
            clearcoat: 1.0,
            clearcoatRoughness: 0.1,
            reflectivity: 1.0,
            iridescence: 0.0,
        };

        return {
            base: new THREE.MeshPhysicalMaterial({ 
                color: CUBE_COLORS.base, 
                roughness: 0.6, 
                metalness: 0.1, 
                clearcoat: 0.0 
            }),
            up: new THREE.MeshPhysicalMaterial({ color: CUBE_COLORS.up, ...stickerSettings }),
            down: new THREE.MeshPhysicalMaterial({ color: CUBE_COLORS.down, ...stickerSettings }),
            front: new THREE.MeshPhysicalMaterial({ color: CUBE_COLORS.front, ...stickerSettings }),
            back: new THREE.MeshPhysicalMaterial({ color: CUBE_COLORS.back, ...stickerSettings }),
            right: new THREE.MeshPhysicalMaterial({ color: CUBE_COLORS.right, ...stickerSettings }),
            left: new THREE.MeshPhysicalMaterial({ color: CUBE_COLORS.left, ...stickerSettings }),
        };
    }, []);

    const pieces = useMemo(() => {
        const temp = [];
        // Generate 3x3x3 grid
        for (let x = -1; x <= 1; x++) {
            for (let y = -1; y <= 1; y++) {
                for (let z = -1; z <= 1; z++) {
                    temp.push(<CubePiece key={`${x}-${y}-${z}`} position={[x, y, z]} materials={materials} />);
                }
            }
        }
        return temp;
    }, [materials]);

    return (
        // Initial rotation adjusted to show:
        // Top: White
        // Left: Blue (Back face rotated to front-left)
        // Right: Orange (Left face rotated to front-right)
        <group rotation={[Math.PI / 6, Math.PI * 0.75, 0]}>
            {pieces}
        </group>
    );
};

export const RubiksScene = () => {
    return (
        <div className="relative w-[320px] h-[320px] md:w-[450px] md:h-[450px] cursor-grab active:cursor-grabbing">
             {/* Background Glow */}
             <div className="absolute inset-0 bg-gray-200 rounded-full scale-75 opacity-20 blur-[80px] pointer-events-none"></div>
             
             <Canvas shadows camera={{ position: [0, 0, 6], fov: 40 }} dpr={[1, 2]}>
                {/* 1. Environment Map (HDRI) for realistic reflections */}
                <Environment preset="city" />

                {/* 2. Lighting Setup */}
                <ambientLight intensity={0.4} />
                <directionalLight 
                    position={[5, 8, 5]} 
                    intensity={2.5} 
                    castShadow 
                    shadow-mapSize={[512, 512]} // Reduced shadow map size for performance
                />
                <spotLight 
                    position={[-5, 0, -5]} 
                    intensity={1.5} 
                    angle={0.5} 
                    penumbra={1} 
                    color="#eef" 
                />
                <spotLight
                    position={[0, 5, -8]}
                    intensity={2}
                    color="#fff"
                />
                
                {/* Smoother float animation settings */}
                <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.4} floatingRange={[-0.1, 0.1]}>
                    <RubiksCubeModel />
                </Float>
                
                <OrbitControls 
                    enableZoom={false} 
                    enablePan={false} 
                    enableDamping={true} // Important for smooth feel
                    dampingFactor={0.05}
                    autoRotate 
                    autoRotateSpeed={3.0}
                    minPolarAngle={0}
                    maxPolarAngle={Math.PI}
                />
                
                <ContactShadows 
                    position={[0, -2.2, 0]} 
                    opacity={0.5} 
                    scale={12} 
                    blur={2.5} 
                    far={4} 
                    resolution={256} // Reduced resolution for performance
                    color="#000"
                />
             </Canvas>

             <motion.div 
                className="absolute bottom-4 right-4 font-mono text-[10px] text-gray-400 tracking-widest bg-white/80 backdrop-blur px-3 py-1 shadow-sm border border-gray-100 rounded-full pointer-events-none"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
            >
                DRAG TO ROTATE
            </motion.div>
        </div>
    );
};