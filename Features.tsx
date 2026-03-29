import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { featureData, categories as dataCategories } from "../data/features";
import { 
  ChevronRight, 
  Zap,
  CheckCircle,
  TrendingUp,
  Shield
} from "lucide-react";

export default function Features() {
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-24">
      {/* Hero Section */}
      <section className="px-6 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(6,182,212,0.1),transparent_50%)]" />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-2 neo-card bg-white text-cyan-500 font-mono font-black text-[10px] uppercase tracking-widest mb-8"
          >
            Intelligence Ecosystem
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-black text-slate-900 tracking-tight leading-tight mb-8"
          >
            The Future of <span className="text-cyan-500">Gym Intelligence</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-500 max-w-3xl mx-auto font-medium"
          >
            A cohesive suite of AI-driven modules designed to automate retention, 
            ensure safety, and maximize profitability for elite fitness facilities.
          </motion.p>
        </div>
      </section>

      {/* Feature Categories */}
      <section className="px-6 space-y-32">
        {dataCategories.map((category, catIndex) => (
          <div key={category.name} className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <div className="text-[10px] font-mono font-black uppercase tracking-widest text-cyan-500 mb-4">Category {catIndex + 1}</div>
                <h2 className="text-4xl font-display font-black text-slate-900 mb-4">{category.name}</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {category.features.map((fId, index) => {
                const feature = featureData[fId];
                if (!feature) return null;
                return (
                  <motion.div
                    key={fId}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link 
                      to={`/feature/${fId}`}
                      className="group block h-full neo-card p-8 bg-white hover:border-cyan-500/30 transition-all hover:-translate-y-2"
                    >
                      <div className="w-14 h-14 neo-inset rounded-2xl flex items-center justify-center text-cyan-500 bg-white mb-8 group-hover:scale-110 transition-transform">
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-black text-slate-900 mb-4 group-hover:text-cyan-500 transition-colors">{feature.title}</h3>
                      <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-3 font-medium">
                        {feature.description}
                      </p>
                      <div className="flex items-center gap-2 text-cyan-500 font-mono font-black text-[10px] uppercase tracking-widest">
                        Explore Module <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      {/* Superiority Matrix */}
      <section className="px-6 mt-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-display font-black mb-4 text-slate-900 tracking-tight">The <span className="text-cyan-500">Superiority</span> Matrix</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">A side-by-side comparison of why ARSA FIT AI is the only choice for modern gym infrastructure.</p>
          </div>

          <div className="neo-card overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="p-6 text-[10px] font-mono font-bold uppercase tracking-widest">Feature Capability</th>
                    <th className="p-6 text-[10px] font-mono font-bold uppercase tracking-widest">Traditional Gyms</th>
                    <th className="p-6 text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400">ARSA FIT AI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <ComparisonRow 
                    label="Member Attendance" 
                    traditional="Manual/Biometric (Reactive)" 
                    arsa="AI Behavioral Tracking (Predictive)" 
                  />
                  <ComparisonRow 
                    label="Nutrition Management" 
                    traditional="Generic PDF/Direct Messaging" 
                    arsa="AI Photo Scanner & Hybridized Logic" 
                  />
                  <ComparisonRow 
                    label="Injury Prevention" 
                    traditional="Trainer Observation (Limited)" 
                    arsa="33-Point Skeletal AI Monitoring" 
                  />
                  <ComparisonRow 
                    label="Lead Management" 
                    traditional="Excel/Paper (Slow)" 
                    arsa="AI Sales Nudge & Kanban Board" 
                  />
                  <ComparisonRow 
                    label="Financial Control" 
                    traditional="Manual Ledger (Prone to Leakage)" 
                    arsa="3D Profit/Loss Intelligence & Spiking Alerts" 
                  />
                  <ComparisonRow 
                    label="Member Motivation" 
                    traditional="Mirror/Scale (Inaccurate)" 
                    arsa="3D Bio-Digital Twin Progress Mapping" 
                  />
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ComparisonRow({ label, traditional, arsa }: { label: string, traditional: string, arsa: string }) {
  return (
    <tr className="hover:bg-slate-50 transition-colors">
      <td className="p-4 sm:p-6 font-display font-bold text-slate-900 text-sm sm:text-base">{label}</td>
      <td className="p-4 sm:p-6 text-slate-400 italic font-medium text-xs sm:text-sm">{traditional}</td>
      <td className="p-4 sm:p-6 font-bold text-cyan-600 bg-cyan-50/30 text-xs sm:text-sm">{arsa}</td>
    </tr>
  );
}
