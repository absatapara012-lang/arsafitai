import React, { useEffect } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import Floating3D from "../components/Floating3D";
import RetentionGraph3D from "../components/RetentionGraph3D";
import RevenueExpenseBarChart3D from "../components/RevenueExpenseBarChart3D";
import BioDigitalTwin3D from "../components/BioDigitalTwin3D";
import { featureData, categories } from "../data/features";
import { 
  ChevronLeft,
  ChevronRight,
  Zap,
  CheckCircle,
  Shield,
  BarChart3,
  AlertTriangle,
  Database,
  Brain
} from "lucide-react";

export default function FeatureDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = React.useState<"overview" | "architecture" | "specs">("overview");

  // Legacy Route Handling
  useEffect(() => {
    const path = location.pathname;
    if (path.includes('/features/cctv-injury-alert')) navigate('/feature/cctv', { replace: true });
    if (path.includes('/features/meal-scanner')) navigate('/feature/meal-scanner', { replace: true });
    if (path.includes('/features/trainer-management')) navigate('/feature/trainer', { replace: true });
  }, [location, navigate]);

  const feature = featureData[id as string];

  if (!feature) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-slate-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="neo-card p-12 bg-white max-w-md"
        >
          <AlertTriangle size={64} className="text-orange-500 mx-auto mb-6" />
          <h1 className="text-4xl font-black mb-4 text-slate-900">Feature Not Found</h1>
          <p className="text-slate-500 mb-8">The intelligence module you're looking for doesn't exist or has been relocated.</p>
          <Link to="/features" className="btn-cyan w-full inline-block">Explore Ecosystem</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Hero */}
      <section className="relative min-h-[350px] h-[45vh] overflow-hidden bg-slate-900">
        <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-40`} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(6,182,212,0.15),transparent_70%)]" />
        <Floating3D color="#00F2FF" secondaryColor="#FF6B00" />
        
        <div className="absolute inset-0 flex items-end pb-12 px-6">
          <div className="max-w-7xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Link to="/features" className="inline-flex items-center gap-2 text-cyan-400 font-mono font-bold text-sm mb-6 hover:translate-x-1 transition-transform">
                <ChevronLeft size={20} /> Back to Features
              </Link>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                <div className="w-20 h-20 neo-card flex items-center justify-center text-cyan-500 bg-white shrink-0 shadow-2xl shadow-cyan-500/20">
                  {React.cloneElement(feature.icon as React.ReactElement, { size: 40 })}
                </div>
                <div>
                  <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-black text-white tracking-tight leading-tight mb-2">
                    {feature.title}
                  </h1>
                  <p className="text-cyan-400/80 font-mono text-sm sm:text-base max-w-2xl line-clamp-2">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Layout */}
      <section className="px-6 -mt-10 relative z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-8">
          
          {/* Sidebar Navigation */}
          <aside className="hidden lg:block space-y-6">
            <div className="neo-card p-6 bg-white sticky top-24 max-h-[80vh] overflow-y-auto custom-scrollbar">
              <h3 className="text-[10px] font-mono font-black uppercase tracking-widest text-slate-400 mb-6">Ecosystem Directory</h3>
              <div className="space-y-8">
                {categories.map((cat) => (
                  <div key={cat.name}>
                    <h4 className="text-[10px] font-mono font-black uppercase tracking-widest text-cyan-500 mb-3">{cat.name}</h4>
                    <div className="space-y-1">
                      {cat.features.map((fId) => (
                        <Link 
                          key={fId}
                          to={`/feature/${fId}`}
                          className={`block px-3 py-2 rounded-lg text-sm font-bold transition-all ${
                            id === fId 
                              ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/20" 
                              : "text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          {featureData[fId]?.title || fId}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-8">
            {/* Tab Navigation */}
            <div className="neo-card bg-white p-2 flex gap-2 overflow-x-auto no-scrollbar">
              {(["overview", "architecture", "specs"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl text-[10px] font-mono font-black uppercase tracking-widest transition-all ${
                    activeTab === tab 
                      ? "bg-slate-900 text-cyan-400 shadow-lg" 
                      : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${id}-${activeTab}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                {activeTab === "overview" && (
                  <>
                    <div className="neo-card p-8 lg:p-12 bg-white">
                      <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-500">
                          <Zap size={24} />
                        </div>
                        <h2 className="text-2xl font-display font-black text-slate-900">Intelligence Brief</h2>
                      </div>
                      <p className="text-lg text-slate-600 leading-relaxed mb-10 font-medium">
                        {feature.details}
                      </p>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {feature.benefits.map((benefit, index) => (
                          <div key={index} className="flex items-center gap-4 p-4 neo-inset rounded-xl bg-slate-50/50">
                            <CheckCircle size={20} className="text-cyan-500 shrink-0" />
                            <span className="text-sm font-bold text-slate-700">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Visualizations */}
                    {id === 'analytics' && (
                      <div className="space-y-8">
                        <div className="neo-card p-6 bg-white"><RetentionGraph3D /></div>
                        <div className="neo-card p-6 bg-white"><RevenueExpenseBarChart3D /></div>
                      </div>
                    )}
                    {id === 'bio-twin' && (
                      <div className="neo-card p-6 bg-white overflow-hidden">
                        <BioDigitalTwin3D />
                      </div>
                    )}

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {feature.stats.map((stat, index) => (
                        <div key={index} className="neo-card p-6 bg-white text-center group hover:border-cyan-500/30 transition-all">
                          <div className="w-12 h-12 neo-inset rounded-xl flex items-center justify-center mx-auto mb-4 text-cyan-500 group-hover:scale-110 transition-transform">
                            {stat.icon}
                          </div>
                          <div className="text-[10px] uppercase text-slate-400 font-mono font-bold tracking-widest mb-1">{stat.label}</div>
                          <div className="text-xl font-mono font-black text-slate-900">{stat.value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Comparison */}
                    <div className="neo-card p-8 lg:p-12 bg-slate-900 text-white">
                      <h2 className="text-2xl font-display font-black mb-10 flex items-center gap-3 text-cyan-400">
                        <Shield size={24} /> The Superiority Gap
                      </h2>
                      <div className="grid md:grid-cols-2 gap-12">
                        <div className="space-y-6 opacity-60">
                          <div className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 border-b border-slate-800 pb-2">Traditional Systems</div>
                          <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm italic">
                              <AlertTriangle size={18} className="text-orange-500 shrink-0" />
                              Reactive models that only identify issues after they impact revenue.
                            </li>
                            <li className="flex items-start gap-3 text-sm italic">
                              <AlertTriangle size={18} className="text-orange-500 shrink-0" />
                              Manual data entry prone to human error and integrity gaps.
                            </li>
                          </ul>
                        </div>
                        <div className="space-y-6">
                          <div className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 border-b border-cyan-900/50 pb-2">ARSA FIT AI</div>
                          <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm font-bold">
                              <CheckCircle size={18} className="text-cyan-400 shrink-0" />
                              Predictive intelligence that flags risks 14 days in advance.
                            </li>
                            <li className="flex items-start gap-3 text-sm font-bold">
                              <CheckCircle size={18} className="text-cyan-400 shrink-0" />
                              Automated 3D skeletal tracking for 100% data integrity.
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {activeTab === "architecture" && (
                  <div className="neo-card p-8 lg:p-12 bg-white">
                    <div className="flex items-center gap-3 mb-10">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-500">
                        <Database size={24} />
                      </div>
                      <h2 className="text-2xl font-display font-black text-slate-900">System Architecture</h2>
                    </div>
                    <div className="space-y-8 relative before:absolute before:left-6 before:top-0 before:bottom-0 before:w-px before:bg-slate-100">
                      {feature.architecture.map((arch, index) => (
                        <div key={index} className="flex gap-8 relative">
                          <div className="w-12 h-12 neo-card rounded-xl flex items-center justify-center text-cyan-500 bg-white shrink-0 z-10">
                            <span className="font-mono font-black text-xs">{index + 1}</span>
                          </div>
                          <div className="pt-2">
                            <h4 className="font-bold text-slate-900 mb-2 text-lg">{arch.title}</h4>
                            <p className="text-slate-500 leading-relaxed">{arch.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "specs" && (
                  <div className="neo-card p-8 lg:p-12 bg-white">
                    <div className="flex items-center gap-3 mb-10">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-500">
                        <Brain size={24} />
                      </div>
                      <h2 className="text-2xl font-display font-black text-slate-900">Technical Specifications</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      {feature.technicalSpecs.map((spec, index) => (
                        <div key={index} className="p-6 neo-inset rounded-2xl bg-slate-50/50">
                          <div className="text-[10px] font-mono font-black uppercase tracking-widest text-slate-400 mb-2">{spec.label}</div>
                          <div className="text-lg font-mono font-black text-slate-900">{spec.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* CTA */}
            <div className="neo-card p-8 bg-cyan-500 text-white flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-black mb-2">Ready to upgrade?</h3>
                <p className="text-white/80">Experience the power of {feature.title} in your gym today.</p>
              </div>
              <Link to="/#contact" className="btn-white whitespace-nowrap">Request Demo</Link>
            </div>

            {/* Navigation */}
            <div className="flex flex-col sm:flex-row gap-4">
              {(() => {
                const featureIds = Object.keys(featureData);
                const currentIndex = featureIds.indexOf(id as string);
                const nextId = featureIds[(currentIndex + 1) % featureIds.length];
                const prevId = featureIds[(currentIndex - 1 + featureIds.length) % featureIds.length];
                
                return (
                  <>
                    <Link to={`/feature/${prevId}`} className="neo-card p-6 bg-white flex-1 flex items-center gap-4 hover:border-cyan-500/30 transition-all group">
                      <div className="w-10 h-10 neo-inset rounded-lg flex items-center justify-center text-cyan-500 group-hover:-translate-x-1 transition-transform">
                        <ChevronLeft size={20} />
                      </div>
                      <div>
                        <div className="text-[10px] font-black uppercase text-slate-400">Previous</div>
                        <div className="font-bold text-slate-900">{featureData[prevId]?.title}</div>
                      </div>
                    </Link>
                    <Link to={`/feature/${nextId}`} className="neo-card p-6 bg-white flex-1 flex items-center justify-between gap-4 hover:border-cyan-500/30 transition-all group">
                      <div className="text-right">
                        <div className="text-[10px] font-black uppercase text-slate-400">Next</div>
                        <div className="font-bold text-slate-900">{featureData[nextId]?.title}</div>
                      </div>
                      <div className="w-10 h-10 neo-inset rounded-lg flex items-center justify-center text-cyan-500 group-hover:translate-x-1 transition-transform">
                        <ChevronRight size={20} />
                      </div>
                    </Link>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
