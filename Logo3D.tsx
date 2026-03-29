import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Text, PerspectiveCamera, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function LogoScene() {
  const textRef = useRef<THREE.Group>(null!);
  const { mouse } = useThree();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (textRef.current) {
      textRef.current.rotation.x = mouse.y * 0.3;
      textRef.current.rotation.y = mouse.x * 0.3;
      textRef.current.position.y = Math.sin(time * 2) * 0.1;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#00F2FF" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#F97316" />
      <spotLight position={[0, 5, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
      
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* The 'A' Text */}
        <group ref={textRef}>
          <Text
            font="https://fonts.gstatic.com/s/outfit/v11/QGYsz_MVcBeNP4NjuG6meFvX06pW.woff" // Outfit Bold
            fontSize={4}
            color="#FFFFFF"
            anchorX="center"
            anchorY="middle"
            depthOffset={-1}
            maxWidth={2}
          >
            A
            <meshStandardMaterial 
              color="#FFFFFF" 
              metalness={0.9} 
              roughness={0.1} 
              emissive="#00F2FF"
              emissiveIntensity={0.2}
            />
          </Text>
          
          {/* Inner Glow for 'A' */}
          <Text
            font="https://fonts.gstatic.com/s/outfit/v11/QGYsz_MVcBeNP4NjuG6meFvX06pW.woff"
            fontSize={4.1}
            color="#00F2FF"
            anchorX="center"
            anchorY="middle"
            position={[0, 0, -0.1]}
            fillOpacity={0.3}
          >
            A
          </Text>
        </group>
      </Float>

      <ContactShadows
        position={[0, -4, 0]}
        opacity={0.4}
        scale={10}
        blur={2.5}
        far={4}
      />
      
      <Environment preset="city" />
    </>
  );
}

export default function Logo3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <LogoScene />
      </Canvas>
    </div>
  );
}
