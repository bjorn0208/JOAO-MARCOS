import React, { useState, useEffect, useCallback, useRef } from 'react';
import { slides } from './data';
import { ChevronLeft, ChevronRight, Maximize, Minimize, Phone, Crosshair } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    window.addEventListener('fullscreenchange', onFullscreenChange);
    return () => window.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const slide = slides[currentSlide];

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useTransform(mouseY, [0, 1], [5, -5]);
  const rotateY = useTransform(mouseX, [0, 1], [-5, 5]);

  const handlePointerMove = (e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <div 
      className="relative w-full h-screen overflow-hidden bg-[#020617] font-sans text-slate-50 selection:bg-cyan-500/30 perspective-1500"
      onPointerMove={handlePointerMove}
    >
      {/* Dynamic Technological Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none transform-style-3d">
        <div className="absolute inset-0 tech-grid opacity-20" />
        
        <motion.div 
          style={{ rotateX, rotateY }}
          className="absolute inset-0 w-full h-full transform-style-3d flex items-center justify-center"
        >
          <motion.div 
            animate={{ 
              rotateZ: [0, 360],
            }}
            transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
            className="absolute w-[150vw] h-[150vw] rounded-full border border-blue-500/5 shadow-[inset_0_0_100px_rgba(59,130,246,0.1)]" 
            style={{ transform: 'translateZ(-500px)' }}
          />
          <motion.div 
             animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1], x: ['-5%', '5%', '-5%'] }}
             transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             className="absolute w-[70vw] h-[70vw] rounded-full bg-cyan-900/20 blur-[150px]"
             style={{ transform: 'translateZ(-800px)' }}
          />
          <motion.div 
             animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.2, 1], y: ['5%', '-5%', '5%'] }}
             transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
             className="absolute w-[70vw] h-[70vw] rounded-full bg-purple-900/20 blur-[150px]"
             style={{ transform: 'translateZ(-600px)' }}
          />
        </motion.div>
      </div>

      {/* Main Slide Content Area */}
      <main className="relative z-10 w-full h-full flex flex-col items-center justify-center p-8 md:p-16 perspective-1000 overflow-hidden">
        <motion.div 
           style={{ rotateX, rotateY }} 
           className="w-full h-full transform-style-3d flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, rotateY: 90, z: -600, scale: 0.8 }}
              animate={{ opacity: 1, rotateY: 0, z: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: -90, z: -600, scale: 0.8 }}
              transition={{ duration: 0.7, type: "spring", stiffness: 60, damping: 20 }}
              className="w-full max-w-6xl mx-auto h-full flex items-center justify-center transform-style-3d"
            >
              <div className="relative w-full">
                 {/* Decorative targeting crosshairs purely for visual tech feel */}
                 <Crosshair className="absolute -top-12 -left-12 text-cyan-500/30 w-8 h-8 hidden md:block" />
                 <Crosshair className="absolute -bottom-12 -right-12 text-blue-500/30 w-8 h-8 hidden md:block" />
                 
                 {slide.type === 'cover' && <CoverSlide slide={slide} />}
                 {slide.type === 'content' && <ContentSlide slide={slide} />}
                 {slide.type === 'grid' && <GridSlide slide={slide} />}
                 {slide.type === 'contact' && <ContactSlide slide={slide} />}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </main>

      {/* Controls & Navigation */}
      <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-between items-center px-8">
        <div className="flex items-center space-x-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-8 bg-blue-500' : 'w-2 bg-slate-700 hover:bg-slate-500'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <span className="text-sm font-mono text-cyan-400 font-bold tracking-widest">
            SYS. {String(currentSlide + 1).padStart(2, '0')}/{String(slides.length).padStart(2, '0')}
          </span>
          <div className="flex bg-slate-900/80 backdrop-blur-md rounded border border-slate-700/50 p-1">
            <button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="p-2 text-cyan-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="w-px bg-slate-700/50 mx-1" />
            <button
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="p-2 text-cyan-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          <button
            onClick={toggleFullscreen}
            className="p-2.5 bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded text-cyan-400 hover:text-white hover:bg-slate-800 transition-colors hidden sm:block"
          >
            {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
}

// -- Slide Layout Components --

function CoverSlide({ slide }: { slide: any }) {
  return (
    <div className="text-center w-full flex flex-col items-center justify-center relative transform-style-3d">
      {/* Background abstract ring effect */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none transform-style-3d">
        <motion.div 
           animate={{ rotateZ: 360 }} 
           transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
           className="w-[350px] h-[350px] md:w-[650px] md:h-[650px] border border-cyan-500/20 border-dashed rounded-full absolute shadow-[0_0_100px_rgba(34,211,238,0.05)]" 
           style={{ transform: "translateZ(-100px)" }}
        />
        <motion.div 
           animate={{ rotateZ: -360 }} 
           transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
           className="w-[450px] h-[450px] md:w-[850px] md:h-[850px] border border-purple-500/10 rounded-full absolute" 
           style={{ transform: "translateZ(-200px)" }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, z: 200 }}
        animate={{ opacity: 1, scale: 1, z: 0 }}
        transition={{ delay: 0.3, duration: 1, type: "spring" }}
        className="mb-8 relative inline-block z-10"
      >
        <div className="absolute inset-0 bg-blue-500 blur-[100px] opacity-20 rounded-full" />
        <h1 className="relative font-display text-7xl md:text-9xl font-black tracking-tighter bg-gradient-to-br from-white via-cyan-200 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(34,211,238,0.4)]">
          {slide.title.split(' ')[0]}
        </h1>
        <div className="flex items-center justify-center space-x-4 mt-6">
          <div className="h-px bg-cyan-500/50 w-16" />
          <h2 className="relative font-mono text-2xl md:text-3xl font-bold tracking-[0.2em] text-cyan-400 uppercase opacity-90 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
            {slide.title.split(' ').slice(1).join(' ')}
          </h2>
          <div className="h-px bg-cyan-500/50 w-16" />
        </div>
      </motion.div>
      <motion.p 
        initial={{ opacity: 0, y: 20, z: 50 }}
        animate={{ opacity: 1, y: 0, z: 0 }}
        transition={{ delay: 0.7 }}
        className="text-lg md:text-2xl text-slate-300 font-tech font-light leading-relaxed max-w-3xl mx-auto z-10 tracking-wide border border-slate-700/50 bg-slate-900/50 backdrop-blur px-8 py-4 rounded"
      >
        <span className="text-cyan-400 mr-2">{"//"}</span>
        O Sistema Operacional da Sua Empresa
      </motion.p>
    </div>
  );
}

function ContentSlide({ slide }: { slide: any }) {
  const Icon = slide.icon;
  return (
    <div className="w-full flex flex-col md:flex-row gap-12 lg:gap-24 items-center transform-style-3d">
      <div className="md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left relative">
        <div className="absolute -left-8 -top-8 w-32 h-32 bg-blue-500/20 blur-[50px]" />
        {Icon && (
          <div className="w-24 h-24 border border-cyan-500/30 bg-cyan-950/40 backdrop-blur flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(34,211,238,0.15)] relative group">
            <div className="absolute inset-0 bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors" />
            <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50" />
            <Icon size={48} className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
          </div>
        )}
        <h2 className="font-display text-5xl lg:text-6xl font-bold bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent mb-4 tracking-tight drop-shadow-lg">
          {slide.title}
        </h2>
        <div className="w-full h-px bg-gradient-to-r from-cyan-500/50 to-transparent mt-4 mb-2 flex items-center">
            <div className="w-2 h-2 bg-cyan-400 rounded-sm shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
        </div>
        <span className="font-mono text-cyan-500/50 text-xs tracking-[0.3em] uppercase">Module_{slide.id.toString().padStart(2, '0')}</span>
      </div>

      <div className="md:w-2/3 flex flex-col gap-5">
        {slide.content.map((item: any, i: number) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 50, rotateX: 10 }}
            animate={{ opacity: 1, x: 0, rotateX: 0 }}
            transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 80 }}
            className="group relative bg-[#061022]/80 backdrop-blur-md border border-slate-800 rounded p-6 transition-all hover:border-cyan-500/40 hover:bg-[#0a1932]"
          >
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-cyan-500/0 group-hover:bg-cyan-400 group-hover:shadow-[0_0_15px_rgba(34,211,238,1)] transition-all" />
            <h3 className="font-mono text-cyan-400 font-bold text-sm tracking-wider uppercase mb-3 flex items-center">
              <span className="mr-2 opacity-50">[{i + 1}]</span>
              {item.label}
            </h3>
            <p className="text-slate-300 font-tech text-lg leading-relaxed">{item.text}</p>
            <div className="absolute right-4 top-4 text-xs font-mono text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">SYS.OK</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function GridSlide({ slide }: { slide: any }) {
  const Icon = slide.icon;
  return (
    <div className="w-full h-full flex flex-col justify-center transform-style-3d">
      <div className="flex items-center gap-6 mb-12 relative">
        <div className="absolute -left-12 -top-12 w-48 h-48 bg-purple-500/10 blur-[60px] pointer-events-none" />
        {Icon && (
          <div className="p-4 border border-purple-500/30 bg-purple-900/20 backdrop-blur relative shadow-[0_0_30px_rgba(168,85,247,0.15)]">
            <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-50 block" />
            <Icon size={40} className="text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
          </div>
        )}
        <h2 className="font-display text-5xl font-bold text-white tracking-tight drop-shadow-md">
          {slide.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {slide.content.map((item: any, i: number) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8, z: -50 }}
            animate={{ opacity: 1, scale: 1, z: 0 }}
            transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 90 }}
            className="group relative bg-[#061022]/80 backdrop-blur-md border border-slate-800/80 p-6 hover:border-purple-500/50 transition-colors hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] hover:-translate-y-1 transform-gpu"
          >
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-slate-600 opacity-50 group-hover:border-purple-400 group-hover:opacity-100 transition-colors" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-slate-600 opacity-50 group-hover:border-purple-400 group-hover:opacity-100 transition-colors" />
            
            <h3 className="font-mono text-purple-300 font-bold mb-3 tracking-wide uppercase text-sm">{item.label}</h3>
            <p className="font-tech text-slate-300 text-base leading-relaxed opacity-80 group-hover:opacity-100">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ContactSlide({ slide }: { slide: any }) {
  return (
    <div className="text-center max-w-3xl flex flex-col items-center">
      <motion.div 
        initial={{ rotateZ: -90, opacity: 0 }}
        animate={{ rotateZ: 0, opacity: 1 }}
        transition={{ duration: 1, type: "spring" }}
        className="w-28 h-28 border-2 border-dashed border-blue-500/40 bg-blue-900/10 backdrop-blur flex items-center justify-center mb-8 relative rounded-full shadow-[0_0_50px_rgba(59,130,246,0.2)]"
      >
        <Phone size={48} className="text-blue-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
        <div className="absolute inset-0 animate-ping rounded-full border border-blue-400 opacity-20" />
      </motion.div>
      <h2 className="font-display text-5xl md:text-6xl font-bold text-white mb-8 tracking-tighter drop-shadow-lg">
        Pronto para o Próximo Passo?
      </h2>
      
      <div className="space-y-8 mt-4">
        {slide.content.map((item: any, i: number) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.2 }}
            className="text-lg md:text-xl font-tech"
          >
            <div className="inline-block border border-slate-700/50 bg-slate-900/40 px-8 py-5 rounded group hover:border-blue-500/50 transition-colors">
               <strong className="font-mono text-blue-400 block mb-2 tracking-widest uppercase text-sm">
                 <span className="text-slate-500 mr-2">_</span>{item.label}
               </strong>
               <span className="text-slate-300">{item.text}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, type: "spring" }}
        className="mt-14 relative group overflow-hidden border border-blue-400/50 px-10 py-5 font-mono text-lg font-bold tracking-widest text-cyan-50 hover:bg-blue-500/10 transition-all shadow-[0_0_30px_rgba(37,99,235,0.2)] hover:shadow-[0_0_50px_rgba(37,99,235,0.6)]"
      >
        <span className="absolute inset-y-0 left-0 w-[2px] bg-blue-400 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        <span className="absolute inset-y-0 right-0 w-[2px] bg-blue-400 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        AGENDAR_DEMONSTRAÇÃO
      </motion.button>
    </div>
  );
}
