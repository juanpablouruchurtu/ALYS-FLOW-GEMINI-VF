
import React from 'react';
import { motion } from 'framer-motion';
import { Logo } from './Logo';
import { ChevronRight, ArrowUpRight, Shield, Zap, Target } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
  onLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart, onLogin }) => {
  return (
    <div className="min-h-screen bg-obsidian relative overflow-hidden font-sans">
      {/* Enhanced Mesh Gradient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{
            x: [-150, 150, -150],
            y: [-100, 100, -100],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-64 -left-64 w-[800px] h-[800px] bg-crimson/25 rounded-full blur-[150px]"
        />
        <motion.div 
          animate={{
            x: [150, -150, 150],
            y: [100, -100, 100],
            scale: [1.3, 1, 1.3],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-64 -right-64 w-[1000px] h-[1000px] bg-crimson/15 rounded-full blur-[180px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#0A0A0B_100%)] opacity-40" />
      </div>

      <nav className="relative z-10 max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-8">
          <button 
            onClick={onLogin} 
            className="text-gray-300 hover:text-white transition-all font-semibold px-5 py-2.5 rounded-xl border-2 border-white/10 hover:border-crimson/50 hover:bg-crimson/5"
          >
            Iniciar Sesión
          </button>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-12">
        {/* Centered Hero Section */}
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-charcoal/50 border border-white/10 rounded-full text-sm text-gray-400 mb-8 backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-emerald animate-pulse" />
              Versión 2.0 disponible ahora
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1] max-w-4xl">
              Domina tu <span className="bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent">Capital.</span><br />
              <span className="text-crimson">Conquista</span> tu Libertad.
            </h1>
            
            <p className="text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed">
              La plataforma definitiva para gestionar las finanzas de tu empresa y vida personal con la precisión que el 2026 exige.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-20">
              <button 
                onClick={onStart}
                className="flex items-center justify-center gap-2 bg-crimson hover:bg-red-700 text-white px-10 py-5 rounded-2xl text-xl font-bold transition-all shadow-[0_0_40px_rgba(207,32,46,0.3)] group scale-100 hover:scale-105 active:scale-95"
              >
                Empieza ahora <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Centered Preview Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative w-full max-w-4xl"
          >
            <div className="glass rounded-[32px] p-8 lg:p-12 border border-white/10 shadow-2xl relative z-10 overflow-hidden backdrop-blur-3xl">
               <div className="flex items-center justify-between mb-10">
                 <div className="flex gap-2">
                   <div className="w-3 h-3 rounded-full bg-red-500/50" />
                   <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                   <div className="w-3 h-3 rounded-full bg-green-500/50" />
                 </div>
                 <div className="text-xs text-gray-500 font-mono tracking-widest">PROYECCIÓN ENERO 2026</div>
               </div>
               
               <div className="space-y-10">
                 <div className="flex items-end justify-between gap-4 h-48">
                   {[40, 70, 45, 90, 65, 80, 50, 85, 60, 95].map((h, i) => (
                     <div key={i} className="flex-1 space-y-2">
                       <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 1.5, delay: 0.5 + (i * 0.1) }}
                        className={`w-full rounded-t-xl transition-all ${i === 5 ? 'bg-crimson shadow-[0_0_25px_rgba(207,32,46,0.5)]' : 'bg-white/10'}`} 
                       />
                     </div>
                   ))}
                 </div>
                 
                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                   <div className="p-6 bg-white/5 rounded-3xl border border-white/5 backdrop-blur-sm">
                     <div className="text-xs text-gray-500 mb-2 uppercase font-bold tracking-tighter">Balance Activo</div>
                     <div className="font-mono text-2xl text-emerald">$245,000</div>
                   </div>
                   <div className="p-6 bg-white/5 rounded-3xl border border-white/5 backdrop-blur-sm">
                     <div className="text-xs text-gray-500 mb-2 uppercase font-bold tracking-tighter">Gastos Mensuales</div>
                     <div className="font-mono text-2xl text-crimson">$42,500</div>
                   </div>
                   <div className="p-6 bg-white/5 rounded-3xl border border-white/5 backdrop-blur-sm">
                     <div className="text-xs text-gray-500 mb-2 uppercase font-bold tracking-tighter">Rendimiento</div>
                     <div className="font-mono text-2xl text-white">+18.4%</div>
                   </div>
                 </div>
               </div>
            </div>
            
            {/* Decorative Floating Icon */}
            <motion.div 
              animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-8 -right-8 glass p-5 rounded-3xl border border-white/10 z-20 shadow-2xl hidden md:block"
            >
              <ArrowUpRight className="text-emerald w-10 h-10" />
            </motion.div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 pt-12 mb-32">
          {[
            { icon: Shield, title: "Seguridad Bancaria", desc: "Tus datos están aislados y encriptados localmente para máxima privacidad." },
            { icon: Zap, title: "Rápido e Intuitivo", desc: "Diseñado para profesionales que no tienen tiempo que perder." },
            { icon: Target, title: "Metas Claras", desc: "Establece objetivos de ahorro y sigue tu progreso en tiempo real." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="p-10 glass rounded-[32px] border border-white/5 hover:border-crimson/20 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-crimson/5 rounded-full blur-3xl -mr-12 -mt-12 transition-all group-hover:bg-crimson/10" />
              <feature.icon className="w-12 h-12 text-crimson mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform" />
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-lg">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Footer Section */}
        <footer className="relative z-10 py-12 border-t border-white/5 text-center">
          <p className="text-gray-500 text-sm tracking-widest font-medium">
            &copy; 2026 Desarrollado por{' '}
            <a 
              href="https://ud-estudio.com/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-crimson hover:text-red-400 transition-colors font-bold"
            >
              Ud-Estudio
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
};
