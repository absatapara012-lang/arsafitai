import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Cylinder, Sphere, Torus } from "@react-three/drei";
import * as THREE from "three";

export function Dumbbell({ position, color = "#94A3B8", scale = 1 }: { position: [number, number, number], color?: string, scale?: number }) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.z = Math.sin(time * 0.5) * 0.2;
    groupRef.current.rotation.y += 0.01;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={groupRef} position={position} scale={scale}>
        {/* Handle */}
        <Cylinder args={[0.05, 0.05, 1.2, 16]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#334155" metalness={1} roughness={0.2} />
        </Cylinder>
        
        {/* Weights Left */}
        <Cylinder args={[0.3, 0.3, 0.15, 32]} position={[-0.45, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color={color} metalness={0.8} roughness={0.3} />
        </Cylinder>
        <Cylinder args={[0.25, 0.25, 0.1, 32]} position={[-0.58, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color={color} metalness={0.8} roughness={0.3} />
        </Cylinder>

        {/* Weights Right */}
        <Cylinder args={[0.3, 0.3, 0.15, 32]} position={[0.45, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color={color} metalness={0.8} roughness={0.3} />
        </Cylinder>
        <Cylinder args={[0.25, 0.25, 0.1, 32]} position={[0.58, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color={color} metalness={0.8} roughness={0.3} />
        </Cylinder>
      </group>
    </Float>
  );
}

export function Kettlebell({ position, color = "#0F172A", scale = 1 }: { position: [number, number, number], color?: string, scale?: number }) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(time * 0.3) * 0.3;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <group ref={groupRef} position={position} scale={scale}>
        {/* Body */}
        <Sphere args={[0.6, 32, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
        </Sphere>
        
        {/* Handle */}
        <Torus args={[0.35, 0.08, 16, 100, Math.PI]} position={[0, 0.5, 0]} rotation={[0, 0, 0]}>
          <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
        </Torus>
        
        {/* Flat Bottom */}
        <Cylinder args={[0.4, 0.4, 0.1, 32]} position={[0, -0.55, 0]}>
          <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
        </Cylinder>

        {/* Weight Label */}
        <mesh position={[0, 0, 0.61]}>
          <circleGeometry args={[0.2, 32]} />
          <meshStandardMaterial color="#00F2FF" emissive="#00F2FF" emissiveIntensity={2} transparent opacity={0.8} />
        </mesh>
      </group>
    </Float>
  );
}

export function HeartModel({ position, color = "#EF4444", scale = 1 }: { position: [number, number, number], color?: string, scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const pulse = 1 + Math.sin(time * 4) * 0.05;
    meshRef.current.scale.set(pulse * scale, pulse * scale, pulse * scale);
    meshRef.current.rotation.y += 0.01;
  });

  return (
    <Float speed={3} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial 
          color={color} 
          emissive={color} 
          emissiveIntensity={2} 
          roughness={0} 
          metalness={1} 
        />
      </mesh>
    </Float>
  );
}
