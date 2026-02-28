import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, Star } from "lucide-react";
import { Link } from "wouter";
import { useEffect, useRef, memo } from "react";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const memories = [
  {
    id: 1,
    url: "/memory-1.jpeg",
    year: "Always",
    tag: "Baba & Maa",
    size: "tall",
    tilt: -3,
    note: "May your love never fade 🌟",
  },
  {
    id: 2,
    url: "/memory-2.jpeg",
    year: "Together",
    tag: "Baba & Maa",
    size: "wide",
    tilt: 2,
    note: "Two hearts, one home 🌸",
  },
  {
    id: 3,
    url: "/memory-3.jpeg",
    year: "Together",
    tag: "Baba & Maa",
    size: "square",
    tilt: -5,
    note: "Side by side, always 💛",
  },
  {
    id: 4,
    url: "/memory-4.jpeg",
    year: "Always",
    tag: "Baba & Maa",
    size: "tall",
    tilt: 4,
    note: "Our greatest blessing 🏔️",
  },
  {
    id: 5,
    url: "/memory-5.jpeg",
    year: "Forever",
    tag: "Baba & Maa",
    size: "square",
    tilt: -2,
    note: "You are our everything 👨‍👩‍👧‍👦",
  },
  {
    id: 6,
    url: "/memory-6.jpeg",
    year: "2026",
    tag: "Baba & Maa",
    size: "wide",
    tilt: 3,
    note: "Here's to forever 🥂",
  },
];

// Tape strip component
const Tape = memo(
  ({ angle = 0, color = "#f5e6c8" }: { angle?: number; color?: string }) => (
    <div
      className="absolute pointer-events-none z-20"
      style={{
        width: 52,
        height: 18,
        background: color,
        opacity: 0.75,
        borderRadius: 2,
        transform: `rotate(${angle}deg)`,
        top: -9,
        left: "50%",
        marginLeft: -26,
        boxShadow: "0 1px 4px rgba(101,72,33,0.15)",
      }}
    />
  ),
);
Tape.displayName = "Tape";

// Photo pinned to corkboard
const PhotoPin = memo(
  ({ mem, index }: { mem: (typeof memories)[0]; index: number }) => {
    const aspectMap: Record<string, string> = {
      tall: "3/4",
      wide: "4/3",
      square: "1/1",
    };
    const aspect = aspectMap[mem.size] ?? "4/3";

    return (
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: mem.tilt * 0.5 }}
        whileInView={{ opacity: 1, y: 0, rotate: mem.tilt }}
        whileHover={{ scale: 1.05, rotate: 0, y: -10, zIndex: 50 }}
        viewport={{ once: true, margin: "60px" }}
        transition={{
          duration: 0.55,
          delay: index * 0.08,
          type: "spring",
          stiffness: 140,
        }}
        className="relative cursor-default"
        style={{ transformOrigin: "top center" }}
      >
        {/* Push-pin */}
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
          <div
            className="w-4 h-4 rounded-full border-2"
            style={{
              background:
                "radial-gradient(circle at 35% 35%, #f5d76e, #8B6914)",
              borderColor: "rgba(255,220,100,0.4)",
              boxShadow: "0 2px 6px rgba(101,72,33,0.5)",
            }}
          />
          <div
            className="w-0.5 h-3 rounded-b"
            style={{ background: "rgba(101,72,33,0.5)" }}
          />
        </div>

        {/* White polaroid frame */}
        <div
          className="relative bg-white pt-3 px-3 pb-4"
          style={{
            boxShadow:
              "2px 5px 22px rgba(0,0,0,0.28), -1px -1px 0 rgba(255,255,255,0.7)",
          }}
        >
          {/* Photo */}
          <div
            className="overflow-hidden"
            style={{ aspectRatio: aspect, minWidth: 130 }}
          >
            <motion.img
              src={mem.url}
              alt={mem.tag}
              whileHover={{ scale: 1.07 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full object-cover"
              style={{
                filter:
                  "sepia(28%) contrast(1.07) brightness(0.95) saturate(0.88)",
              }}
            />
            {/* Photo vignette */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ boxShadow: "inset 0 0 20px rgba(0,0,0,0.14)" }}
            />
          </div>

          {/* Tag & year strip */}
          <div className="flex items-center justify-center mt-2">
            <span
              className="text-[9px] tracking-widest text-amber-600/50 uppercase"
              style={{ fontFamily: "'Lora', serif" }}
            >
              {mem.tag} · {mem.year}
            </span>
          </div>
        </div>

        {/* Sticky note annotation */}
        <motion.div
          initial={{ opacity: 0, rotate: -mem.tilt }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08 + 0.35 }}
          className="absolute -bottom-6 -right-4 px-2 py-1 z-20 whitespace-nowrap text-[10px] italic shadow-md"
          style={{
            background: "linear-gradient(135deg, #fef9c3, #fde68a)",
            color: "#78350f",
            fontFamily: "'Lora', serif",
            transform: `rotate(${-mem.tilt * 0.9}deg)`,
            boxShadow: "1px 2px 6px rgba(101,72,33,0.22)",
          }}
        >
          {mem.note}
        </motion.div>
      </motion.div>
    );
  },
);
PhotoPin.displayName = "PhotoPin";

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function Memories() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #fdf6e3 0%, #f5e6c8 40%, #ede0c4 70%, #e8d5b0 100%)",
      }}
    >
      {/* ── Subtle corkboard texture overlay (keeps the pinboard feel without changing the bg color) */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Paper grain */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`,
          }}
        />
        {/* Subtle cork grain dots at low opacity so they blend with cream bg */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 4px 3px at 8% 12%, rgba(139,99,50,0.8) 0%, transparent 100%),
              radial-gradient(ellipse 3px 4px at 27% 8%, rgba(139,99,50,0.6) 0%, transparent 100%),
              radial-gradient(ellipse 5px 3px at 51% 19%, rgba(139,99,50,0.7) 0%, transparent 100%),
              radial-gradient(ellipse 3px 5px at 74% 6%, rgba(139,99,50,0.6) 0%, transparent 100%),
              radial-gradient(ellipse 4px 3px at 91% 25%, rgba(139,99,50,0.5) 0%, transparent 100%),
              radial-gradient(ellipse 3px 3px at 15% 42%, rgba(139,99,50,0.6) 0%, transparent 100%),
              radial-gradient(ellipse 4px 4px at 39% 55%, rgba(139,99,50,0.5) 0%, transparent 100%),
              radial-gradient(ellipse 3px 5px at 62% 48%, rgba(139,99,50,0.6) 0%, transparent 100%),
              radial-gradient(ellipse 5px 3px at 85% 61%, rgba(139,99,50,0.5) 0%, transparent 100%),
              radial-gradient(ellipse 3px 3px at 22% 75%, rgba(139,99,50,0.7) 0%, transparent 100%),
              radial-gradient(ellipse 4px 4px at 48% 82%, rgba(139,99,50,0.5) 0%, transparent 100%),
              radial-gradient(ellipse 3px 3px at 77% 88%, rgba(139,99,50,0.6) 0%, transparent 100%)
            `,
          }}
        />
        {/* Subtle linen weave */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              repeating-linear-gradient(28deg, transparent, transparent 9px, rgba(139,99,50,0.3) 9px, rgba(139,99,50,0.3) 10px),
              repeating-linear-gradient(-28deg, transparent, transparent 9px, rgba(139,99,50,0.2) 9px, rgba(139,99,50,0.2) 10px)
            `,
          }}
        />
      </motion.div>

      {/* Vignette — matching other pages */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(101,72,33,0.12) 100%)",
        }}
      />

      {/* Thin gold top/bottom border lines instead of dark wooden rails */}
      <div
        className="absolute top-0 left-0 right-0 h-1 z-10"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(201,168,76,0.5), rgba(201,168,76,0.7), rgba(201,168,76,0.5), transparent)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-1 z-10"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(201,168,76,0.5), rgba(201,168,76,0.7), rgba(201,168,76,0.5), transparent)",
        }}
      />

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 pt-16 pb-20">
        {/* Header card pinned to board */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-lg mb-20 text-center"
        >
          <Tape angle={-1.5} color="#f5e6c8" />
          <Tape angle={1.5} color="#f5e6c8" />
          <div
            className="bg-white/93 px-8 py-8 shadow-2xl"
            style={{ boxShadow: "3px 8px 28px rgba(0,0,0,0.32)" }}
          >
            <p
              className="text-[10px] tracking-[0.5em] uppercase text-amber-700/55 mb-3"
              style={{ fontFamily: "'Lora', serif" }}
            >
              A Family Scrapbook
            </p>
            <h1
              className="text-4xl sm:text-5xl mb-3 leading-tight"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                background:
                  "linear-gradient(135deg, #7a5c1e, #c9a84c, #7a5c1e)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              25 Years of Moments
            </h1>
            <div className="flex items-center justify-center gap-2 my-3">
              <div
                className="h-px w-10"
                style={{ background: "rgba(180,140,60,0.4)" }}
              />
              <Star className="w-3 h-3 text-amber-500/60 fill-amber-400/50" />
              <div
                className="h-px w-10"
                style={{ background: "rgba(180,140,60,0.4)" }}
              />
            </div>
            <p
              className="text-sm text-amber-900/60 italic"
              style={{ fontFamily: "'Lora', serif" }}
            >
              Dipenjit & Deepmala · Sribhumi, 2001–2026
            </p>
          </div>
        </motion.div>

        {/* ── Row 1 photos ──────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 mb-24 px-2 sm:px-6 items-end">
          {memories.slice(0, 3).map((mem, i) => (
            <div key={mem.id} className="pt-8 pb-10 px-5">
              <PhotoPin mem={mem} index={i} />
            </div>
          ))}
        </div>

        {/* ── Handwritten quote card ────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-sm mb-20"
          style={{ transform: "rotate(-1.2deg)" }}
        >
          <Tape angle={0} color="#fde68a" />
          <div
            className="bg-amber-50/94 px-7 py-6 shadow-xl"
            style={{ boxShadow: "2px 5px 18px rgba(0,0,0,0.24)" }}
          >
            <p
              className="text-base text-amber-900/80 italic text-center leading-relaxed"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              "The photos we never planned to take are always the ones we
              treasure most."
            </p>
            <div className="flex items-center justify-center gap-2 mt-4">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -4, 0], opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                >
                  <Heart className="w-2.5 h-2.5 text-amber-600/50 fill-amber-500/40" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Row 2 photos ──────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-16 mb-20 px-2 sm:px-6 items-start">
          {memories.slice(3, 6).map((mem, i) => (
            <PhotoPin key={mem.id} mem={mem} index={i + 3} />
          ))}
        </div>

        {/* ── CTA note card ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-sm"
        >
          <Tape angle={2} color="#e8d5a3" />
          <div
            className="bg-white/93 px-8 py-8 shadow-2xl space-y-5 text-center"
            style={{ boxShadow: "3px 8px 28px rgba(0,0,0,0.28)" }}
          >
            <p
              className="text-base text-amber-900/70 italic"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              One final surprise awaits…
            </p>

            <Link href="/surprise">
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="relative w-full py-3.5 overflow-hidden cursor-pointer text-sm tracking-[0.2em] uppercase font-medium"
                style={{
                  background:
                    "linear-gradient(135deg, #6B4423, #c9a84c, #6B4423)",
                  color: "#fdf6e3",
                  fontFamily: "'Lora', serif",
                  boxShadow: "0 4px 18px rgba(101,72,33,0.4)",
                }}
              >
                <motion.div
                  animate={{ x: ["-110%", "110%"] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "linear",
                    repeatDelay: 2,
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
                <span className="relative">Open the Envelope →</span>
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
