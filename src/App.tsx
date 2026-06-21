import React, { useState, useEffect, useCallback, useRef } from 'react';
import { slides, SlideData } from './data';
import { 
  ChevronLeft, 
  ChevronRight, 
  Cpu, 
  Bot, 
  Terminal, 
  Activity, 
  CheckCircle,
  Send,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';

// Audio Context helper
const playAscendingTone = (step: number, duration: number = 0.3) => {
  const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'sine';
  osc.frequency.setValueAtTime(200 + step * 150, ctx.currentTime);
  gain.gain.setValueAtTime(0.1, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.start();
  osc.stop(ctx.currentTime + duration);
};

const playTypingSound = () => {
  const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'square';
  osc.frequency.setValueAtTime(600 + Math.random() * 200, ctx.currentTime);
  gain.gain.setValueAtTime(0.05, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
  osc.start();
  osc.stop(ctx.currentTime + 0.05);
};

const playErrorSound = () => {
  const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(100, ctx.currentTime);
  gain.gain.setValueAtTime(0.2, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
  osc.start();
  osc.stop(ctx.currentTime + 0.5);
};

const ParticleSystemCanvas = ({ isActive }: { isActive: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isActive) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: {x: number, y: number, vx: number, vy: number, life: number, color: string}[] = [];
    const animate = () => {
      ctx.fillStyle = 'rgba(2, 5, 18, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        p.life -= 0.01;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 2, 2);
        if (p.life <= 0) particles.splice(i, 1);
      });
      requestAnimationFrame(animate);
    };
    animate();

    const handleMouseMove = (e: MouseEvent) => {
       for(let i=0; i<3; i++) {
        particles.push({
          x: e.clientX, y: e.clientY,
          vx: (Math.random() - 0.5) * 5, vy: (Math.random() - 0.5) * 5,
          life: 1,
          color: Math.random() > 0.5 ? '#8b5cf6' : '#22d3ee'
        });
       }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isActive]);

  return <canvas ref={canvasRef} className="absolute inset-0 z-[100] pointer-events-none" width={window.innerWidth} height={window.innerHeight} />;
};

const Window97Box = ({ title, content, x, y }: { title: string, content: string, x: number, y: number }) => (
  <div className="absolute w-40 bg-gray-300 border-2 border-t-white border-l-white border-r-gray-700 border-b-gray-700 p-1 font-mono text-[9px]" style={{ left: x, top: y }}>
    <div className="bg-blue-900 text-white p-1 font-bold flex justify-between">{title}</div>
    <div className="p-2 text-black">{content}</div>
  </div>
);

const GlitchText = ({ text }: { text: string }) => (
  <span>{text}</span>
);

// ... (No MasterMind component)

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hudScale, setHudScale] = useState(1);
  const [showArrows, setShowArrows] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
    }
    setIsTransitioning(true);
    const timer = setTimeout(() => setIsTransitioning(false), 800);
    return () => clearTimeout(timer);
  }, [currentSlide]);

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      playAscendingTone(currentSlide, currentSlide === slides.length - 2 ? 3.0 : 0.3);
      setCurrentSlide((prev) => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      else if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const slide = slides[currentSlide];
  const progress = ((currentSlide + 1) / slides.length) * 100;

  // Mouse tilt movement calculations for 3D depth
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useTransform(mouseY, [0, 1], [4, -4]);
  const rotateY = useTransform(mouseX, [0, 1], [-4, 4]);

  const handlePointerMove = (e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <div 
      className="relative w-full h-screen overflow-hidden bg-[#020512] text-slate-100 font-sans selection:bg-purple-500/30 perspective-1500"
      onPointerEnter={() => setShowArrows(true)}
      onPointerLeave={() => setShowArrows(false)}
    >
      {isTransitioning && <BackgroundDataParticles />}

      {/* Top HUD Progress */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center pointer-events-none">
         <span className="font-mono text-[10px] font-bold text-cyan-400 tracking-widest uppercase mb-2">VYRA OS</span>
         <div className="w-48 h-1.5 bg-slate-900 border border-slate-700/50 rounded-full overflow-hidden">
           <motion.div className="h-full bg-cyan-500 shadow-[0_0_15px_#06b6d4]" animate={{ width: `${progress}%` }} />
         </div>
       </div>

      {/* Dynamic Slide Arrows */}
      {showArrows && (
           <>
            <motion.button 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
              onClick={prevSlide} className={`absolute left-6 top-1/2 z-50 p-4 rounded-full bg-slate-900/50 hover:bg-cyan-900/50 text-white backdrop-blur transition-all ${currentSlide === 0 ? 'opacity-30 cursor-not-allowed pointer-events-none' : ''}`}
              disabled={currentSlide === 0}
            ><ChevronLeft /></motion.button>
            <motion.button 
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
              onClick={nextSlide} className={`absolute right-6 top-1/2 z-50 p-4 rounded-full bg-slate-900/50 hover:bg-cyan-900/50 text-white backdrop-blur transition-all ${currentSlide === slides.length - 1 ? 'opacity-30 cursor-not-allowed pointer-events-none' : ''}`}
              disabled={currentSlide === slides.length - 1}
            ><ChevronRight /></motion.button>
           </>
      )}

      {/* HUD Frame */}
      <div className="absolute inset-0 z-30 pointer-events-none border-[12px] border-[#020512] flex flex-col justify-between">
          <div className="w-full flex justify-between items-center px-6 py-4 bg-gradient-to-b from-[#020512] to-transparent pointer-events-auto">
            <div className="flex items-center space-x-3">
              <span className="w-2.5 h-2.5 bg-purple-500 rounded-sm animate-pulse shadow-[0_0_10px_#a855f7]" />
              <span className="font-mono text-xs font-bold tracking-[0.3em] text-purple-400 select-none">VYRA.CORE_ON</span>
              <div className="h-4 w-px bg-slate-800" />
            </div>
            <div className="font-mono text-xs text-blue-500 font-bold tracking-[0.2em] select-none">
              {String(currentSlide + 1).padStart(2, '0')}/{String(slides.length).padStart(2, '0')}
            </div>
          </div>
      </div>
      <div className="absolute inset-0 z-0 pointer-events-none transform-style-3d overflow-hidden">
        <div className="absolute inset-0 tech-grid opacity-30" />
        
        {/* Dynamic scanning laser line */}
        <motion.div 
          animate={{ y: ['-10%', '110%'] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent shadow-[0_0_15px_rgba(168,85,247,0.5)] z-10"
        />

        <motion.div 
          style={{ rotateX, rotateY }}
          className="absolute inset-0 w-full h-full transform-style-3d flex items-center justify-center"
        >
          {/* Futuristic telemetry background vectors */}
          <motion.div 
            animate={{ rotateZ: [0, 360] }}
            transition={{ duration: 240, repeat: Infinity, ease: "linear" }}
            className="absolute w-[130vw] h-[130vw] rounded-full border border-purple-500/5 shadow-[inset_0_0_150px_rgba(168,85,247,0.03)]" 
            style={{ transform: 'translateZ(-400px)' }}
          />
          <motion.div 
            animate={{ rotateZ: [360, 0] }}
            transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
            className="absolute w-[95vw] h-[95vw] rounded-full border border-dashed border-cyan-500/10" 
            style={{ transform: 'translateZ(-300px)' }}
          />

          {/* Color ambient light sources */}
          <motion.div 
             animate={{ opacity: [0.15, 0.35, 0.15], scale: [1, 1.15, 1], x: ['-10%', '10%', '-10%'] }}
             transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
             className="absolute w-[60vw] h-[60vw] rounded-full bg-violet-900/20 blur-[180px]"
             style={{ transform: 'translateZ(-600px)', left: '10%', top: '10%' }}
          />
          <motion.div 
             animate={{ opacity: [0.12, 0.28, 0.12], scale: [1.1, 0.9, 1.1], y: ['10%', '-10%', '10%'] }}
             transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             className="absolute w-[60vw] h-[60vw] rounded-full bg-cyan-900/15 blur-[160px]"
             style={{ transform: 'translateZ(-500px)', right: '10%', bottom: '10%' }}
          />
        </motion.div>
      </div>

      {/* HUD Frame */}
      <div className="absolute inset-0 z-30 pointer-events-none border-[12px] border-[#020512] flex flex-col justify-between">
        {/* Top HUD bar */}
        <div className="w-full flex justify-between items-center px-6 py-4 bg-gradient-to-b from-[#020512] to-transparent pointer-events-auto">
          <div className="flex items-center space-x-3">
            <span className="w-2.5 h-2.5 bg-purple-500 rounded-sm animate-pulse shadow-[0_0_10px_#a855f7]" />
            <span className="font-mono text-xs font-bold tracking-[0.3em] text-purple-400 select-none">VYRA.CORE_ON</span>
            <div className="h-4 w-px bg-slate-800" />
          </div>
          <div className="font-mono text-xs text-blue-500 font-bold tracking-[0.2em] select-none">
            {String(currentSlide + 1).padStart(2, '0')}/{String(slides.length).padStart(2, '0')}
          </div>
        </div>
      </div>

      {/* Main Slide Presentation Stage */}
      <main className="relative z-10 w-full h-full flex items-center justify-center px-6 sm:px-12 md:px-16 lg:px-24 py-20 overflow-hidden">
      <motion.div 
         style={{ rotateX, rotateY }} 
         className="w-full h-full transform-style-3d flex items-center justify-center"
      >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, rotateY: 30, z: -200, scale: 0.95 }}
              animate={{ opacity: 1, rotateY: 0, z: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: -30, z: -200, scale: 0.95 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-7xl h-full flex items-center justify-center transform-style-3d"
            >
              <div className="relative w-full h-full flex items-center">
                 {/* Visual HUD corner brackets decorator inside the container */}
                 <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-slate-800 pointer-events-none" />
                 <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-slate-800 pointer-events-none" />
                 <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-slate-800 pointer-events-none" />
                 <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-slate-800 pointer-events-none" />

                 <div className="w-full h-full overflow-y-auto sm:overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center px-4 md:px-10 py-6">
                   
                   {/* Left Side: Presentation Copy (Columns 5/12 by default on content pages) */}
                   <div className={`${slide.type === 'cover' || slide.type === 'fechamento' ? 'lg:col-span-12 text-center flex flex-col items-center justify-center' : 'lg:col-span-5'} space-y-6 z-10`}>
                     
                     {/* Category Header */}
                     {slide.type !== 'cover' && slide.type !== 'fechamento' && (
                       <motion.div
                         initial={{ opacity: 0, x: -20 }}
                         animate={{ opacity: 1, x: 0 }}
                         transition={{ delay: 0.1 }}
                         className="flex items-center space-x-2 text-cyan-400 font-mono text-xs tracking-widest uppercase bg-cyan-950/40 border border-cyan-500/30 px-3 py-1 rounded w-fit"
                       >
                         {React.createElement(slide.icon || Cpu, { size: 14, className: "animate-pulse" })}
                         <span>MODULE_0{slide.id} // {slide.type}</span>
                       </motion.div>
                     )}

                     {/* Headline */}
                     <motion.h1
                       initial={{ opacity: 0, y: 15 }}
                       animate={{ opacity: 1, y: 0 }}
                       transition={{ delay: 0.2 }}
                       className={`font-display font-bold leading-tight text-white tracking-tight ${
                         slide.type === 'cover' ? 'text-4xl sm:text-6xl lg:text-7xl font-black max-w-5xl' : 
                         slide.type === 'fechamento' ? 'text-4xl sm:text-6xl lg:text-7xl font-black max-w-4xl' :
                         'text-3xl sm:text-4xl lg:text-5xl text-left'
                       }`}
                     >
                       {slide.title.includes("Vyra") ? <GlitchText text={slide.title} /> : slide.title}
                     </motion.h1>

                     {/* Horizontal line marker */}
                     {slide.type !== 'cover' && slide.type !== 'fechamento' && (
                       <motion.div 
                         initial={{ width: 0 }}
                         animate={{ width: '80px' }}
                         transition={{ delay: 0.3 }}
                         className="h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full"
                       />
                     )}

                     {/* Subheadline */}
                     <motion.p
                       initial={{ opacity: 0, y: 15 }}
                       animate={{ opacity: 1, y: 0 }}
                       transition={{ delay: 0.35 }}
                       className={`text-slate-300 font-tech font-light leading-relaxed tracking-wide ${
                         slide.type === 'cover' ? 'text-lg sm:text-xl md:text-xl max-w-2xl px-0' : 
                         slide.type === 'fechamento' ? 'text-lg sm:text-lg max-w-2xl px-0' :
                         'text-sm sm:text-base lg:text-lg text-slate-400'
                       }`}
                     >
                       {slide.subtitle}
                     </motion.p>

                     {/* Key Bullet List Details for Content Slides */}
                     {slide.details?.items && (
                       <ul className="space-y-3 text-left">
                         {slide.details.items.map((bullet, index) => (
                           <motion.li
                             key={index}
                             initial={{ opacity: 0, x: -30 }}
                             animate={{ opacity: 1, x: 0 }}
                             transition={{ delay: 0.45 + index * 0.1 }}
                             className="flex items-start space-x-3 text-sm text-slate-300 font-tech"
                           >
                             <span className="mt-1 flex items-center justify-center w-4 h-4 rounded bg-purple-500/10 border border-purple-500/30 text-purple-400 font-bold font-mono text-[9px]">
                               {index + 1}
                             </span>
                             <span>{bullet}</span>
                           </motion.li>
                         ))}
                       </ul>
                     )}

                     {/* Visual Scene Helper Text (Always helpful in pitch decks to contextualize the concept) */}
                     {slide.type !== 'cover' && slide.type !== 'fechamento' && (
                       <motion.div
                         initial={{ opacity: 0 }}
                         animate={{ opacity: 0.4 }}
                         className="flex items-center space-x-2 text-[10px] font-mono text-slate-500"
                       >
                         <Terminal size={11} />
                         <span>SCENE: {slide.sceneDescription}</span>
                       </motion.div>
                     )}

                     {/* Interactive Action Button (CTA) */}
                     {slide.cta && (
                       <motion.div
                         initial={{ opacity: 0, y: 15 }}
                         animate={{ opacity: 1, y: 0 }}
                         transition={{ delay: 0.5 }}
                         className="pt-4"
                       >
                         <button 
                           onClick={nextSlide}
                           className="relative px-8 py-4 overflow-hidden border border-purple-400 rounded-sm font-mono text-sm font-bold tracking-widest text-[#020512] bg-purple-400 hover:text-white hover:bg-transparent transition-all shadow-[0_0_30px_rgba(168,85,247,0.4)] group active:scale-95"
                         >
                           <span className="relative z-10 flex items-center justify-center">
                             {slide.cta.toUpperCase()}
                           </span>
                         </button>
                       </motion.div>
                     )}
                   </div>

                   {/* Right Side: Visual Scene Simulacra (Adaptive to cover vs content) */}
                   {slide.type !== 'cover' && slide.type !== 'fechamento' && (
                     <div className="lg:col-span-7 w-full h-[400px] lg:h-[500px] flex items-center justify-center relative">
                       {/* Absolute border box mockup containing the visual simulation */}
                       <div className="relative w-full h-[360px] sm:h-full max-w-2xl bg-gradient-to-br from-[#060e22] to-[#040916] border border-slate-800 rounded-xl p-4 sm:p-6 overflow-hidden shadow-2xl flex flex-col justify-between transform-style-3d">
                         
                         {/* Internal Window controls headers mimicking tech modules */}
                         <div className="w-full flex justify-between items-center pb-3 border-b border-slate-900/60 font-mono text-[9px] text-slate-500">
                           <div className="flex items-center space-x-2">
                             <div className="w-2 h-2 rounded-full bg-red-500/40" />
                             <div className="w-2 h-2 rounded-full bg-yellow-500/40" />
                             <div className="w-2 h-2 rounded-full bg-green-500/40" />
                             <span className="pl-2">SYS_MOCK_SIMULATOR://{slide.type.toUpperCase()}_STAGE</span>
                           </div>
                           <span className="text-cyan-500/60 uppercase">ACTIVE_ENGINE_V4.0</span>
                         </div>

                         {/* Dedicated visual scene controllers */}
                         <div className="flex-1 w-full flex items-center justify-center relative py-4">
                           {slide.type === 'mente' && <ReasoningModule />}
                           {slide.type === 'operacao' && <VirtualOffice />}
                           {slide.type === 'mentor' && <MentorBot />}
                           {slide.type === 'unificado' && <UnifiedModules />}
                           {slide.type === 'experiencia' && <BigTechTracking />}
                           {slide.type === 'dashboard' && <NasaDashboard />}
                           {slide.type === 'oferta' && <RoiCalculator />}
                         </div>

                         {/* Mockup footer bar */}
                         <div className="w-full flex justify-between items-center pt-2 border-t border-slate-900/60 font-mono text-[8px] text-slate-600">
                           <span>LOGS: COMPILING SUCCESFULLY</span>
                           <span className="text-slate-400">FPS: 60.0 // GPU RENDERER</span>
                         </div>
                       </div>
                     </div>
                   )}

                   {/* Background Visual Ornament for Cover/Fechamento Slides */}
                   {(slide.type === 'cover' || slide.type === 'fechamento') && (
                     <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none transform-style-3d overflow-hidden">
                       <motion.div 
                         initial={{ scale: 0.8, opacity: 0 }}
                         animate={{ scale: 1, opacity: 0.15 }}
                         className="w-[600px] h-[600px] md:w-[900px] md:h-[900px] rounded-full border border-purple-500/30 flex items-center justify-center"
                       >
                         <motion.div 
                           animate={{ rotateZ: 360 }}
                           transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                           className="w-[450px] h-[450px] md:w-[700px] md:h-[700px] rounded-full border-2 border-dashed border-cyan-500/40 flex items-center justify-center"
                         >
                           <div className="w-16 h-16 rounded-full bg-purple-500/20 blur-md" />
                         </motion.div>
                       </motion.div>
                     </div>
                   )}

                 </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </main>

      {/* Slide Navigation Dots (Always glowing and fully interactive) */}
      {/* (Bottom Nav dots removed as requested) */}
    </div>
  );
}

// ==========================================
//   Helper Components
// ==========================================
const BackgroundDataParticles = () => (
  <div className="absolute inset-0 z-[60] pointer-events-none">
      {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
              key={i}
              initial={{
                  opacity: 0,
                  x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                  y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000)
              }}
              animate={{
                  opacity: [0, 0.8, 0],
                  y: [Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000), Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000) * 0.5],
                  x: [Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000)]
              }}
              transition={{ duration: 1.5 + Math.random(), repeat: Infinity, ease: 'linear' }}
              className={`absolute w-1 h-1 rounded-full ${Math.random() > 0.5 ? 'bg-cyan-500' : 'bg-purple-500'}`}
          />
      ))}
  </div>
);

// ==========================================
//   SCENE 2: Reasoning Module (Neural Logic Flow)
// ==========================================
import { Bot, Database, Search, FileText } from 'lucide-react';
// ... (rest of imports)

function ReasoningModule() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStage(s => (s + 1) % 3);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const nodes = [
    { icon: Search, label: "QUERY" },
    { icon: Database, label: "RETRIEVE" },
    { icon: FileText, label: "CONTEXT" }
  ];

  return (
    <div className="relative w-80 h-80 flex items-center justify-center">
      {/* Central Processor */}
      <motion.div 
        className="w-24 h-24 bg-slate-900 border border-purple-500/50 rounded-2xl flex flex-col items-center justify-center z-30 shadow-[0_0_30px_rgba(168,85,247,0.2)]"
        animate={{ scale: [1, 1.02, 1], boxShadow: ["0 0 20px rgba(168,85,247,0.2)", "0 0 40px rgba(168,85,247,0.4)", "0 0 20px rgba(168,85,247,0.2)"] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Bot size={40} className="text-purple-400 mb-1" />
        <div className="text-[10px] text-purple-200 font-mono">GENERATE</div>
      </motion.div>

      {/* Nodes */}
      {nodes.map((node, i) => (
        <motion.div
          key={i}
          className="absolute w-16 h-16 bg-slate-950 border border-blue-500/30 rounded-xl flex flex-col items-center justify-center z-10"
          initial={{ x: 0, y: 0 }}
          animate={{ x: Math.cos((i / 3) * Math.PI * 2) * 110, y: Math.sin((i / 3) * Math.PI * 2) * 110 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        >
          <node.icon size={20} className="text-blue-400 mb-1" />
          <div className="text-[9px] text-blue-200 font-mono tracking-widest">{node.label}</div>
        </motion.div>
      ))}

      {/* Particle Flow */}
      {[...Array(9)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1.5 h-1.5 bg-blue-400 rounded-full z-15"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 1, 0],
            x: [0, Math.cos(((i % 3) / 3) * Math.PI * 2) * 110], 
            y: [0, Math.sin(((i % 3) / 3) * Math.PI * 2) * 110] 
          }}
          transition={{ 
            duration: 2.5, 
            delay: i * 0.2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Stage Tracker */}
      <div className="absolute -bottom-8 w-full text-center font-mono text-[10px] uppercase tracking-widest px-4 py-2 bg-slate-950/80 border border-slate-800 rounded-full">
        <span className="text-purple-400 font-bold">{nodes[stage].label}</span>
      </div>
    </div>
  );
}


// ==========================================
//   SCENE 3: Virtual Office Game/Isometric Grid
// ==========================================
function VirtualOffice() {
  const [activeAgent, setActiveAgent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveAgent(prev => (prev + 1) % 4);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const agents = [
    { title: "SDR AI Agent", task: "Qualificando Lead #0392", color: "text-purple-400", bg: "bg-purple-950/30" },
    { title: "Vendedor AI Agent", task: "Gerando contrato de vendas", color: "text-blue-400", bg: "bg-blue-950/30" },
    { title: "Suporte AI Agent", task: "Respondendo ticket de API", color: "text-cyan-400", bg: "bg-cyan-950/30" },
    { title: "Operações AI Agent", task: "Conciliando faturas financeiras", color: "text-emerald-400", bg: "bg-emerald-950/30" }
  ];

  return (
    <div className="w-full h-full flex flex-col justify-center relative p-2 select-none">
      <div className="text-center font-mono text-[9px] text-slate-500 mb-4 uppercase tracking-widest flex items-center justify-center space-x-2">
        <Activity size={10} className="text-purple-400 animate-pulse" />
        <span>Sincronização Ativa de Agentes Digitais</span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {agents.map((agent, i) => (
          <div 
            key={i}
            className={`border rounded-lg p-4 transition-all duration-500 flex flex-col justify-between h-[110px] relative overflow-hidden bg-slate-950/40 ${
              i === activeAgent 
                ? 'border-purple-500 bg-[#120e24] shadow-[0_0_20px_rgba(168,85,247,0.15)] scale-[1.03]' 
                : 'border-slate-900/60 opacity-65'
            }`}
          >
            {/* Top-right blinking light overlay */}
            <div className={`absolute top-3 right-3 w-1.5 h-1.5 rounded-full ${i === activeAgent ? 'bg-purple-400 animate-ping' : 'bg-slate-700'}`} />
            
            <div>
              <h5 className={`font-mono text-xs font-bold ${agent.color}`}>{agent.title}</h5>
              <p className="font-tech text-[10px] text-slate-400 mt-1">{agent.task}</p>
            </div>

            <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 border-t border-slate-900/40 pt-2">
              <span>STATUS: ONLINE</span>
              {i === activeAgent && <span className="text-purple-400">EXECUTANDO...</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
//   SCENE 4: Mentor Bot
// ==========================================
function MentorBot() {
  const [messages, setMessages] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const predefinedActions = [
    "Qual é o faturamento consolidado deste mês?",
    "Quantos contratos foram assinados hoje?",
    "Quais são os principais alertas de hoje?"
  ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;
    
    // Add user message
    const userMsg = { sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");

    // Simulate AI computing response
    setTimeout(() => {
      let aiResponseText = "";
      if (text.includes("faturamento")) {
        aiResponseText = "Analisando Q2... Faturamento consolidado atual é de R$ 142.920,00 (+12% em comparação ao mês transacto).";
      } else if (text.includes("contratos")) {
        aiResponseText = "Acessando Vyra OS Contracts... 11 contratos foram gerados hoje, dos quais 8 já constam assinados eletronicamente.";
      } else {
        aiResponseText = "Análise concluída. Todas as operações estão rodando dentro das conformidades críticas. Nenhum desvio foi sinalizado.";
      }

      setMessages(prev => [...prev, { sender: 'ai', text: aiResponseText }]);
    }, 1000);
  };

  useEffect(() => {
    // Initial message
    setMessages([
      { sender: 'ai', text: "Olá! Sou seu Mentor Estratégico Vyra OS. Pergunte-me qualquer informação ou indicadores da sua empresa." }
    ]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="w-full h-full flex flex-col justify-between p-2 select-none">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[190px] mb-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`p-3 rounded-lg text-xs leading-relaxed max-w-[85%] font-tech ${
              m.sender === 'user' 
                ? 'bg-purple-900/30 border border-purple-500/40 text-purple-200' 
                : 'bg-slate-900 border border-slate-800 text-slate-300'
            }`}>
              <span className="font-mono text-[9px] block text-cyan-400 mb-1">
                {m.sender === 'user' ? '// CEO/LIDER' : '// MENTOR_BOT'}
              </span>
              {m.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested queries */}
      <div className="space-y-1.5 mb-3">
        <span className="font-mono text-[8px] text-slate-500 uppercase tracking-widest block">Perguntas Rápidas:</span>
        <div className="flex flex-wrap gap-1.5">
          {predefinedActions.map((act, i) => (
            <button 
              key={i} 
              onClick={() => handleSendMessage(act)}
              className="text-[9px] font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-500/20 px-2 py-1 rounded hover:bg-cyan-500 hover:text-[#020512] transition-colors cursor-pointer"
            >
              {act}
            </button>
          ))}
        </div>
      </div>

      {/* Input area */}
      <div className="flex space-x-2 border-t border-slate-900 pt-3">
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
          placeholder="Fazer pergunta executiva..." 
          className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs font-tech text-slate-300 focus:outline-none focus:border-cyan-500 transition-colors"
        />
        <button 
          onClick={() => handleSendMessage(inputValue)}
          className="p-2 border border-cyan-500 bg-cyan-950/60 hover:bg-cyan-500 hover:text-[#020512] rounded text-cyan-400 transition-colors cursor-pointer"
        >
          <Send size={14} />
        </button>
      </div>
    </div>
  );
}

// ==========================================
//   SCENE 5: Unified Modules
// ==========================================
function UnifiedModules() {
  const modules = [
    { name: "CLIENTES", color: "border-blue-500 text-blue-400 shadow-blue-500/10", tag: "CRM DATA" },
    { name: "CONTRATOS", color: "border-purple-500 text-purple-400 shadow-purple-500/10", tag: "FINTECH OS" },
    { name: "FINANÇAS", color: "border-cyan-500 text-cyan-400 shadow-cyan-500/10", tag: "CASHFLOW" },
    { name: "PRODUTOS", color: "border-emerald-500 text-emerald-400 shadow-emerald-500/10", tag: "AI CATALOG" }
  ];

  return (
    <div className="w-full h-full flex items-center justify-center relative select-none">
      {/* Central Connector Circle */}
      <div className="absolute w-24 h-24 rounded-full border border-slate-800 bg-[#020512] flex items-center justify-center z-10 shadow-[0_0_40px_rgba(168,85,247,0.1)]">
        <div className="text-center font-display text-xs font-bold text-white tracking-widest animate-pulse">
          VYRA<br/><span className="text-[9px] text-purple-400 font-mono">OS CORE</span>
        </div>
      </div>

      {/* Connected Laser Lines (Simulated with rotating rings) */}
      <motion.div 
        animate={{ rotateZ: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute w-64 h-64 border border-dashed border-slate-800 rounded-full pointer-events-none"
      />

      <div className="absolute grid grid-cols-2 gap-x-32 gap-y-24">
        {modules.map((mod, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, delay: i * 0.8, repeat: Infinity, ease: 'easeInOut' }}
            className={`w-32 border bg-[#040816]/90 backdrop-blur-md p-3.5 rounded-lg flex flex-col items-center justify-center shadow-lg transition-transform hover:scale-105 ${mod.color}`}
          >
            <span className="font-display text-xs font-bold tracking-widest">{mod.name}</span>
            <span className="font-mono text-[8px] text-slate-500 mt-1 uppercase tracking-wider bg-slate-950 px-1.5 py-0.5 rounded border border-slate-900">{mod.tag}</span>
            
            {/* Sync status green light */}
            <div className="flex items-center space-x-1.5 mt-2">
              <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
              <span className="font-mono text-[8px] text-green-400">SYNC_ACTIVE</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
//   SCENE 6: Smartphone Journey / Client Experience
// ==========================================
function BigTechTracking() {
  const steps = [
    { title: "Contrato Gerado", desc: "Assinado com validade jurídica", state: "complete" },
    { title: "Configurando Setup", desc: "Importação de base de dados", state: "active" },
    { title: "Carol AI Online", desc: "Modo chatbot operacional", state: "pending" },
    { title: "Implantação Concluída", desc: "CEO pronto para comandar", state: "pending" }
  ];

  return (
    <div className="w-full h-full flex items-center justify-center select-none">
      {/* Smartphone Device container Mock */}
      <div className="w-[200px] h-[280px] bg-slate-950 border-[6px] border-slate-800 rounded-[28px] p-4 relative shadow-2xl flex flex-col justify-between">
        
        {/* Notch item */}
        <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-16 h-3 bg-slate-800 rounded-full" />

        <div className="h-full flex flex-col justify-between mt-2 pt-2">
          {/* Mock App Header */}
          <div className="flex justify-between items-center border-b border-slate-900 pb-2">
            <h6 className="font-mono text-[9px] font-bold text-slate-300">ACOMPANHAMENTO</h6>
            <span className="font-mono text-[7px] text-green-400 bg-green-950 border border-green-500/20 px-1.5 py-0.5 rounded">ONLINE</span>
          </div>

          {/* Interactive Steps Timelines */}
          <div className="flex-1 py-3 flex flex-col justify-between">
            {steps.map((st, i) => (
              <div key={i} className="flex items-start space-x-2">
                <div className="mt-0.5">
                  {st.state === 'complete' ? (
                    <CheckCircle size={11} className="text-purple-400" />
                  ) : st.state === 'active' ? (
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-2.5 h-2.5 rounded-full bg-cyan-400 ring-2 ring-cyan-950" 
                    />
                  ) : (
                    <div className="w-2.5 h-2.5 rounded-full border border-slate-800 bg-slate-950" />
                  )}
                </div>
                <div>
                  <p className="font-mono text-[9px] font-bold text-slate-200">{st.title}</p>
                  <p className="text-[7px] text-slate-500 font-tech">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Mock CTA Footer */}
          <div className="border-t border-slate-900 pt-2 text-center">
            <span className="font-mono text-[8px] text-purple-400 font-semibold cursor-pointer select-none">FALAR COM SUPORTE AI</span>
          </div>
        </div>

      </div>
    </div>
  );
}

// ==========================================
//   SCENE 7: NASA Executive Dashboard
// ==========================================
function NasaDashboard() {
  const [revenue, setRevenue] = useState(24060);

  useEffect(() => {
    const timer = setInterval(() => {
      setRevenue(prev => prev + Math.floor(Math.random() * 85) + 10);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-full flex flex-col justify-between p-2 select-none">
      {/* CEO KPIs Top metrics indicators */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-slate-950/60 border border-slate-900 rounded p-2.5">
          <span className="font-mono text-[8px] text-slate-500 block">MRR_SISTEMA</span>
          <span className="font-mono text-sm font-bold text-emerald-400">R$ {revenue.toLocaleString('pt-BR')},00</span>
        </div>
        <div className="bg-slate-950/60 border border-slate-900 rounded p-2.5">
          <span className="font-mono text-[8px] text-slate-500 block">CONVERSÕES</span>
          <span className="font-mono text-sm font-bold text-purple-400">84.2%</span>
        </div>
        <div className="bg-slate-950/60 border border-slate-900 rounded p-2.5">
          <span className="font-mono text-[8px] text-slate-500 block">RODANDO_AJS</span>
          <span className="font-mono text-sm font-bold text-cyan-400">22 ATIVOS</span>
        </div>
      </div>

      {/* SVG Custom High-density grid lines graph representing CEO dashboard */}
      <div className="flex-1 bg-[#020512] border border-slate-900 rounded my-3 p-3 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-2 right-2 text-[8px] font-mono text-cyan-500/60 flex items-center space-x-1">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span>LIVE METRIC FLOW</span>
        </div>

        <svg viewBox="0 0 400 120" className="w-full h-24 stroke-purple-500 fill-none mt-2">
          {/* Graph Grid guidelines */}
          <line x1="0" y1="20" x2="400" y2="20" stroke="#0e172e" strokeDasharray="3 3" />
          <line x1="0" y1="60" x2="400" y2="60" stroke="#0e172e" strokeDasharray="3 3" />
          <line x1="0" y1="100" x2="400" y2="100" stroke="#0e172e" strokeDasharray="3 3" />
          
          {/* Animated line chart path */}
          <path 
            d="M 10 90 L 80 60 L 140 85 L 210 30 L 290 55 L 340 15 L 400 5" 
            stroke="url(#purpleGlow)" 
            strokeWidth="3.5" 
            strokeLinecap="round"
          />

          <defs>
            <linearGradient id="purpleGlow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
        </svg>

        <div className="flex justify-between font-mono text-[7px] text-slate-600">
          <span>09h00m</span>
          <span>12h00m</span>
          <span>15h00m</span>
          <span>18h00m</span>
          <span>21h00m</span>
        </div>
      </div>

      <div className="text-center">
        <span className="font-mono text-[8px] text-slate-500 tracking-wider">VYRA ANALYTICS ENGINE // CEO METRICS OK</span>
      </div>
    </div>
  );
}

// ==========================================
//   SCENE 8: ROI Calculator Panel
// ==========================================
function RoiCalculator() {
  const [referrals, setReferrals] = useState(4);

  const admission = 1000;
  const operation = 1000;
  const totalInvestment = admission + operation;

  // 4 referrals = Monthly cost R$ 0
  // More than 5 referrals = profit of R$ 500 per added referral (5 referrals = R$ 500, 6 referrals = R$ 1000, etc.)
  const monthlyFee = referrals < 4 ? Math.max(0, 800 - referrals * 200) : 0;
  const passiveIncomeResult = referrals >= 5 ? (referrals - 4) * 500 : 0;

  return (
    <div className="w-full h-full flex flex-col justify-between p-2 select-none">
      <div className="text-center border-b border-slate-900 pb-2 mb-2">
        <p className="font-display text-xs font-bold text-slate-200">Simulador de ROI - Early Adopter</p>
      </div>

      {/* Calculations parameters show */}
      <div className="grid grid-cols-2 gap-3 mb-2 font-tech">
        <div className="bg-slate-950 p-2.5 rounded border border-slate-900/60 text-center">
          <span className="font-mono text-[8px] text-slate-500 block">ADESÃO</span>
          <span className="font-mono text-sm font-bold text-white">R$ 1.000</span>
        </div>
        <div className="bg-slate-950 p-2.5 rounded border border-slate-900/60 text-center">
          <span className="font-mono text-[8px] text-slate-500 block">OPERAÇÃO ADICIONAL</span>
          <span className="font-mono text-sm font-bold text-white">R$ 1.000</span>
        </div>
      </div>

      {/* Referrals increment controller widget */}
      <div className="bg-slate-950/80 p-3 rounded border border-purple-500/30 flex items-center justify-between mb-2">
        <div>
          <span className="font-mono text-[9px] text-cyan-400 block tracking-wider uppercase font-bold">Indicações Ativas</span>
          <span className="text-[10px] text-slate-400">Zere a mensalidade no programa</span>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setReferrals(prev => Math.max(0, prev - 1))}
            className="w-7 h-7 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-bold text-sm cursor-pointer flex items-center justify-center transition-all"
          >
            -
          </button>
          <span className="font-mono text-lg font-bold text-white w-4 text-center">{referrals}</span>
          <button 
            onClick={() => setReferrals(prev => Math.min(20, prev + 1))}
            className="w-7 h-7 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-bold text-sm cursor-pointer flex items-center justify-center transition-all"
          >
            +
          </button>
        </div>
      </div>

      {/* Dynamic Results math block output */}
      <div className="bg-[#0b1429] p-3 rounded border border-slate-800 flex items-center justify-between">
        <div>
          <span className="font-mono text-[8px] text-slate-500 block">MENSALIDADE VYRA OS</span>
          <span className={`font-mono text-sm font-bold ${monthlyFee === 0 ? 'text-green-400' : 'text-slate-300'}`}>
            {monthlyFee === 0 ? "R$ 0,00" : `R$ ${monthlyFee.toLocaleString('pt-BR')},00`}
          </span>
        </div>
        <div className="h-8 w-px bg-slate-800" />
        <div>
          <span className="font-mono text-[8px] text-slate-500 block">RENDA PASSIVA MENSAL</span>
          <span className={`font-mono text-sm font-bold ${passiveIncomeResult > 0 ? 'text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]' : 'text-slate-500'}`}>
            R$ {passiveIncomeResult.toLocaleString('pt-BR')},00
          </span>
        </div>
      </div>

      <div className="text-center font-mono text-[8px] text-slate-600 mt-2 uppercase tracking-tight">
        ROI Matemática: 4 Indicações = Grátis. 5 indicações = Lucro mensal garantido.
      </div>
    </div>
  );
}
