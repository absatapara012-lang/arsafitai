import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { 
  Line, 
  PerspectiveCamera, 
  Float, 
  Text, 
  PointMaterial, 
  Points,
  Grid
} from "@react-three/drei";
import * as THREE from "three";

function RetentionLine({ data }: { data: number[] }) {
  const points = useMemo(() => {
    return data.map((val, i) => new THREE.Vector3(i * 1.5 - (data.length * 0.75), val * 2, 0));
  }, [data]);

  const lineRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    lineRef.current.rotation.y = Math.sin(time * 0.5) * 0.1;
  });

  return (
    <group ref={lineRef}>
      <Line
        points={points}
        color="#00F2FF"
        lineWidth={3}
        transparent
        opacity={0.8}
      />
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#00F2FF" emissive="#00F2FF" emissiveIntensity={2} />
          <Text
            position={[0, 0.3, 0]}
            fontSize={0.2}
            color="white"
            anchorX="center"
            anchorY="bottom"
          >
            {`${Math.round(data[i] * 100)}%`}
          </Text>
        </mesh>
      ))}
    </group>
  );
}

function Particles({ count = 500 }) {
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
    pointsRef.current.rotation.y = time * 0.05;
  });

  return (
    <Points ref={pointsRef} positions={points} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00F2FF"
        size={0.03}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.2}
      />
    </Points>
  );
}

function Scene({ data }: { data: number[] }) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const { mouse } = state;
    const targetRotationY = mouse.x * 0.5;
    const targetRotationX = -mouse.y * 0.3;
    
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.05);
  });

  return (
    <group ref={groupRef}>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={40} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#00F2FF" />
      
      <Particles />
      <RetentionLine data={data} />
      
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
        fontSize={0.5}
        color="#00F2FF"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
      >
        MEMBER RETENTION TRENDS
      </Text>
    </group>
  );
}

export default function RetentionGraph3D() {
  const retentionData = [0.92, 0.94, 0.91, 0.95, 0.98, 0.97, 0.99];

  return (
    <div className="w-full h-[400px] neo-card bg-slate-900 overflow-hidden relative group">
      <div className="absolute top-6 left-6 z-10">
        <div className="text-[10px] font-black uppercase tracking-widest text-cyan-500 mb-1">Live Intelligence</div>
        <div className="text-xl font-black text-white">Retention Velocity</div>
      </div>
      <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <React.Suspense fallback={null}>
          <Scene data={retentionData} />
        </React.Suspense>
      </Canvas>
      <div className="absolute bottom-6 right-6 z-10 text-right">
        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Current Average</div>
        <div className="text-2xl font-black text-cyan-400">97.4%</div>
      </div>
    </div>
  );
}
