import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { 
  PerspectiveCamera, 
  Environment, 
  Float, 
  Box, 
  Sphere,
  ContactShadows,
  PresentationControls,
  MeshDistortMaterial,
  Text,
  Grid,
  useProgress,
  OrbitControls
} from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "motion/react";
import { Dumbbell, Flame, TrendingUp, Info, Loader2 } from "lucide-react";

interface BodyPartProps {
  position: [number, number, number];
  args: [number, number, number];
  muscle: number;
  fat: number;
  color?: string;
  isTorso?: boolean;
}

function BodyPart({ position, args, muscle, fat, color = "#94A3B8", isTorso = false }: BodyPartProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const phaseOffset = useMemo(() => Math.random() * Math.PI * 2, []);
  
  // Smoothly interpolate values for the animation
  useFrame((state) => {
    const time = state.clock.getElapsedTime() + phaseOffset;
    
    // Target scales based on muscle and fat
    const muscleScale = 1 + (muscle / 100) * 0.6;
    const fatScale = 1 + (fat / 100) * 0.5;
    
    // Organic breathing/pulse effect - Refined to be more subtle
    const pulse = 1 + Math.sin(time * 1.2) * 0.008;
    const wobble = Math.sin(time * 0.8) * 0.012;
    
    const targetScaleX = args[0] * muscleScale * fatScale * pulse;
    const targetScaleY = args[1] * (1 + (muscle / 500)) * pulse;
    const targetScaleZ = args[2] * muscleScale * fatScale * pulse;

    // Smooth lerp for the transformation
    meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, targetScaleX, 0.1);
    meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, targetScaleY, 0.1);
    meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, targetScaleZ, 0.1);

    // Subtle wobble rotation - Refined for organic feel
    meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, wobble, 0.05);
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, wobble * 0.4, 0.05);

    // Dynamic material properties
    const material = meshRef.current.material as THREE.MeshStandardMaterial;
    material.roughness = THREE.MathUtils.lerp(material.roughness, 0.5 - (muscle / 200), 0.1);
    material.metalness = THREE.MathUtils.lerp(material.metalness, 0.5 + (muscle / 200), 0.1);
    
    // Heatmap emissive effect - Dynamically updates based on muscle mass
    const intensity = (muscle / 100) * 3.5;
    material.emissiveIntensity = THREE.MathUtils.lerp(material.emissiveIntensity, intensity, 0.08);
    
    // Pulse the emissive color slightly for a "living" effect
    const pulseIntensity = 0.8 + Math.sin(time * 2) * 0.2;
    material.emissiveIntensity *= pulseIntensity;
  });

  return (
    <Box 
      ref={meshRef} 
      position={position} 
      args={[1, 1, 1]} // Base scale is 1, handled by useFrame
    >
      <meshStandardMaterial 
        color={color} 
        emissive="#00F2FF"
        emissiveIntensity={0}
      />
    </Box>
  );
}

function Avatar({ muscle, fat }: { muscle: number, fat: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Gentle floating motion
      groupRef.current.position.y = Math.sin(time * 0.5) * 0.1;
    }
    
    if (ringRef.current) {
      // Scanning ring animation
      ringRef.current.position.y = 1.5 + Math.sin(time * 1.5) * 2;
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(time * 2) * 0.1;
      
      // Ring intensity based on "activity" (simulated by muscle/fat levels)
      const ringMaterial = ringRef.current.material as THREE.MeshStandardMaterial;
      ringMaterial.emissiveIntensity = 5 + Math.sin(time * 10) * 2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Head */}
      <Sphere position={[0, 2.8, 0]} args={[0.3, 32, 32]}>
        <meshStandardMaterial color="#0F172A" roughness={0.1} metalness={1} />
      </Sphere>

      {/* Torso */}
      <BodyPart 
        position={[0, 1.8, 0]} 
        args={[0.8, 1.2, 0.4]} 
        muscle={muscle} 
        fat={fat} 
        isTorso={true}
      />

      {/* Left Arm */}
      <BodyPart 
        position={[-0.7, 1.8, 0]} 
        args={[0.25, 1, 0.25]} 
        muscle={muscle * 1.2} 
        fat={fat * 0.5} 
      />

      {/* Right Arm */}
      <BodyPart 
        position={[0.7, 1.8, 0]} 
        args={[0.25, 1, 0.25]} 
        muscle={muscle * 1.2} 
        fat={fat * 0.5} 
      />

      {/* Left Leg */}
      <BodyPart 
        position={[-0.3, 0.5, 0]} 
        args={[0.3, 1.4, 0.3]} 
        muscle={muscle} 
        fat={fat * 0.8} 
      />

      {/* Right Leg */}
      <BodyPart 
        position={[0.3, 0.5, 0]} 
        args={[0.3, 1.4, 0.3]} 
        muscle={muscle} 
        fat={fat * 0.8} 
      />

      {/* Scanning Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 1.5, 0]}>
        <torusGeometry args={[1.8, 0.015, 16, 100]} />
        <meshStandardMaterial 
          color="#00F2FF" 
          emissive="#00F2FF" 
          emissiveIntensity={5} 
          transparent 
          opacity={0.6} 
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Background Grid */}
      <group position={[0, -0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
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
    </group>
  );
}

export default function BioDigitalTwin3D() {
  const [muscle, setMuscle] = useState(30);
  const [fat, setFat] = useState(20);
  const [activeTab, setActiveTab] = useState<"stats" | "visual">("visual");
  const [isLoaded, setIsLoaded] = useState(false);

  // Simulate initial scene loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto neo-card bg-white overflow-hidden flex flex-col md:flex-row min-h-[600px] md:h-[600px] relative">
      {/* Loading Overlay */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] bg-slate-900 flex flex-col items-center justify-center gap-6"
          >
            <div className="relative">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 rounded-full border-2 border-cyan-500/20 border-t-cyan-500 shadow-[0_0_30px_rgba(0,242,255,0.2)]"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <TrendingUp className="text-cyan-500 animate-pulse" size={32} />
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-white font-black text-sm tracking-[0.3em] uppercase mb-2">Initializing Bio-Twin</h3>
              <div className="flex items-center justify-center gap-1">
                {[...Array(3)].map((_, i) => (
                  <motion.div 
                    key={i}
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                    className="w-1.5 h-1.5 bg-cyan-500 rounded-full"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile App Sidebar / Control Panel */}
      <div className="w-full md:w-80 bg-slate-900 p-6 flex flex-col border-r border-slate-800 order-2 md:order-1">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-cyan-500 flex items-center justify-center text-white shadow-[0_0_20px_rgba(6,182,212,0.4)]">
            <TrendingUp size={20} />
          </div>
          <div>
            <h3 className="text-white font-black text-sm tracking-tight">BIO-TWIN V1.0</h3>
            <p className="text-cyan-500 text-[10px] font-bold uppercase tracking-widest">Live Sync Active</p>
          </div>
        </div>

        <div className="space-y-8 flex-1">
          {/* Muscle Control */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Dumbbell size={14} className="text-cyan-500" /> Muscle Mass
              </label>
              <span className="text-cyan-500 font-mono text-lg font-black">{muscle}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={muscle} 
              onChange={(e) => setMuscle(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              aria-label="Adjust Muscle Mass percentage"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={muscle}
            />
            <div className="flex justify-between text-[10px] font-bold text-slate-600 uppercase">
              <span>Lean</span>
              <span>Hypertrophy</span>
            </div>
          </div>

          {/* Fat Control */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Flame size={14} className="text-orange-500" /> Body Fat
              </label>
              <span className="text-orange-500 font-mono text-lg font-black">{fat}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={fat} 
              onChange={(e) => setFat(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
              aria-label="Adjust Body Fat percentage"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={fat}
            />
            <div className="flex justify-between text-[10px] font-bold text-slate-600 uppercase">
              <span>Shredded</span>
              <span>Bulk</span>
            </div>
          </div>

          {/* AI Insights */}
          <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700">
            <div className="flex items-center gap-2 mb-2 text-cyan-400">
              <Info size={14} />
              <span className="text-[10px] font-black uppercase tracking-widest">AI Insight</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed italic">
              "Based on your current trajectory, increasing protein intake by 15g will accelerate muscle density in the upper torso by 4% over the next 14 days."
            </p>
          </div>
        </div>

        <div className="mt-8 md:mt-auto pt-6 border-t border-slate-800">
          <button 
            className="w-full py-3 rounded-xl bg-cyan-500 text-white font-black text-xs uppercase tracking-widest hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.2)]"
            aria-label="Sync data to Bio-Digital Twin"
          >
            Sync to Bio-Digital Twin
          </button>
        </div>
      </div>

      {/* 3D Viewport */}
      <div className="flex-1 relative bg-slate-50 h-[400px] md:h-full order-1 md:order-2">
        <div className="absolute top-6 right-6 z-10 flex gap-2">
          <button 
            onClick={() => setActiveTab("visual")}
            className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'visual' ? 'bg-slate-900 text-white' : 'bg-white text-slate-400 border border-slate-200'}`}
            aria-label="Switch to 3D Visualizer view"
            aria-pressed={activeTab === "visual"}
          >
            Visualizer
          </button>
          <button 
            onClick={() => setActiveTab("stats")}
            className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'stats' ? 'bg-slate-900 text-white' : 'bg-white text-slate-400 border border-slate-200'}`}
            aria-label="Switch to Composition Analysis view"
            aria-pressed={activeTab === "stats"}
          >
            Composition
          </button>
        </div>

        <div className="absolute bottom-6 left-6 z-10">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Subject ID</span>
            <span className="text-sm font-black text-slate-900">ARSA_USER_8829</span>
          </div>
        </div>

        <Canvas dpr={[1, 2]} shadows>
          <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={35} />
          <OrbitControls 
            makeDefault 
            enableDamping 
            dampingFactor={0.05} 
            minPolarAngle={Math.PI / 4} 
            maxPolarAngle={Math.PI / 1.5}
            enableZoom={false}
          />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#00F2FF" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#FF6B00" />
          
          <React.Suspense fallback={null}>
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
              <PresentationControls
                global
                snap
                rotation={[0, 0, 0]}
                polar={[-Math.PI / 6, Math.PI / 6]}
                azimuth={[-Math.PI / 4, Math.PI / 4]}
              >
                <Avatar muscle={muscle} fat={fat} />
              </PresentationControls>
            </Float>
            <Environment preset="city" />
            <ContactShadows position={[0, -0.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
          </React.Suspense>
        </Canvas>

        {/* Overlay for Heatmap Mode */}
        <AnimatePresence>
          {activeTab === "stats" && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pointer-events-none bg-cyan-500/5 backdrop-blur-[2px] flex items-center justify-center"
            >
              <div className="neo-card bg-white/90 p-6 max-w-xs pointer-events-auto">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-4">Composition Analysis</h4>
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-bold uppercase">
                    <span className="text-slate-400">Skeletal Muscle</span>
                    <span className="text-cyan-500">34.2 kg</span>
                  </div>
                  <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500" style={{ width: '70%' }}></div>
                  </div>
                  <div className="flex justify-between text-[10px] font-bold uppercase">
                    <span className="text-slate-400">Visceral Fat</span>
                    <span className="text-orange-500">Level 4</span>
                  </div>
                  <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500" style={{ width: '40%' }}></div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
