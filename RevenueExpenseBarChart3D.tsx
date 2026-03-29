import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { 
  PerspectiveCamera, 
  Text, 
  PointMaterial, 
  Points,
  Grid,
  RoundedBox
} from "@react-three/drei";
import * as THREE from "three";

interface BarData {
  label: string;
  revenue: number;
  expense: number;
}

function Bar3D({ position, height, color, emissive }: { position: [number, number, number]; height: number; color: string; emissive: string }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, height, 0.05);
  });

  return (
    <mesh ref={meshRef} position={[position[0], position[1] + height * 0.5, position[2]]} scale={[1, 0.01, 1]}>
      <boxGeometry args={[0.6, 1, 0.6]} />
      <meshStandardMaterial 
        color={color} 
        emissive={emissive} 
        emissiveIntensity={0.5} 
        transparent 
        opacity={0.85} 
      />
    </mesh>
  );
}

function BarGroup({ data }: { data: BarData[] }) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(time * 0.3) * 0.15;
  });

  return (
    <group ref={groupRef}>
      {data.map((item, i) => {
        const x = (i - data.length / 2) * 2;
        return (
          <group key={i}>
            {/* Revenue Bar */}
            <Bar3D
              position={[x - 0.4, -2, 0]}
              height={item.revenue * 3}
              color="#00F2FF"
              emissive="#00F2FF"
            />
            {/* Expense Bar */}
            <Bar3D
              position={[x + 0.4, -2, 0]}
              height={item.expense * 3}
              color="#FF6B00"
              emissive="#FF6B00"
            />
            {/* Label */}
            <Text
              position={[x, -2.5, 0]}
              fontSize={0.25}
              color="#94A3B8"
              anchorX="center"
              anchorY="top"
            >
              {item.label}
            </Text>
          </group>
        );
      })}
    </group>
  );
}

function Particles({ count = 300 }) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 15;
      p[i * 3 + 1] = (Math.random() - 0.5) * 10;
      p[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return p;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.03;
  });

  return (
    <Points ref={pointsRef} positions={points} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00F2FF"
        size={0.03}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.15}
      />
    </Points>
  );
}

function Scene({ data }: { data: BarData[] }) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const { mouse } = state;
    const targetRotationY = mouse.x * 0.4;
    const targetRotationX = -mouse.y * 0.2;
    
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.05);
  });

  return (
    <group ref={groupRef}>
      <PerspectiveCamera makeDefault position={[0, 1, 12]} fov={40} />
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#00F2FF" />
      <pointLight position={[-10, 5, 5]} intensity={0.8} color="#FF6B00" />
      
      <Particles />
      <BarGroup data={data} />
      
      <group rotation={[Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <Grid 
          infiniteGrid 
          fadeDistance={20} 
          fadeStrength={5} 
          cellSize={1} 
          sectionSize={5} 
          sectionColor="#00F2FF" 
          cellColor="#0F172A" 
          sectionThickness={1}
        />
      </group>

      <Text
        position={[0, 4, 0]}
        fontSize={0.45}
        color="#00F2FF"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
      >
        REVENUE vs EXPENSE ANALYSIS
      </Text>
    </group>
  );
}

export default function RevenueExpenseBarChart3D() {
  const chartData: BarData[] = [
    { label: "JAN", revenue: 0.85, expense: 0.62 },
    { label: "FEB", revenue: 0.90, expense: 0.58 },
    { label: "MAR", revenue: 0.88, expense: 0.55 },
    { label: "APR", revenue: 0.95, expense: 0.60 },
    { label: "MAY", revenue: 0.92, expense: 0.50 },
    { label: "JUN", revenue: 0.98, expense: 0.52 },
  ];

  return (
    <div className="w-full h-[400px] neo-card bg-slate-900 overflow-hidden relative group">
      <div className="absolute top-6 left-6 z-10">
        <div className="text-[10px] font-black uppercase tracking-widest text-orange-500 mb-1">Financial Intelligence</div>
        <div className="text-xl font-black text-white">Revenue vs Expenses</div>
      </div>
      <div className="absolute top-6 right-6 z-10 flex gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-cyan-500" />
          <span className="text-[10px] font-bold text-slate-400 uppercase">Revenue</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-orange-500" />
          <span className="text-[10px] font-bold text-slate-400 uppercase">Expenses</span>
        </div>
      </div>
      <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <React.Suspense fallback={null}>
          <Scene data={chartData} />
        </React.Suspense>
      </Canvas>
      <div className="absolute bottom-6 right-6 z-10 text-right">
        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Net Margin</div>
        <div className="text-2xl font-black text-emerald-400">+38.2%</div>
      </div>
    </div>
  );
}
