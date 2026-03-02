import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Heart, Stars, Calendar, Sparkles, ChevronDown, Music2, Volume2, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BIRTHDAY_QUOTES, PHOTO_URLS } from './constants';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import heroBg from "./assets/img23.jpeg";
import img1 from "./assets/img1.jpeg";
import finalBg from "./assets/img10.jpeg"; 
import birthdayVideo from "./assets/birth.mp4";


function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [isMuted, setIsMuted] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.1], [1, 0.8]);
const [showVideo, setShowVideo] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#fb7185', '#f43f5e', '#e11d48', '#be123c']
      });
      setShowCelebration(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#fb7185', '#f43f5e', '#e11d48', '#be123c']
    });
  };

  return (
    <div ref={containerRef} className="relative min-h-screen font-serif overflow-x-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-rose-100/30 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -15, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-amber-50/40 rounded-full blur-[120px]" 
        />
        
        {/* Floating Particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: Math.random() * 0.5
            }}
            animate={{ 
              y: [null, "-20%"],
              opacity: [null, 0]
            }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 10
            }}
            className="absolute w-1 h-1 bg-rose-200 rounded-full"
          />
        ))}
      </div>

      {/* Hero Section */}
   <section
  className="relative h-screen flex flex-col items-center justify-center text-center px-6 bg-cover bg-center"
  style={{ backgroundImage: `url(${heroBg})` }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-rose-900/40 to-black/70"></div>

  <motion.div
    className="relative z-10 max-w-4xl text-white"
    style={{ opacity, scale }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.2, ease: "easeOut" }}
  >
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, duration: 1 }}
      className="mb-8 inline-block"
    >
      <span className="px-4 py-1.5 rounded-full border border-rose-200 text-rose-100 font-sans text-xs uppercase tracking-[0.2em] bg-white/10 backdrop-blur-md">
        Celebrating 21 Years of Magic
      </span>
    </motion.div>

    <h1 className="font-display text-7xl md:text-9xl mb-6 tracking-tight">
      Aishu
    </h1>

    <p className="font-serif italic text-xl md:text-2xl text-rose-100 mb-12 max-w-2xl mx-auto leading-relaxed">
      "A sister is a gift to the heart, a friend to the spirit, a golden thread to the meaning of life."
    </p>

    <div className="flex items-center justify-center gap-8 text-rose-200 font-sans text-sm tracking-widest uppercase">
      <div className="flex items-center gap-2">
        <Calendar size={16} className="text-rose-300" />
        <span>March 2, 2004</span>
      </div>

      <div className="w-px h-4 bg-rose-300/40" />

      <div className="flex items-center gap-2">
        <Heart size={16} className="text-rose-300" />
        <span>Forever Loved</span>
      </div>
    </div>
  </motion.div>

  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 2, duration: 1 }}
    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-rose-200 z-10"
  >
    <span className="text-[10px] uppercase tracking-[0.3em] font-sans">
      Scroll to explore
    </span>
    <ChevronDown size={20} className="animate-bounce" />
  </motion.div>
</section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 pb-32">
        {/* Quote Break */}
        <section className="py-32 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <Sparkles className="mx-auto mb-8 text-rose-300" size={32} />
            <h2 className="text-4xl md:text-5xl font-display leading-tight italic text-stone-800">
              To the girl who makes every moment brighter...
            </h2>
          </motion.div>
        </section>

        {/* Letter Section */}
        <section className="py-40">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card max-w-4xl mx-auto p-12 md:p-20 rounded-[40px] shadow-2xl relative overflow-hidden"
          >
     <div className="absolute top-0 right-0 w-[120px] h-[120px]">
  {/* Heart SVG */}
  {/* <Heart
    size={120}
    className="text-rose-500 fill-rose-500 relative z-10"
  /> */}

  {/* Image inside heart */}
  <img
    src={img1} // your imported image
    alt="Birthday memory"
    className="absolute top-12 right-12 w-full h-full object-cover z-0 rounded-full"
    style={{ clipPath: "url(#heart-clip)" }}
  />

  {/* Optional: define a heart clip-path in SVG */}
  <svg width="0" height="0">
    <clipPath id="heart-clip" clipPathUnits="objectBoundingBox">
      <path d="M0.5,0 C0.7,0,1,0.3,1,0.5 C1,0.8,0.5,1,0.5,1 C0.5,1,0,0.8,0,0.5 C0,0.3,0.3,0,0.5,0 Z" />
    </clipPath>
  </svg>
</div>
            <h2 className="font-display text-4xl mb-8 text-stone-800 italic">A Letter to My Dearest Sister...</h2>
            <div className="space-y-6 text-xl text-stone-600 leading-relaxed font-serif">
              <p>Dear Aishu,</p>
              <p>
                Watching you grow into the incredible person you are today has been the greatest privilege of my life. 
                From our childhood squabbles to our late-night talks, every moment with you is a treasure I hold close to my heart.
              </p>
              <p>
                You have this unique magic—a way of making everyone around you feel seen, heard, and loved. 
                Your strength inspires me, your kindness humbles me, and your laughter is my favorite sound in the world.
              </p>
              <p>
                As you step into your 21st year, I want you to know that the world is yours for the taking. 
                Never stop dreaming big, never stop being your authentic self, and always remember that I am your biggest fan.
              </p>
              <p className="pt-8 font-display text-2xl text-stone-900">With all my love, <br />Your Brother</p>
            </div>
          </motion.div>
        </section>

        {/* Photo Grid - Enhanced Bento Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PHOTO_URLS.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: (index % 3) * 0.1 }}
              whileHover={{ y: -10 }}
              className={cn(
                "group relative overflow-hidden rounded-[32px] bg-stone-100 shadow-xl transition-all duration-500",
                index % 7 === 0 ? "md:col-span-2 md:row-span-2" : "aspect-[4/5]"
              )}
            >
              <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/20 via-transparent to-black/80 opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              
              <img
                src={photo.url}
                alt={photo.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              {/* Category Tag */}
              <div className="absolute top-6 left-6 z-20">
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-[10px] uppercase tracking-widest font-sans">
                  {photo.category}
                </span>
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="space-y-3">
                  <motion.div className="w-8 h-px bg-rose-400 group-hover:w-16 transition-all duration-500" />
                  <h3 className="text-white text-3xl font-display italic leading-tight">
                    {photo.caption}
                  </h3>
                  <p className="text-white/70 font-serif text-sm italic opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    "{photo.note}"
                  </p>
                </div>
              </div>

              {/* Interactive Sparkle on Hover */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                <Sparkles className="text-white/40 animate-pulse" size={120} />
              </div>
            </motion.div>
          ))}
        </div>


      <section className="mt-40 space-y-32">
  {BIRTHDAY_QUOTES.map((item, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className={cn(
        "flex flex-col md:flex-row items-center gap-12",
        index % 2 !== 0 && "md:flex-row-reverse"
      )}
    >
      <div className="flex-1 text-center md:text-left">
        <blockquote className="text-3xl md:text-4xl font-display italic text-stone-700 leading-snug">
          "{item.quote}"
        </blockquote>
      </div>

      {/* IMAGE SECTION */}
<div className="flex-1 flex justify-center">
  <div className="max-h-[400px] w-full flex justify-center">
    <img
      src={item.image}
      alt="Birthday memory"
      className="max-h-[400px] w-auto object-contain rounded-3xl border border-rose-100 shadow-lg"
    />
  </div>
</div>
    </motion.div>
  ))}
</section>
        {/* Final Message */}
   {/* Background Wrapper */}
<div
  className="relative bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: `url(${finalBg})` }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/60"></div>

  {/* Content Wrapper */}
  <div className="relative z-10">

    {/* Final Message */}
<section className="mt-60 text-center py-40 border-t border-white/20 relative overflow-hidden">
  <AnimatePresence mode="wait">

    {!showVideo ? (

      <motion.div
        key="content"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{
          opacity: 0,
          y: -120,
          filter: "blur(20px)",
          transition: { duration: 0.6, ease: "easeIn" }
        }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-12 text-white"
      >
        {/* Letters animate in one by one */}
        <h2 className="text-6xl md:text-8xl font-display">
          {"Happy Birthday,".split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: i * 0.03, duration: 0.5, ease: "backOut" }}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
          <br />
          <motion.span
            className="text-rose-400 italic block"
            initial={{ opacity: 0, scale: 0, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.7, duration: 0.8, type: "spring", bounce: 0.5 }}
          >
            Aishu 🌸
          </motion.span>
        </h2>

        <motion.p
          className="text-xl text-rose-100 max-w-xl mx-auto font-serif italic"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
        >
          May your 21st year be filled with laughter, love, and all the dreams your heart can hold.
        </motion.p>

        <motion.button
          onClick={() => {
            triggerConfetti();
            setShowVideo(true);
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, type: "spring", bounce: 0.6 }}
          whileHover={{ scale: 1.08, boxShadow: "0 0 40px rgba(251,113,133,0.6)" }}
          whileTap={{ scale: 0.95 }}
          className="group relative px-12 py-5 bg-white text-black rounded-full font-sans text-sm uppercase tracking-[0.2em] overflow-hidden"
        >
          <span className="relative z-10">Celebrate More</span>
          <motion.span
            className="absolute inset-0 bg-rose-400"
            initial={{ x: "-100%" }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
          <span className="relative z-10 ml-2 opacity-0 group-hover:opacity-100 transition-opacity">✨</span>
        </motion.button>
      </motion.div>

    ) : (

      <motion.div
        key="video"
        initial={{ opacity: 0, scale: 1.4, filter: "blur(30px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        exit={{
          opacity: 0,
          scale: 0.8,
          filter: "blur(20px)",
          transition: { duration: 0.5 }
        }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-6"
      >
        <video
          src={birthdayVideo}
          controls
          autoPlay
          onEnded={() => setShowVideo(false)}   // ← auto-return after video ends
          className="rounded-3xl shadow-2xl max-w-4xl w-full"
        />
        <motion.button
          onClick={() => setShowVideo(false)}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 border border-white/40 text-white rounded-full text-sm tracking-widest uppercase hover:bg-white/10 transition-colors"
        >
          ← Back to Celebration
        </motion.button>
      </motion.div>

    )}

  </AnimatePresence>
</section>

    {/* Footer */}
    <footer className="py-12 text-center border-t border-white/20">
      <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-rose-200">
        Made with love for Aishu • 2025
      </p>
    </footer>

  </div>
</div>
      </main>

      Floating Controls
      {/* <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-50">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsMuted(!isMuted)}
          className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-stone-600 shadow-xl"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </motion.button>
      </div> */}

      {/* Footer */}
      {/* <footer className="py-12 text-center border-t border-stone-100 bg-white/50">
        <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-stone-400">
          Made with love for Aishu &bull; 2025
        </p>
      </footer> */}
    </div>
  );
}
