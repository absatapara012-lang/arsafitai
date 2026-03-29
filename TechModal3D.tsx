import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Cpu, Zap, Activity, Shield } from "lucide-react";

interface TechModal3DProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export default function TechModal3D({ isOpen, onClose, title, description, icon, color }: TechModal3DProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
          />
          
          {/* Modal Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(0,242,255,0.2)] flex flex-col md:flex-row h-[600px] border border-white/20"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-[110] w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-all"
            >
              <X size={20} />
            </button>

            {/* 3D Viewport (Left/Top) - CSS 3D Implementation */}
            <div className={`w-full md:w-1/2 h-64 md:h-full relative overflow-hidden flex items-center justify-center perspective-1000`} style={{ backgroundColor: `${color}10` }}>
              <div className="absolute inset-0 z-0 flex items-center justify-center">
                {/* CSS 3D Animated Sphere/Shape */}
                <motion.div 
                  animate={{ 
                    rotateY: [0, 360],
                    rotateX: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 10, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                  className="relative w-48 h-48 preserve-3d"
                >
                  {/* Outer Rings */}
                  {[...Array(3)].map((_, i) => (
                    <div 
                      key={`modal-ring-${i}`}
                      className="absolute inset-0 border-2 rounded-full"
                      style={{ 
                        borderColor: color,
                        opacity: 0.3 - i * 0.1,
                        transform: `rotateX(${i * 60}deg) rotateY(${i * 30}deg)`
                      }}
                    />
                  ))}
                  
                  {/* Central Core */}
                  <div 
                    className="absolute inset-4 rounded-full blur-xl opacity-50"
                    style={{ backgroundColor: color }}
                  />
                  <div 
                    className="absolute inset-8 rounded-full border border-white/50 shadow-inner flex items-center justify-center"
                    style={{ backgroundColor: `${color}40`, boxShadow: `0 0 30px ${color}` }}
                  >
                    {/* Floating Icon inside the core */}
                    <motion.div 
                      animate={{ 
                        y: [0, -10, 0],
                        scale: [1, 1.2, 1]
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity, 
                        ease: "easeInOut" 
                      }}
                      className="text-white"
                    >
                      {React.isValidElement(icon) && React.cloneElement(icon as React.ReactElement<any>, { size: 48 })}
                    </motion.div>
                  </div>
                </motion.div>
              </div>
              
              {/* Background Glow */}
              <div className="absolute w-full h-full bg-gradient-to-br from-transparent via-white/5 to-transparent pointer-events-none" />
            </div>

            {/* Content (Right/Bottom) */}
            <div className="w-full md:w-1/2 p-12 flex flex-col justify-center bg-white">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-black uppercase tracking-widest mb-6">
                Neural Module Active
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                {title}
              </h2>
              <p className="text-lg text-slate-500 mb-8 leading-relaxed">
                {description}
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-cyan-500">
                    <Zap size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Latency</span>
                  </div>
                  <div className="text-xl font-black text-slate-900">0.4ms</div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-orange-500">
                    <Shield size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Security</span>
                  </div>
                  <div className="text-xl font-black text-slate-900">SOC2-Ready</div>
                </div>
              </div>

              <button 
                onClick={onClose}
                className="w-full py-4 rounded-2xl bg-slate-900 text-white font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.1)]"
              >
                Close Module
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
