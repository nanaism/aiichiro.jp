import { useMemo } from 'react';
import { motion } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { Float, RoundedBox, Environment, ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// スピードキューブ風の鮮やかなカラーパレット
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

const Sticker = ({ material, position, rotation }: StickerProps) => (
  <group position={position} rotation={rotation}>
    {/* 光沢のあるプラスチック風ステッカー（ジオメトリ最適化済み） */}
    <RoundedBox
        args={[0.85, 0.85, 0.02]}
        radius={0.05}
        smoothness={2} // パフォーマンスのため4から削減
        material={material}
    />
  </group>
);

interface CubePieceProps {
  position: [number, number, number];
  materials: Record<string, THREE.Material>;
}

const CubePiece = ({ position, materials }: CubePieceProps) => {
    const [x, y, z] = position;
    // ステッカーを面からわずかに浮かせるためのオフセット
    const OFFSET = 0.48;

    return (
        <group position={position}>
            {/* 黒いキューブフレーム（ジオメトリ最適化済み） */}
            <RoundedBox
                args={[0.96, 0.96, 0.96]}
                radius={0.08}
                smoothness={4} // パフォーマンスのため8から削減
                material={materials.base}
            />

            {/* 位置に応じて各面にステッカーを貼る */}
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
    // マテリアルをメモ化して毎回の再生成を防ぐ（描画コストを大幅に削減する）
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
        // 初期回転を調整して以下の面を見せる:
        // 上面: 白
        // 左面: 青（背面を左前に回転）
        // 右面: オレンジ（左面を右前に回転）
        <group rotation={[Math.PI / 6, Math.PI * 0.75, 0]}>
            {pieces}
        </group>
    );
};

export const RubiksScene = () => {
    return (
        <div className="relative w-[320px] h-[320px] md:w-[450px] md:h-[450px] cursor-grab active:cursor-grabbing">
             {/* 背景のグロー効果 */}
             <div className="absolute inset-0 bg-gray-200 rounded-full scale-75 opacity-20 blur-[80px] pointer-events-none"></div>

             <Canvas shadows camera={{ position: [0, 0, 6], fov: 40 }} dpr={[1, 2]}>
                {/* 1. リアルな反射のための環境マップ（HDRI） */}
                <Environment preset="city" />

                {/* 2. ライティング設定 */}
                <ambientLight intensity={0.4} />
                <directionalLight
                    position={[5, 8, 5]}
                    intensity={2.5}
                    castShadow
                    shadow-mapSize={[512, 512]} // パフォーマンスのためシャドウマップを縮小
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

                {/* 滑らかな浮遊アニメーション設定 */}
                <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.4} floatingRange={[-0.1, 0.1]}>
                    <RubiksCubeModel />
                </Float>

                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    enableDamping={true} // 滑らかな操作感のために必須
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
                    resolution={256} // パフォーマンスのため解像度を低減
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
