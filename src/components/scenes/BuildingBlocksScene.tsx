import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, RoundedBox, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// -----------------------------------------------------------------------------
// 定数
// -----------------------------------------------------------------------------

const ORIGAMI_THEME = {
    black: "#222222",
    white: "#F0F0F0",
    accent: "#FFCC00",
    gray: "#888888"
};

const BLOCK_SIZE = 1.0;
const BLOCK_HEIGHT = 0.8;
const STUD_HEIGHT = 0.15;
const STUD_RADIUS = 0.25;

// -----------------------------------------------------------------------------
// ブロックコンポーネント
// -----------------------------------------------------------------------------

interface BlockProps {
    position: [number, number, number];
    color: string;
    delay: number;
    isStud?: boolean;
}

const LegoBlock = ({ position, color, delay, isStud = true }: BlockProps) => {
    const meshRef = useRef<THREE.Group>(null);
    const [targetX, targetY, targetZ] = position;

    useFrame((state) => {
        if (!meshRef.current) return;

        // アニメーションの1サイクル
        const CYCLE_DURATION = 8;
        const time = state.clock.elapsedTime % CYCLE_DURATION;

        // 落下アニメーション
        // delay秒後に落下開始
        // 落下にかかる時間: 0.8秒
        const startFall = delay;
        const endFall = startFall + 0.8;

        // サイクル終盤のリセット・飛散フェーズ
        const resetTime = CYCLE_DURATION - 1.5;

        let y = targetY;
        let scale = 1;

        if (time < startFall) {
            // 上空で待機中
            y = targetY + 10;
            scale = 0;
        } else if (time < endFall) {
            // 落下中
            const progress = (time - startFall) / 0.8;
            // バウンス風イージング（簡易版）
            const t = 1 - Math.pow(1 - progress, 3);
            y = (targetY + 10) - (10 * t);
            scale = Math.min(1, progress * 2);
        } else if (time > resetTime) {
            // 飛散・リセット中
            const resetProgress = (time - resetTime) / 1.5;
            const t = Math.pow(resetProgress, 2);
            y = targetY + (20 * t);
            scale = 1 - t;
        } else {
            // 定位置に着地して静止
            y = targetY;
            scale = 1;
        }

        meshRef.current.position.set(targetX, y, targetZ);
        meshRef.current.scale.setScalar(scale);
    });

    return (
        <group ref={meshRef}>
            {/* ブロック本体 */}
            <RoundedBox args={[BLOCK_SIZE - 0.05, BLOCK_HEIGHT, BLOCK_SIZE - 0.05]} radius={0.05} smoothness={4}>
                <meshStandardMaterial color={color} roughness={0.2} metalness={0.1} />
            </RoundedBox>

            {/* 上面の突起（スタッド） */}
            {isStud && (
                <mesh position={[0, BLOCK_HEIGHT / 2 + STUD_HEIGHT / 2, 0]}>
                    <cylinderGeometry args={[STUD_RADIUS, STUD_RADIUS, STUD_HEIGHT, 16]} />
                    <meshStandardMaterial color={color} roughness={0.2} metalness={0.1} />
                </mesh>
            )}
        </group>
    );
};

// -----------------------------------------------------------------------------
// シーン組み立てロジック
// -----------------------------------------------------------------------------

const ConstructionModel = () => {
    const blocks = useMemo(() => {
        const items: BlockProps[] = [];

        const addBlock = (x: number, y: number, z: number, color: string) => {
            // グリッド座標からワールド座標へ変換する
            // x, zは中心基準、yは上方向へ積み上がる
            const wx = x * BLOCK_SIZE;
            const wz = z * BLOCK_SIZE;
            const wy = y * BLOCK_HEIGHT - 1.5; // 垂直方向の中心を合わせるオフセット

            // Y方向の層に応じたディレイ（下層から順に）＋螺旋状のランダム遅延
            const levelDelay = y * 0.5;
            const randomDelay = Math.random() * 0.3;
            const spiralDelay = (Math.atan2(x, z) + Math.PI) * 0.1;

            items.push({
                position: [wx, wy, wz],
                color,
                delay: levelDelay + spiralDelay + randomDelay,
                isStud: true
            });
        };

        // レベル0: 3x3の土台（黒）
        for (let x = -1; x <= 1; x++) {
            for (let z = -1; z <= 1; z++) {
                addBlock(x, 0, z, ORIGAMI_THEME.black);
            }
        }

        // レベル1: 外周（白）＋中央（黒）
        for (let x = -1; x <= 1; x++) {
            for (let z = -1; z <= 1; z++) {
                if (x === 0 && z === 0) {
                    addBlock(x, 1, z, ORIGAMI_THEME.black);
                } else {
                    addBlock(x, 1, z, ORIGAMI_THEME.white);
                }
            }
        }

        // レベル2: 十字（アクセント色）＋四隅（白）
        addBlock(0, 2, 0, ORIGAMI_THEME.accent);
        addBlock(1, 2, 0, ORIGAMI_THEME.accent);
        addBlock(-1, 2, 0, ORIGAMI_THEME.accent);
        addBlock(0, 2, 1, ORIGAMI_THEME.accent);
        addBlock(0, 2, -1, ORIGAMI_THEME.accent);

        // レベル2の四隅
        addBlock(1, 2, 1, ORIGAMI_THEME.white);
        addBlock(-1, 2, 1, ORIGAMI_THEME.white);
        addBlock(1, 2, -1, ORIGAMI_THEME.white);
        addBlock(-1, 2, -1, ORIGAMI_THEME.white);

        // レベル3: 最上段の小さな塔（アクセント色）
        addBlock(0, 3, 0, ORIGAMI_THEME.accent);

        return items;
    }, []);

    return (
        <group>
            {blocks.map((b, i) => (
                <LegoBlock key={i} {...b} />
            ))}
        </group>
    );
};

// -----------------------------------------------------------------------------
// メインコンポーネント
// -----------------------------------------------------------------------------

export const BuildingBlocksScene = () => {
    return (
        <div className="w-full h-[500px] flex items-center justify-center relative bg-[#F8F8F8] rounded-sm overflow-hidden border border-gray-200 shadow-inner">
            {/* 背景のドットグリッド */}
            <div
                className="absolute inset-0 opacity-30 pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(#ccc 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                }}
            />

            {/*
            R3Fが正しいデフォルトビューを構築できるよう、Canvasのpropsでカメラを設定する。
            OrbitControlsがカメラの注視点を[0,0,0]のモデル位置に向ける。
        */}
            <Canvas shadows camera={{ position: [8, 8, 8], fov: 35 }} className="z-10">
                <ambientLight intensity={0.6} />
                <spotLight
                    position={[10, 20, 10]}
                    angle={0.3}
                    penumbra={1}
                    intensity={1.5}
                    castShadow
                    shadow-bias={-0.0001}
                />
                <spotLight position={[-5, 5, -5]} intensity={0.5} color="#EEF" />
                <Environment preset="city" />

                <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2}>
                    <group rotation={[0, -Math.PI / 4, 0]}>
                        <ConstructionModel />
                    </group>
                </Float>

                <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} far={4} color="#000" />

                <OrbitControls
                    makeDefault
                    autoRotate
                    autoRotateSpeed={0.5}
                    enableZoom={false}
                    enablePan={false}
                    minPolarAngle={0}
                    maxPolarAngle={Math.PI / 2}
                />
            </Canvas>

            {/* UIオーバーレイ */}
            <div className="absolute bottom-6 left-6 text-left pointer-events-none z-20">
                <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                    <span className="text-[10px] font-bold tracking-[0.3em] text-gray-500 uppercase">System Status</span>
                </div>
                <div className="text-xl font-serif font-bold text-gray-800 leading-none">
                    Rebuilding...<br />
                    <span className="text-sm font-sans font-normal text-gray-500 tracking-wider">MODULAR ARCHITECTURE</span>
                </div>
            </div>

            {/* 浮遊するコードタグ */}
            <div className="absolute top-6 right-6 font-mono text-[9px] text-gray-400 pointer-events-none text-right hidden md:block">
                <div>import &#123; Module &#125; from 'core';</div>
                <div>const stack = new Stack();</div>
                <div>stack.build();</div>
            </div>
        </div>
    );
};
