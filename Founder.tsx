import React from "react";
import { motion } from "motion/react";
import { MessageSquare, Smartphone, Users, Zap, Award, Target, Rocket } from "lucide-react";

export default function Founder() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-200 text-cyan-600 text-[10px] font-mono font-bold mb-6 uppercase tracking-widest"
          >
            <Award size={14} />
            The Visionary Behind Arsa Fit
          </motion.div>
          <h1 className="text-5xl lg:text-7xl font-display font-black mb-6 text-slate-900 tracking-tight">
            Meet Our <span className="text-cyan-500">Founder</span>
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">
            Bridging the gap between human effort and digital precision to redefine the fitness industry.
          </p>
        </div>

        <div className="neo-card p-8 lg:p-16 relative overflow-hidden group mb-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-100/50 blur-[120px] -z-10" />
          
          <div className="grid lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="w-56 h-56 lg:w-72 lg:h-72 rounded-3xl neo-card p-3 mb-8 relative bg-white"
              >
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-slate-50 to-white flex items-center justify-center text-7xl font-display font-black text-cyan-500 shadow-inner">
                  AS
                </div>
                <div className="absolute -bottom-4 -right-4 w-14 h-14 bg-cyan-500 rounded-2xl flex items-center justify-center text-white shadow-[8px_8px_20px_rgba(6,182,212,0.3)]">
                  <Zap size={28} />
                </div>
              </motion.div>
              
              <h3 className="text-4xl font-display font-black mb-2 text-slate-900">Aryan Satapara</h3>
              <p className="text-cyan-600 font-mono font-bold uppercase tracking-widest text-[10px] mb-8">Founder & Lead Architect</p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                <a href="mailto:aryansatapara@arsafitai.com" className="btn-cyan px-8 py-4 text-sm flex items-center justify-center gap-2 group/btn">
                  <MessageSquare size={18} /> 
                  <span>Contact Directly</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="relative">
                <div className="absolute -left-8 -top-4 text-8xl text-cyan-100 font-serif opacity-50">"</div>
                <p className="text-2xl lg:text-3xl text-slate-800 leading-relaxed italic font-medium relative z-10">
                  I am building ARSA FIT AI to solve the systemic inaccuracies that plague the fitness industry. Gyms fail not because people lack effort, but because they lack the precision to track that effort accurately.
                </p>
              </div>

              <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
                <p>
                  Aryan Satapara founded ARSA FIT AI with a singular mission: to bridge the gap between effort and outcomes. Having witnessed how traditional gyms struggle with member retention and imprecise progress tracking, he set out to create a platform that leverages advanced AI and 3D Bio-Digital Twin technology.
                </p>
                <p>
                  By integrating real-time skeletal tracking and hybridized exercise programming, Aryan is ensuring that every athlete's hard work is met with data-driven results. ARSA FIT AI isn't just a management tool; it's a digital evolution of the fitness experience.
                </p>
              </div>

              <div className="pt-8 border-t border-slate-100 grid sm:grid-cols-2 gap-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 neo-inset rounded-xl flex items-center justify-center text-cyan-500 bg-white">
                    <Smartphone size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-slate-400 font-mono font-bold tracking-widest">Direct Line</div>
                    <a href="mailto:aryansatapara@arsafitai.com" className="text-sm font-bold text-slate-900 hover:text-cyan-500 transition-colors">aryansatapara@arsafitai.com</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 neo-inset rounded-xl flex items-center justify-center text-cyan-500 bg-white">
                    <Users size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-slate-400 font-mono font-bold tracking-widest">Team Growth</div>
                    <div className="text-sm font-bold text-slate-900">Scaling for 2026 Launch</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <StatCard 
            icon={<Target className="text-cyan-500" />}
            title="Our Mission"
            description="To provide gyms with the most accurate AI-driven intelligence to guarantee member results and business growth."
          />
          <StatCard 
            icon={<Rocket className="text-cyan-500" />}
            title="Our Vision"
            description="To become the global standard for digital fitness infrastructure, powering the next generation of smart gyms."
          />
          <StatCard 
            icon={<Zap className="text-cyan-500" />}
            title="Our Values"
            description="Precision, transparency, and relentless innovation in every line of code we write."
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="neo-card p-8 bg-white">
      <div className="w-14 h-14 neo-inset rounded-2xl flex items-center justify-center mb-6 bg-white">
        {icon}
      </div>
      <h3 className="text-xl font-display font-black mb-3 text-slate-900">{title}</h3>
      <p className="text-slate-500 leading-relaxed font-medium">{description}</p>
    </div>
  );
}
