import React, { useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "motion/react";
import { 
  Activity, 
  Brain, 
  Camera, 
  ChevronRight, 
  Clock, 
  LayoutDashboard, 
  MessageSquare, 
  Smartphone, 
  User,
  Users,
  Zap,
  BarChart3,
  Database,
  Eye,
  Dumbbell,
  Flame,
  CheckCircle,
  HeartPulse,
  TrendingUp,
  Wallet,
  AlertTriangle,
  LineChart,
  Cpu,
  Shield
} from "lucide-react";
import { Link } from "react-router-dom";
import Hero3D from "../components/Hero3D";
import TechModal3D from "../components/TechModal3D";

export default function Home() {
  const [activeModal, setActiveModal] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
  }>({
    isOpen: false,
    title: "",
    description: "",
    icon: <Brain />,
    color: "#00F2FF"
  });

  const openModal = (title: string, description: string, icon: React.ReactNode, color: string) => {
    setActiveModal({ isOpen: true, title, description, icon, color });
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="pt-20 pb-32 px-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-200 text-orange-600 text-xs font-bold mb-6">
              <Clock size={14} />
              CURRENTLY IN ACTIVE DEVELOPMENT
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[112px] font-black leading-[0.9] mb-8 text-slate-900 tracking-tighter font-display uppercase">
              The Future of <br />
              <span className="text-cyan-500">Fitness</span> <br />
              Intelligence.
            </h1>
            <p className="text-lg lg:text-xl text-slate-500 mb-10 max-w-xl leading-relaxed font-medium">
              ARSA FIT AI is a stock-terminal style SaaS engineered to bridge the accuracy gap. We are building the most advanced gym management ecosystem ever conceived.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/#contact" 
                className="btn-cyan flex items-center gap-2"
              >
                Request Demo <ChevronRight size={18} />
              </Link>
              <button 
                onClick={() => openModal(
                  "Neural Core V2", 
                  "Our proprietary neural engine processing 33-point skeletal data at sub-millisecond latency. Engineered for zero-error form analysis.",
                  <Cpu />,
                  "#00F2FF"
                )}
                className="px-6 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition-all font-bold text-slate-600 flex items-center gap-2"
              >
                Explore Neural Tech <Zap size={18} className="text-cyan-500" />
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative h-[300px] sm:h-[400px] lg:h-[600px] flex items-center justify-center"
          >
            <div className="absolute inset-0 z-0">
              <Hero3D />
            </div>
            
            {/* Floating Info Cards for Value Proposition */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              onClick={() => openModal(
                "Skeletal Intelligence", 
                "Real-time 33-point skeletal tracking using advanced computer vision. Detects equipment occlusion and corrects form instantly.",
                <Brain />,
                "#00F2FF"
              )}
              className="absolute top-0 right-0 lg:-right-10 z-10 neo-card p-3 sm:p-4 bg-white/80 backdrop-blur-sm border-cyan-100 max-w-[150px] sm:max-w-[200px] cursor-pointer hover:scale-105 transition-transform"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-500">
                  <Brain size={16} />
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Intelligence</div>
              </div>
              <p className="text-xs text-slate-600 font-medium">Real-time skeletal tracking for 100% accuracy.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              onClick={() => openModal(
                "Bio-Digital Twin", 
                "A 3D digital representation of your physical progress. Visualizes muscle density, fat distribution, and postural changes over time.",
                <Activity />,
                "#F97316"
              )}
              className="absolute bottom-0 left-0 lg:-left-10 z-10 neo-card p-3 sm:p-4 bg-white/80 backdrop-blur-sm border-orange-100 max-w-[150px] sm:max-w-[200px] cursor-pointer hover:scale-105 transition-transform"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500">
                  <Activity size={16} />
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Bio-Twin</div>
              </div>
              <p className="text-xs text-slate-600 font-medium">3D Bio-Digital Twin technology for progress visualization.</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Tech Modal */}
        <TechModal3D 
          isOpen={activeModal.isOpen}
          onClose={() => setActiveModal(prev => ({ ...prev, isOpen: false }))}
          title={activeModal.title}
          description={activeModal.description}
          icon={activeModal.icon}
          color={activeModal.color}
        />
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-cyan-600 font-bold uppercase tracking-widest text-[10px] mb-4">Feature Preview — Not Yet Released</div>
            <h2 className="text-3xl lg:text-5xl font-black mb-4 text-slate-900 tracking-tight">Master Feature <span className="text-cyan-500">Ecosystem</span></h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">Explore our 21 cutting-edge tools currently under development, engineered to bridge the accuracy gap and guarantee 20% retention growth.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <FeatureCard 
              id="absentees"
              icon={<Users className="text-cyan-500" />}
              title="Absentees Management"
              description="Automated direct messaging alerts triggered after 3 consecutive days of absence."
            />
            <FeatureCard 
              id="cctv"
              icon={<Eye className="text-cyan-500" />}
              title="AI CCTV Monitoring"
              description="33-point skeletal tracking for real-time form analysis and injury alerts."
            />
            <FeatureCard 
              id="silent-quit"
              icon={<HeartPulse className="text-cyan-500" />}
              title="Silent-Quit Prediction"
              description="Behavioral AI flags 'at-risk' members before they even miss a session."
            />
            <FeatureCard 
              id="profit-loss"
              icon={<BarChart3 className="text-cyan-500" />}
              title="Profit/Loss Intelligence"
              description="Real-time calculation of operational expenses vs. revenue via 3D graphs."
            />
          </div>

          <div className="mt-16 text-center">
            <Link to="/features" className="btn-cyan px-12 py-4 text-lg inline-flex items-center gap-2">
              Explore All 21 Features <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Superiority Section */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black mb-8 leading-tight tracking-tight text-slate-900">
                The <span className="text-cyan-500">Superiority</span> of Precision.
              </h2>
              <p className="text-slate-500 text-lg mb-12 leading-relaxed">
                Traditional gym management is reactive. ARSA FIT AI is predictive. We don't just manage your gym; we engineer its growth through 21 specialized AI modules that work in perfect harmony.
              </p>
              <div className="space-y-6">
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500 shrink-0">
                    <Zap size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 text-slate-900">21 Specialized Modules</h4>
                    <p className="text-slate-500 text-sm">From skeletal tracking to financial leakage detection, every aspect of your business is covered by dedicated AI intelligence.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500 shrink-0">
                    <TrendingUp size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 text-slate-900">Guaranteed Retention</h4>
                    <p className="text-slate-500 text-sm">Our behavioral AI identifies churn risks 14 days in advance, allowing you to rescue members before they even think of quitting.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500/10 blur-[120px] rounded-full" />
              <div className="neo-card p-8 bg-white border-slate-200 relative z-10">
                <div className="space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px] font-mono">AI Accuracy</span>
            <span className="text-cyan-600 font-mono font-bold">99.2%</span>
          </div>
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px] font-mono">Processing Speed</span>
            <span className="text-cyan-600 font-mono font-bold">&lt; 50ms</span>
          </div>
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px] font-mono">Data Points / Sec</span>
            <span className="text-cyan-600 font-mono font-bold">12,400</span>
          </div>
                  <div className="pt-4">
                    <div className="text-[10px] text-slate-400 uppercase mb-2 font-bold">Neural Network Load</div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        animate={{ width: ['20%', '80%', '40%', '90%', '30%'] }}
                        transition={{ duration: 10, repeat: Infinity }}
                        className="h-full bg-cyan-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-24 px-6 bg-white overflow-hidden border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute inset-0 bg-orange-500/5 blur-[120px] rounded-full" />
              <div className="neo-card p-8 bg-slate-50 border-slate-200 relative z-10">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-[10px] font-mono font-black text-cyan-600 uppercase tracking-[0.2em] mb-3">Our Mission</h3>
                    <p className="text-slate-600 leading-relaxed font-medium">
                      To bridge the gap between human potential and artificial intelligence in the fitness industry, empowering gym owners with precision-engineered automation.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[10px] font-mono font-black text-orange-600 uppercase tracking-[0.2em] mb-3">Our Vision</h3>
                    <p className="text-slate-600 leading-relaxed font-medium">
                      To become the global standard for AI-driven gym management and member performance optimization, creating a world where every workout is data-backed and every business is predictive.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-display font-black mb-8 leading-tight tracking-tight text-slate-900">
                The <span className="text-orange-500">Story</span> Behind the Tech.
              </h2>
              <div className="space-y-6 text-slate-500 text-lg leading-relaxed font-medium">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 italic">
                  "ARSA FIT AI was born from a simple observation: the fitness industry was drowning in data but starving for intelligence."
                </div>
                <p>
                  Founded by a team of visionaries and AI engineers, ARSA FIT AI emerged from the need for a truly intelligent, data-driven approach to fitness. We recognized that while gyms were collecting vast amounts of data, they lacked the tools to turn that data into actionable insights that drive member retention and business growth.
                </p>
                <div className="pt-4 border-t border-slate-100">
                  <h4 className="text-slate-900 font-display font-bold mb-2">Our Unique Selling Proposition</h4>
                  <p className="text-sm">
                    ARSA FIT AI is the only gym management ecosystem that combines 33-point skeletal tracking with a 3D Bio-Digital Twin morphological engine. Our precision-engineered AI doesn't just track workouts; it visualizes progress and predicts churn with 99.2% accuracy.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="py-24 px-6 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500 rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="text-orange-600 font-bold uppercase tracking-widest text-[10px] mb-4">Development Timeline</div>
            <h2 className="text-3xl lg:text-5xl font-black mb-4 text-slate-900 tracking-tight">Our <span className="text-cyan-500">Roadmap</span></h2>
            <p className="text-slate-500 max-w-2xl mx-auto">ARSA FIT AI is built with precision. Here is our path to a stable, full-scale release, engineered to bridge the accuracy gap.</p>
          </div>
          
          <div className="space-y-12 relative">
            {/* Vertical Line */}
            <div className="absolute left-[7px] top-4 bottom-4 w-[2px] bg-slate-200 hidden md:block" />
            
            <RoadmapItem 
              phase="Phase 1"
              date="Q2 2026"
              title="Neural Core Validation"
              description="Successful stress-testing of 33-point skeletal tracking algorithms with <50ms latency. Initial direct messaging API bridge for automated member rescue nudges."
              status="Completed"
            />
            <RoadmapItem 
              phase="Phase 2"
              date="Q3 2026"
              title="Real-World Edge Deployment"
              description="Onboarding 10+ Tier-1 gym partners for real-world data harvesting. Fine-tuning the ARSA-Vision-V2 model for diverse lighting and equipment occlusion scenarios."
              status="In Progress"
              active
            />
            <RoadmapItem 
              phase="Phase 3"
              date="8/11/26"
              title="Core Intelligence Deployment"
              description="Global rollout of Core Intelligence tiers. Launch of the ARSA Terminal Dashboard with real-time behavioral analytics and automated lead-escalation Kanban workflows."
              status="Upcoming"
            />
            <RoadmapItem 
              phase="Phase 4"
              date="1/12/26"
              title="Vision Pro & Nutrition AI"
              description="Integration of the ARSA-Meal-Scanner (Photo-to-Macro) and Hybridized Diet Logic. Deployment of the Injury Alert System with real-time skeletal form correction overlays."
              status="Upcoming"
            />
            <RoadmapItem 
              phase="Phase 5"
              date="Q1 2027"
              title="Bio-Digital Twin & Global Scale"
              description="Full-scale integration of the 3D Bio-Digital Twin morphological engine. Launch of the Multi-Franchise Command Center with predictive churn AI and global financial leakage monitoring."
              status="Upcoming"
            />
          </div>
        </div>
      </section>

      {/* Pricing / Tiers */}
      <section id="pricing" className="py-32 px-6 bg-white overflow-hidden relative">
        {/* Background Accents */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 text-[10px] font-black uppercase tracking-widest mb-6"
            >
              <Zap size={12} /> Flexible Scaling
            </motion.div>
            <h2 className="text-4xl lg:text-7xl font-black mb-6 text-slate-900 tracking-tight">
              Elite <span className="text-cyan-500">Subscription</span> Matrix
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
              Select your software division and scale based on your facility's user capacity. Engineered for precision, built for growth.
            </p>
          </div>

          <PricingMatrix />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="text-cyan-600 font-bold uppercase tracking-widest text-xs mb-4">Get In Touch</div>
          <h2 className="text-4xl lg:text-6xl font-black mb-6 text-slate-900 tracking-tight">Ready to <span className="text-cyan-500 underline decoration-cyan-500/30 underline-offset-8">Power Up</span>?</h2>
          <p className="text-slate-500 mb-4 text-lg">Tell us about your gym and we will craft a personalized AI solution for your business.</p>
          <a href="mailto:aryansatapara@arsafitai.com" className="text-cyan-600 font-mono text-sm hover:underline font-bold">aryansatapara@arsafitai.com</a>
        </div>

        <div className="max-w-2xl mx-auto neo-card p-8 lg:p-12 bg-white">
          <form action="https://api.web3forms.com/submit" method="POST" className="space-y-6">
            <input type="hidden" name="access_key" value="c6def0e2-6994-4eea-a227-d94c0e52411a" />
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <input 
                type="text" 
                name="name" 
                required 
                placeholder="John Doe"
                className="w-full neo-inset bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-cyan-500 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <input 
                type="email" 
                name="email" 
                required 
                placeholder="you@yourgym.com"
                className="w-full neo-inset bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-cyan-500 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Tell Us About Your Gym</label>
              <textarea 
                name="message" 
                required 
                placeholder="Number of members, current challenges, what you are looking for..."
                rows={4}
                className="w-full neo-inset bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-cyan-500 outline-none transition-all resize-none"
              ></textarea>
            </div>

            <button type="submit" className="w-full btn-cyan py-4 flex items-center justify-center gap-2">
              <Zap size={18} /> Submit Inquiry
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

const FeatureCard: React.FC<{ id: string, icon: React.ReactNode, title: string, description: string }> = ({ id, icon, title, description }) => {
  const link = id === "cctv" 
    ? "/features/cctv-injury-alert" 
    : id === "meal-scanner" 
      ? "/features/meal-scanner" 
      : id === "trainer"
        ? "/features/trainer-management"
        : `/feature/${id}`;
  return (
    <Link to={link}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{ 
          y: -10, 
          transition: { duration: 0.2 }
        }}
        viewport={{ once: true }}
        className="overflow-hidden group hover:border-cyan-500/30 transition-all h-full flex flex-col neo-card p-8 bg-white border-slate-200"
      >
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all bg-cyan-500/10 text-cyan-500">
          {icon}
        </div>
        <h3 className="text-xl font-black mb-3 group-hover:text-cyan-500 transition-colors text-slate-900 tracking-tight">{title}</h3>
        <p className="text-slate-500 leading-relaxed text-sm flex-1 font-medium">{description}</p>
        <div className="mt-6 flex items-center gap-2 text-cyan-500 font-black text-[10px] uppercase tracking-[0.2em]">
          Explore Intelligence <ChevronRight size={14} />
        </div>
      </motion.div>
    </Link>
  );
}

function RoadmapItem({ phase, date, title, description, status, active = false }: { phase: string, date: string, title: string, description: string, status: string, active?: boolean }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex gap-8 relative group"
    >
      <div className="flex flex-col items-center">
        <motion.div 
          whileHover={{ scale: 1.5 }}
          className={`w-4 h-4 rounded-full ${active ? 'bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.6)]' : 'bg-slate-200'} z-10 transition-transform`} 
        />
        <div className="flex-1 w-px bg-slate-200 group-hover:bg-cyan-500/20 transition-colors" />
      </div>
      <div className="pb-12">
        <div className="flex items-center gap-3 mb-1">
          <div className={`text-[10px] font-black uppercase tracking-[0.2em] ${active ? 'text-cyan-600' : 'text-slate-400'}`}>{phase}</div>
          <div className="w-1 h-1 rounded-full bg-slate-200" />
          <div className={`text-[10px] font-bold ${active ? 'text-cyan-600' : 'text-slate-400'} uppercase tracking-widest`}>{date}</div>
          {status && (
            <div className={`ml-2 px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-tighter ${
              status === 'Completed' ? 'bg-emerald-500/10 text-emerald-600' : 
              status === 'In Progress' ? 'bg-cyan-500/10 text-cyan-600' : 
              'bg-slate-100 text-slate-400'
            }`}>
              {status}
            </div>
          )}
        </div>
        <h3 className="text-2xl font-black mb-3 group-hover:translate-x-2 transition-transform text-slate-900 tracking-tight">{title}</h3>
        <p className="text-slate-500 max-w-lg leading-relaxed text-sm font-medium">{description}</p>
      </div>
    </motion.div>
  );
}

function PricingMatrix() {
  const [capacity, setCapacity] = React.useState<"75" | "125" | "800">("125");
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-60, 60], [10, -10]);
  const rotateY = useTransform(x, [-150, 150], [-10, 10]);
  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  const handleMouseMove = (event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const tiers = [
    {
      id: "core",
      name: "Core Intelligence",
      tagline: "Foundational AI Automation",
      description: "Engineered for high-accuracy member tracking and automated retention nudges. Bridging the data gap with neural precision.",
      features: [
        "Automated Member Rescue Nudges",
        "Inquiry Kanban Command Center",
        "Behavioral Analytics Engine",
        "Omnichannel API Integration",
        "AI Data Security (SOC2 Ready)"
      ]
    },
    {
      id: "vision",
      name: "Vision Pro",
      tagline: "Advanced Neural Monitoring",
      highlight: true,
      description: "33-point skeletal tracking and real-time injury prevention. The gold standard in computer vision for elite fitness facilities.",
      features: [
        "Real-time Skeletal Form Analysis",
        "Automated Injury Alert System",
        "Equipment Occlusion Correction",
        "Live Calorie Expenditure Tracking",
        "API & Webhook Integration"
      ]
    },
    {
      id: "enterprise",
      name: "Enterprise Master",
      tagline: "Global Ecosystem Infrastructure",
      description: "Multi-franchise command center with 3D Bio-Digital Twin integration. Engineered for global scale and predictive growth.",
      features: [
        "3D Bio-Digital Twin Morphing",
        "Multi-Franchise Command Center",
        "Predictive Churn AI Modeling",
        "AI Meal Scanner (Macro-Sync)",
        "End-to-End Neural Encryption"
      ]
    }
  ];

  const capacityConfig = {
    "75": { label: "75 Users", type: "Micro Distribution" },
    "125": { label: "125 Users", type: "Growth Distribution" },
    "800": { label: "800+ Users", type: "Enterprise Distribution" }
  };

  return (
    <div className="space-y-20">
      {/* Capacity Selector: Elite Segmented Control */}
      <div className="flex justify-center">
        <motion.div 
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX: springRotateX, rotateY: springRotateY }}
          className="inline-flex p-1.5 bg-slate-100 border border-slate-200 rounded-2xl shadow-xl relative perspective-[1000px] preserve-3d"
        >
          {(["75", "125", "800"] as const).map((cap) => (
            <motion.button
              key={cap}
              onClick={() => setCapacity(cap)}
              whileHover={{ scale: 1.02, translateZ: 20 }}
              whileTap={{ scale: 0.98, translateZ: -10 }}
              className={`relative px-8 py-4 rounded-xl transition-colors duration-300 z-10 preserve-3d flex flex-col items-center gap-1 ${
                capacity === cap 
                  ? "text-white" 
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <span className="relative z-20 block text-[10px] font-black uppercase tracking-[0.2em]">{capacityConfig[cap].type}</span>
              <span className="relative z-20 block text-[9px] font-bold opacity-70">{capacityConfig[cap].label}</span>
              {capacity === cap && (
                <motion.div
                  layoutId="active-capacity"
                  className="absolute inset-0 bg-cyan-500 rounded-xl shadow-[0_0_30px_rgba(0,242,255,0.4)] z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Pricing Grid: 3D Perspective Container */}
      <div className="grid lg:grid-cols-3 gap-10 perspective-[2000px]">
        {tiers.map((tier) => (
          <VenturePriceCard 
            key={tier.id}
            tier={tier.name}
            tagline={tier.tagline}
            description={tier.description}
            features={tier.features}
            highlight={tier.highlight}
            capacity={`${capacityConfig[capacity].type} (${capacityConfig[capacity].label})`}
          />
        ))}
      </div>
    </div>
  );
}

function VenturePriceCard({ tier, tagline, description, features, highlight = false, capacity }: { 
  tier: string, 
  tagline: string,
  description: string,
  features: string[], 
  highlight?: boolean,
  capacity: string
}) {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ 
        rotateY: highlight ? 0 : 5, 
        rotateX: highlight ? 0 : -2,
        z: 20,
        transition: { duration: 0.4, ease: "easeOut" }
      }}
      viewport={{ once: true }}
      className={`relative flex flex-col p-10 lg:p-12 rounded-[2.5rem] border transition-all duration-700 preserve-3d ${
        highlight 
          ? 'bg-slate-900 border-cyan-500/40 shadow-[0_0_80px_rgba(0,242,255,0.15)] scale-105 z-20' 
          : 'bg-white border-slate-200 hover:border-cyan-500/20 shadow-xl'
      }`}
    >
      {/* Magnetic Pulse for Highlighted Tier */}
      {highlight && (
        <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent animate-pulse" />
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-cyan-500 text-slate-900 text-[10px] font-black px-8 py-2 rounded-full uppercase tracking-[0.3em] shadow-[0_0_30px_rgba(0,242,255,0.6)] z-30">
            Magnetic Choice
          </div>
        </div>
      )}

      <div className="mb-12 relative z-10">
        <div className={`${highlight ? 'text-cyan-400' : 'text-cyan-600'} text-[10px] font-black uppercase tracking-[0.4em] mb-6 flex items-center gap-3`}>
          <div className={`w-1.5 h-1.5 rounded-full ${highlight ? 'bg-cyan-400' : 'bg-cyan-600'} animate-ping`} />
          {capacity} Scale
        </div>
        <h3 className={`text-4xl lg:text-5xl font-black mb-2 tracking-tighter font-display ${highlight ? 'text-white' : 'text-slate-900'}`}>{tier}</h3>
        <div className={`${highlight ? 'text-cyan-400' : 'text-cyan-600'} text-[11px] font-mono font-bold uppercase tracking-[0.2em] mb-6`}>{tagline}</div>
        <p className={`text-sm leading-relaxed font-medium ${highlight ? 'text-slate-400' : 'text-slate-500'}`}>{description}</p>
      </div>

      <div className="space-y-6 flex-1 mb-12 relative z-10">
        {features.map((f, i) => (
          <div key={i} className={`flex items-start gap-4 text-sm group transition-all ${highlight ? 'text-slate-300' : 'text-slate-600'}`}>
            <div className={`mt-1 w-5 h-5 rounded-lg flex items-center justify-center border transition-all ${
              highlight ? 'bg-cyan-500/10 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
            }`}>
              <CheckCircle size={12} className="text-cyan-500" />
            </div>
            <span className={`font-semibold tracking-tight transition-colors ${highlight ? 'group-hover:text-white' : 'group-hover:text-slate-900'}`}>{f}</span>
          </div>
        ))}
      </div>

      <button className={`w-full py-6 rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] transition-all duration-500 relative z-10 ${
        highlight 
          ? 'bg-cyan-500 text-slate-900 hover:shadow-[0_0_50px_rgba(0,242,255,0.5)] scale-[1.02]' 
          : 'bg-slate-900 text-white hover:bg-slate-800'
      }`}>
        Initiate Onboarding
      </button>

      {/* Trust Badges Placeholder */}
      <div className={`mt-8 pt-8 border-t flex justify-between items-center opacity-40 grayscale hover:grayscale-0 transition-all ${highlight ? 'border-white/5' : 'border-slate-100'}`}>
            <div className={`text-[8px] font-mono font-black uppercase tracking-widest ${highlight ? 'text-white' : 'text-slate-900'}`}>Neural Encryption</div>
            <div className={`text-[8px] font-mono font-black uppercase tracking-widest ${highlight ? 'text-white' : 'text-slate-900'}`}>SOC2 Compliant</div>
      </div>
    </motion.div>
  );
}
