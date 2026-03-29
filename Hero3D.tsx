import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Logo3D from "./Logo3D";

const Hero3D = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(e.clientX / innerWidth - 0.5);
      mouseY.set(e.clientY / innerHeight - 0.5);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative w-full h-full flex items-center justify-center perspective-1000">
      <motion.div 
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Central Logo */}
        <div 
          className="relative z-20 w-[400px] h-[400px] lg:w-[600px] lg:h-[600px] flex items-center justify-center"
          style={{ transform: "translateZ(100px)" }}
        >
          <Logo3D />
          <div className="absolute -inset-20 bg-cyan-500/10 blur-[100px] rounded-full -z-10 animate-pulse" />
        </div>

        {/* Floating Rings */}
        {[...Array(3)].map((_, i) => (
          <div 
            key={`ring-${i}`}
            className="absolute border-[2px] border-cyan-500/10 rounded-full animate-spin-slow"
            style={{
              width: `${400 + i * 120}px`,
              height: `${400 + i * 120}px`,
              transform: `rotateX(${70 + i * 5}deg) rotateY(${i * 20}deg) translateZ(${i * 20}px)`,
              animationDuration: `${15 + i * 5}s`,
              animationDirection: i % 2 === 0 ? "normal" : "reverse",
              boxShadow: "0 0 30px rgba(0, 242, 255, 0.05), inset 0 0 30px rgba(0, 242, 255, 0.05)"
            }}
          />
        ))}

        {/* Pulsating Bubbles / Spheres */}
        {[...Array(8)].map((_, i) => {
          const size = 40 + (i % 3) * 30;
          const angle = (i / 8) * Math.PI * 2;
          const radius = 280 + (i % 2) * 60;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const z = Math.sin(i * 2) * 150;

          return (
            <motion.div
              key={`bubble-${i}`}
              animate={{
                y: [0, -40, 0],
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 5 + (i % 4),
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5
              }}
              className="absolute rounded-full bg-gradient-to-br from-cyan-400/20 to-blue-500/20 backdrop-blur-[3px] border border-white/20 shadow-xl"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: `translateZ(${z}px)`,
                marginLeft: `-${size / 2}px`,
                marginTop: `-${size / 2}px`
              }}
            />
          );
        })}

        {/* Orbiting Tech Particles */}
        <div className="absolute w-full h-full animate-spin-slow" style={{ animationDuration: "30s" }}>
          <div 
            className="absolute top-0 left-1/2 w-4 h-4 bg-orange-500 rounded-full shadow-[0_0_25px_#F97316]"
            style={{ transform: "translateX(-50%) translateZ(200px)" }}
          />
        </div>
        <div className="absolute w-full h-full animate-spin-slow" style={{ animationDuration: "20s", animationDirection: "reverse" }}>
          <div 
            className="absolute bottom-0 left-1/2 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_20px_#00F2FF]"
            style={{ transform: "translateX(-50%) translateZ(-150px)" }}
          />
        </div>

        {/* Background Glow */}
        <div className="absolute w-[800px] h-[800px] bg-cyan-500/5 blur-[150px] rounded-full -z-10" />
      </motion.div>
    </div>
  );
};

export default Hero3D;
