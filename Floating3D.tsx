import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Torus, PerspectiveCamera, Environment } from "@react-three/drei";
import * as THREE from "three";

function Shape({ position, color, speed, distort, radius, type }: { 
  position: [number, number, number], 
  color: string, 
  speed: number, 
  distort: number, 
  radius: number,
  type: "sphere" | "torus"
}) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const { mouse } = useThree();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(time * speed) * 0.1 + mouse.y * 0.2;
    meshRef.current.rotation.y = Math.cos(time * speed) * 0.1 + mouse.x * 0.2;
    meshRef.current.position.y = position[1] + Math.sin(time * speed) * 0.3;
  });

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1}>
      {type === "sphere" ? (
        <Sphere ref={meshRef} args={[radius, 32, 32]} position={position}>
          <MeshDistortMaterial
            color={color}
            speed={speed}
            distort={distort}
            roughness={0.4}
            metalness={0.2}
            emissive={color}
            emissiveIntensity={0.2}
            transparent
            opacity={0.6}
          />
        </Sphere>
      ) : (
        <Torus ref={meshRef} args={[radius, 0.1, 16, 100]} position={position}>
          <meshStandardMaterial
            color={color}
            roughness={0.4}
            metalness={0.2}
            emissive={color}
            emissiveIntensity={0.2}
            transparent
            opacity={0.6}
          />
        </Torus>
      )}
    </Float>
  );
}

export default function Floating3D({ color = "#00F2FF", secondaryColor = "#FF6B00" }: { color?: string, secondaryColor?: string }) {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-40">
      <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={40} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color={color} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color={secondaryColor} />
        <Environment preset="night" />
        
        <Shape 
          type="sphere"
          position={[-3, 2, -2]} 
          color={color} 
          speed={1} 
          distort={0.4} 
          radius={1} 
        />
        
        <Shape 
          type="torus"
          position={[3, -2, -1]} 
          color={secondaryColor} 
          speed={0.7} 
          distort={0.2} 
          radius={0.8} 
        />
        
        <Shape 
          type="sphere"
          position={[2, 2, -3]} 
          color={color} 
          speed={0.5} 
          distort={0.3} 
          radius={0.5} 
        />
      </Canvas>
    </div>
  );
}
