import { motion, useMotionValue, useTransform } from "framer-motion";
import { Heart, Sparkles, Star } from "lucide-react";
import { useLocation } from "wouter";
import { useState, useEffect, useCallback, memo } from "react";
import { useAudio } from "@/hooks/use-audio";
import { MusicPlayer } from "@/components/MusicPlayer";

const FloatingPetal = memo(
  ({ delay, index }: { delay: number; index: number }) => (
    <motion.div
      className="absolute will-change-transform pointer-events-none"
      initial={{
        x:
          typeof window !== "undefined"
            ? Math.random() * window.innerWidth
            : index * 120,
        y: typeof window !== "undefined" ? window.innerHeight + 60 : 900,
        opacity: 0,
        rotate: 0,
      }}
      animate={{
        y: -150,
        opacity: [0, 0.5, 0.5, 0],
        rotate: [0, 45, 90, 135],
      }}
      transition={{
        duration: 12 + Math.random() * 6,
        repeat: Infinity,
        delay,
        ease: "linear",
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <ellipse
          cx="12"
          cy="8"
          rx="5"
          ry="8"
          fill="#c9a96e"
          opacity="0.35"
          transform="rotate(0 12 12)"
        />
        <ellipse
          cx="12"
          cy="8"
          rx="5"
          ry="8"
          fill="#c9a96e"
          opacity="0.35"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="8"
          rx="5"
          ry="8"
          fill="#c9a96e"
          opacity="0.35"
          transform="rotate(120 12 12)"
        />
      </svg>
    </motion.div>
  ),
);
FloatingPetal.displayName = "FloatingPetal";

const GoldDivider = memo(() => (
  <div className="flex items-center justify-center gap-3">
    <div className="h-px w-16 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
    <Star className="w-3 h-3 text-amber-400/70 fill-amber-300/60" />
    <div className="h-px w-8 bg-amber-400/40" />
    <Star className="w-4 h-4 text-amber-500/80 fill-amber-400/70" />
    <div className="h-px w-8 bg-amber-400/40" />
    <Star className="w-3 h-3 text-amber-400/70 fill-amber-300/60" />
    <div className="h-px w-16 bg-gradient-to-l from-transparent via-amber-400/60 to-transparent" />
  </div>
));
GoldDivider.displayName = "GoldDivider";

// AudioProvider must wrap your entire app (in App.tsx / main.tsx) for music
// to persist across page navigation. See use-audio.tsx for the provider.
export default function Landing() {
  return <LandingInner />;
}

function LandingInner() {
  const { toggle, isPlaying } = useAudio();
  const [, setLocation] = useLocation();
  const [isNavigating, setIsNavigating] = useState(false);
  const [showCTA, setShowCTA] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [3, -3]);
  const rotateY = useTransform(mouseX, [-300, 300], [-3, 3]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const rect = e.currentTarget.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left - rect.width / 2);
      mouseY.set(e.clientY - rect.top - rect.height / 2);
    },
    [mouseX, mouseY],
  );

  useEffect(() => {
    const t = setTimeout(() => setShowCTA(true), 2000);
    return () => clearTimeout(t);
  }, []);

  const handleEnter = useCallback(async () => {
    if (isNavigating) return;
    setIsNavigating(true);
    // Start music on user gesture (browser requires a click to unlock audio)
    if (!isPlaying) toggle();
    await new Promise((r) => setTimeout(r, 400));
    setLocation("/story");
  }, [isNavigating, isPlaying, toggle, setLocation]);

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4"
      style={{
        background:
          "linear-gradient(135deg, #fdf6e3 0%, #f5e6c8 40%, #ede0c4 70%, #e8d5b0 100%)",
      }}
      onMouseMove={handleMouseMove}
    >
      {/* Aged paper texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(101,72,33,0.18) 100%)",
        }}
      />

      {/* Decorative corner ornaments */}
      <div className="absolute top-6 left-6 pointer-events-none opacity-40">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <path
            d="M2 2 L2 30 M2 2 L30 2"
            stroke="#8B6914"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M2 2 L12 12"
            stroke="#8B6914"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
          <circle cx="5" cy="5" r="2" fill="#8B6914" opacity="0.6" />
        </svg>
      </div>
      <div
        className="absolute top-6 right-6 pointer-events-none opacity-40"
        style={{ transform: "scaleX(-1)" }}
      >
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <path
            d="M2 2 L2 30 M2 2 L30 2"
            stroke="#8B6914"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M2 2 L12 12"
            stroke="#8B6914"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
          <circle cx="5" cy="5" r="2" fill="#8B6914" opacity="0.6" />
        </svg>
      </div>
      <div
        className="absolute bottom-6 left-6 pointer-events-none opacity-40"
        style={{ transform: "scaleY(-1)" }}
      >
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <path
            d="M2 2 L2 30 M2 2 L30 2"
            stroke="#8B6914"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="5" cy="5" r="2" fill="#8B6914" opacity="0.6" />
        </svg>
      </div>
      <div
        className="absolute bottom-6 right-6 pointer-events-none opacity-40"
        style={{ transform: "scale(-1,-1)" }}
      >
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <path
            d="M2 2 L2 30 M2 2 L30 2"
            stroke="#8B6914"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="5" cy="5" r="2" fill="#8B6914" opacity="0.6" />
        </svg>
      </div>

      {/* Floating petals */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <FloatingPetal key={i} delay={i * 1.3} index={i} />
        ))}
      </div>

      {/* Main content */}
      <motion.div
        className="z-10 flex flex-col items-center text-center max-w-2xl w-full will-change-transform"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {/* Silver 25 badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8"
        >
          <div
            className="inline-flex items-center justify-center w-24 h-24 rounded-full border-2 border-amber-400/60 shadow-lg"
            style={{
              background: "linear-gradient(135deg, #e8d5a3, #c9a84c, #e8d5a3)",
              boxShadow:
                "0 4px 24px rgba(180,140,60,0.25), inset 0 1px 2px rgba(255,255,255,0.4)",
            }}
          >
            <div className="text-center">
              <div
                className="text-2xl font-bold text-amber-900"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  lineHeight: 1,
                }}
              >
                25
              </div>
              <div
                className="text-xs text-amber-800 tracking-widest uppercase"
                style={{ fontFamily: "'Lora', serif" }}
              >
                Years
              </div>
            </div>
          </div>
        </motion.div>

        {/* Top ornament */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="w-full mb-8"
        >
          <GoldDivider />
        </motion.div>

        {/* Main title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="space-y-3 mb-6"
        >
          <p
            className="text-sm tracking-[0.35em] uppercase text-amber-700/70"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Celebrating Twenty-Five Years of
          </p>

          <h1
            className="text-5xl sm:text-6xl md:text-7xl leading-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              background:
                "linear-gradient(135deg, #7a5c1e 0%, #c9a84c 50%, #7a5c1e 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Love & Grace
          </h1>

          <motion.div
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <p
              className="text-3xl sm:text-4xl text-amber-900/80"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
              }}
            >
              Dipenjit & Deepmala
            </p>
          </motion.div>

          <p
            className="text-sm tracking-[0.3em] uppercase text-amber-700/60"
            style={{ fontFamily: "'Lora', serif" }}
          >
            2001 — 2026 · Sribhumi
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="w-full mb-8"
        >
          <GoldDivider />
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mb-12 space-y-3 px-4"
        >
          <p
            className="text-base sm:text-lg text-amber-900/70 leading-relaxed italic"
            style={{ fontFamily: "'Lora', serif" }}
          >
            "A quiet love is still a loud love — it just speaks in different
            ways."
          </p>
          <p
            className="text-sm text-amber-800/60"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Two souls, one beautiful journey, a lifetime of moments.
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: showCTA ? 1 : 0, y: showCTA ? 0 : 20 }}
          transition={{ duration: 0.8 }}
        >
          <motion.button
            onClick={handleEnter}
            disabled={isNavigating}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="relative px-10 py-4 rounded-full overflow-hidden cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #c9a84c, #e8d5a3, #c9a84c)",
              border: "1.5px solid rgba(180,140,60,0.5)",
              boxShadow:
                "0 4px 20px rgba(180,140,60,0.3), inset 0 1px 1px rgba(255,255,255,0.4)",
              fontFamily: "'Lora', serif",
            }}
          >
            <motion.div
              animate={{ x: ["-110%", "110%"] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "linear",
                repeatDelay: 1.5,
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
            <span className="relative text-amber-900 font-medium tracking-widest text-sm uppercase">
              Begin the Journey
            </span>
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: showCTA ? 1 : 0 }}
            transition={{ delay: 0.5 }}
            className="mt-4 text-xs text-amber-700/50 tracking-wider"
            style={{ fontFamily: "'Lora', serif" }}
          >
            A Silver Anniversary Tribute
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Bottom floating hearts */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 flex items-center gap-3"
      >
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -8, 0], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
          >
            <Heart className="w-3 h-3 text-amber-600/50 fill-amber-400/40" />
          </motion.div>
        ))}
      </motion.div>
      {/* Music player */}
      <MusicPlayer />
    </div>
  );
}