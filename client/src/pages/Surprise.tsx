import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Link } from "wouter";
import { Heart, Star, Feather, Scroll } from "lucide-react";

// ── Message lines ─────────────────────────────────────────────────────────────
const lines = [
  {
    id: 1,
    text: "Maa, Baba —",
    style: "text-xl md:text-2xl font-semibold italic",
    color: "text-amber-900",
    delay: 0.3,
  },
  {
    id: 2,
    text: "This letter has been waiting to be written for a long time.",
    style: "text-base md:text-lg font-normal",
    color: "text-amber-800/85",
    delay: 0.55,
  },
  {
    id: 3,
    text: "You never made love look loud. You made it look like showing up — day after day, quietly and faithfully.",
    style: "text-base md:text-lg font-normal",
    color: "text-amber-800/85",
    delay: 0.8,
  },
  {
    id: 4,
    text: "We grew up watching you, and in doing so, we learned what love really means. Not the kind in films — the real kind. The kind that makes tea without being asked. The kind that sits beside someone in silence and makes that silence feel completely safe.",
    style: "text-base md:text-lg font-normal",
    color: "text-amber-800/80",
    delay: 1.05,
  },
  {
    id: 5,
    text: "Twenty-five years. Two children. One beautiful, unassuming life — and we would not trade a single ordinary day of it for anything in the world.",
    style: "text-base md:text-xl font-medium",
    color: "text-amber-900",
    delay: 1.3,
  },
  {
    id: 6,
    text: "Happy Silver Anniversary. May every year that follows be just as full of grace. 🥂",
    style: "text-xl md:text-2xl font-bold italic",
    color: "text-transparent",
    delay: 1.6,
    gradient: true,
  },
];

// ── Sealed scroll (closed state) ─────────────────────────────────────────────
function SealedScroll({ onOpen }: { onOpen: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      key="scroll"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -60, scale: 0.85 }}
      transition={{ duration: 0.7 }}
      className="flex flex-col items-center gap-8 cursor-pointer select-none"
      onClick={onOpen}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Scroll illustration */}
      <motion.div
        animate={{ y: hovered ? -10 : 0, scale: hovered ? 1.04 : 1 }}
        transition={{ duration: 0.35, type: "spring", stiffness: 200 }}
        className="relative"
      >
        {/* Glow behind scroll */}
        <motion.div
          animate={{ opacity: hovered ? 0.6 : 0.25, scale: hovered ? 1.15 : 1 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 rounded-2xl blur-2xl -z-10"
          style={{
            background:
              "radial-gradient(ellipse, rgba(201,168,76,0.45), transparent 70%)",
          }}
        />

        {/* Scroll body */}
        <div
          className="relative flex flex-col items-center"
          style={{ width: 220 }}
        >
          {/* Top roller */}
          <div
            className="w-full h-8 rounded-full shadow-lg z-10 relative"
            style={{
              background:
                "linear-gradient(180deg, #c9a84c 0%, #8B6914 50%, #c9a84c 100%)",
              boxShadow:
                "0 4px 12px rgba(101,72,33,0.5), inset 0 2px 2px rgba(255,220,100,0.3)",
            }}
          >
            <div
              className="absolute inset-x-4 top-1/2 -translate-y-1/2 h-1 rounded"
              style={{ background: "rgba(255,255,255,0.15)" }}
            />
          </div>

          {/* Scroll parchment */}
          <motion.div
            animate={{ scaleY: hovered ? 1.04 : 1 }}
            transition={{ duration: 0.3 }}
            className="relative w-11/12 shadow-xl"
            style={{
              background:
                "linear-gradient(180deg, #f9eed6 0%, #fdf6e3 40%, #f5e6c8 80%, #f9eed6 100%)",
              minHeight: 240,
              borderLeft: "3px solid rgba(180,140,60,0.2)",
              borderRight: "3px solid rgba(180,140,60,0.2)",
              boxShadow: "inset 0 0 40px rgba(139,105,20,0.08)",
            }}
          >
            {/* Parchment lines */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent, transparent 22px, rgba(139,105,20,0.12) 22px, rgba(139,105,20,0.12) 23px)",
              }}
            />

            {/* Wax seal in the middle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{
                  scale: hovered ? [1, 1.08, 1] : [1, 1.02, 1],
                  rotate: hovered ? [0, -4, 4, 0] : 0,
                }}
                transition={{ duration: hovered ? 0.7 : 2.5, repeat: Infinity }}
                className="relative flex flex-col items-center justify-center rounded-full"
                style={{
                  width: 80,
                  height: 80,
                  background:
                    "radial-gradient(circle at 35% 30%, #9B2020, #6B1010)",
                  boxShadow:
                    "0 4px 18px rgba(107,16,16,0.5), inset 0 2px 3px rgba(255,150,150,0.15)",
                }}
              >
                {/* Seal inner ring */}
                <div
                  className="absolute inset-3 rounded-full"
                  style={{ border: "1px solid rgba(255,180,100,0.25)" }}
                />
                {/* Seal motif — D for Dipenjit & Deepmala */}
                <span
                  className="relative z-10 text-2xl font-bold"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: "rgba(253,246,227,0.85)",
                    letterSpacing: "-0.04em",
                  }}
                >
                  D&D
                </span>

                {/* Star sparks on hover */}
                {hovered &&
                  [...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                        x: Math.cos((i * Math.PI) / 3) * 46,
                        y: Math.sin((i * Math.PI) / 3) * 46,
                      }}
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        delay: i * 0.12,
                      }}
                      className="absolute"
                    >
                      <Star className="w-2.5 h-2.5 text-amber-300 fill-amber-300" />
                    </motion.div>
                  ))}
              </motion.div>
            </div>

            {/* 25 years text at top of scroll */}
            <div className="pt-6 text-center">
              <p
                className="text-xs tracking-[0.35em] uppercase text-amber-700/50"
                style={{ fontFamily: "'Lora', serif" }}
              >
                25th Anniversary
              </p>
            </div>
            {/* Names at bottom of scroll */}
            <div className="absolute bottom-5 left-0 right-0 text-center">
              <p
                className="text-xs tracking-[0.2em] text-amber-700/40 italic"
                style={{ fontFamily: "'Lora', serif" }}
              >
                Dipenjit & Deepmala
              </p>
            </div>
          </motion.div>

          {/* Bottom roller */}
          <div
            className="w-full h-8 rounded-full shadow-lg z-10 relative"
            style={{
              background:
                "linear-gradient(180deg, #c9a84c 0%, #8B6914 50%, #c9a84c 100%)",
              boxShadow:
                "0 -4px 12px rgba(101,72,33,0.5), inset 0 2px 2px rgba(255,220,100,0.3)",
            }}
          >
            <div
              className="absolute inset-x-4 top-1/2 -translate-y-1/2 h-1 rounded"
              style={{ background: "rgba(255,255,255,0.15)" }}
            />
          </div>
        </div>
      </motion.div>

      {/* Hint text */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0.65, y: hovered ? -4 : 0 }}
        transition={{ duration: 0.3 }}
        className="text-center space-y-1"
      >
        <p
          className="text-xl italic"
          style={{
            fontFamily: "'Playfair Display', serif",
            background: "linear-gradient(135deg, #7a5c1e, #c9a84c)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Break the seal to read your letter
        </p>
        <p
          className="text-sm text-amber-700/50"
          style={{ fontFamily: "'Lora', serif" }}
        >
          — click the scroll —
        </p>
      </motion.div>
    </motion.div>
  );
}

// ── Unrolled letter (open state) ──────────────────────────────────────────────
function OpenedLetter() {
  return (
    <motion.div
      key="letter"
      initial={{ opacity: 0, scaleY: 0.4, y: 60 }}
      animate={{ opacity: 1, scaleY: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 80, damping: 14, duration: 0.9 }}
      style={{ transformOrigin: "top center" }}
      className="relative w-full max-w-xl mx-auto"
    >
      {/* Top roller of unrolled scroll */}
      <div
        className="w-full h-7 rounded-full z-10 relative"
        style={{
          background:
            "linear-gradient(180deg, #c9a84c 0%, #8B6914 50%, #c9a84c 100%)",
          boxShadow: "0 4px 12px rgba(101,72,33,0.5)",
        }}
      />

      {/* Parchment letter body */}
      <div
        className="relative px-8 sm:px-12 py-8 shadow-2xl"
        style={{
          background:
            "linear-gradient(180deg, #fffdf5 0%, #fdf6e3 30%, #f9eed6 70%, #fdf6e3 100%)",
          borderLeft: "3px solid rgba(180,140,60,0.18)",
          borderRight: "3px solid rgba(180,140,60,0.18)",
          boxShadow:
            "0 12px 48px rgba(101,72,33,0.2), inset 0 0 60px rgba(139,105,20,0.04)",
        }}
      >
        {/* Lined paper */}
        <div
          className="absolute inset-0 pointer-events-none opacity-15"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 30px, rgba(139,105,20,0.12) 30px, rgba(139,105,20,0.12) 31px)",
          }}
        />

        {/* Broken seal remnant at top */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center gap-3 mb-7"
        >
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(180,140,60,0.4))",
            }}
          />
          <div className="flex items-center gap-1.5">
            <Feather className="w-3.5 h-3.5 text-amber-600/50" />
            <span
              className="text-[10px] tracking-[0.4em] uppercase text-amber-700/50 italic"
              style={{ fontFamily: "'Lora', serif" }}
            >
              a letter for you
            </span>
            <Feather className="w-3.5 h-3.5 text-amber-600/50" />
          </div>
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(to left, transparent, rgba(180,140,60,0.4))",
            }}
          />
        </motion.div>

        {/* Letter lines */}
        <div className="space-y-4 relative z-10">
          {lines.map((line) => (
            <motion.p
              key={line.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: line.delay, duration: 0.5, ease: "easeOut" }}
              className={`${line.style} ${line.color} leading-relaxed`}
              style={{
                fontFamily: "'Lora', serif",
                ...(line.gradient
                  ? {
                      background:
                        "linear-gradient(135deg, #7a5c1e, #c9a84c, #8B4513)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }
                  : {}),
              }}
            >
              {line.text}
            </motion.p>
          ))}
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.9, duration: 0.7 }}
          className="my-7 h-px origin-left"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(180,140,60,0.45), transparent)",
          }}
        />

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.15 }}
        >
          <Link href="/final">
            <motion.button
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="relative w-full py-4 overflow-hidden font-medium text-base cursor-pointer"
              style={{
                background:
                  "linear-gradient(135deg, #7a5c1e, #c9a84c, #7a5c1e)",
                color: "#fdf6e3",
                fontFamily: "'Lora', serif",
                letterSpacing: "0.18em",
                boxShadow: "0 4px 20px rgba(101,72,33,0.35)",
              }}
            >
              <motion.div
                animate={{ x: ["-110%", "110%"] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                  repeatDelay: 1.8,
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <span className="relative uppercase text-sm tracking-[0.25em] flex items-center justify-center gap-2">
                Read the Final Letter
                <Heart className="w-4 h-4 fill-current" />
              </span>
            </motion.button>
          </Link>
        </motion.div>

        {/* Closing hearts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4 }}
          className="flex items-center justify-center gap-2 mt-6"
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            >
              <Heart className="w-3 h-3 text-amber-600/50 fill-amber-500/40" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom roller */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 120 }}
        className="w-full h-7 rounded-full z-10 relative"
        style={{
          background:
            "linear-gradient(180deg, #c9a84c 0%, #8B6914 50%, #c9a84c 100%)",
          boxShadow: "0 -4px 12px rgba(101,72,33,0.5)",
        }}
      />
    </motion.div>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function Surprise() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);

    const end = Date.now() + 4500;
    const colors = [
      "#c9a84c",
      "#e8d5a3",
      "#f5e6c8",
      "#d4af6e",
      "#8B6914",
      "#fef3c7",
    ];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 48,
        origin: { x: 0, y: 0.65 },
        colors,
        scalar: 1,
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 48,
        origin: { x: 1, y: 0.65 },
        colors,
        scalar: 1,
      });
      confetti({
        particleCount: 3,
        angle: 90,
        spread: 80,
        origin: { x: 0.5, y: 0.55 },
        colors,
        shapes: ["star"],
        scalar: 1.2,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #fdf6e3 0%, #f5e6c8 45%, #ede0c4 75%, #e8d5b0 100%)",
      }}
    >
      {/* Parchment texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(101,72,33,0.22) 100%)",
        }}
      />

      {/* Floating gold dust */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(18)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${(i * 13 + 7) % 100}%`,
              top: `${(i * 21 + 5) % 100}%`,
            }}
            animate={{
              opacity: [0, 0.35, 0],
              scale: [0, 1, 0],
              y: [0, -15, -30],
            }}
            transition={{
              duration: 4 + (i % 4),
              repeat: Infinity,
              delay: i * 0.35,
              ease: "easeInOut",
            }}
          >
            <Star className="w-2 h-2 text-amber-500/30 fill-amber-400/25" />
          </motion.div>
        ))}
      </div>

      {/* Corner ornaments */}
      {[
        "top-6 left-6",
        "top-6 right-6",
        "bottom-6 left-6",
        "bottom-6 right-6",
      ].map((pos, i) => (
        <div
          key={i}
          className={`absolute ${pos} pointer-events-none opacity-30`}
        >
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <path
              d="M2 2 L2 20 M2 2 L20 2"
              stroke="#8B6914"
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{
                transform: `scale(${i % 2 === 1 ? -1 : 1}, ${i > 1 ? -1 : 1})`,
                transformOrigin: "center",
              }}
            />
            <circle cx="4" cy="4" r="1.5" fill="#8B6914" opacity="0.6" />
          </svg>
        </div>
      ))}

      {/* Scroll icon at top */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 0.5 }}
        className="absolute top-14 left-1/2 -translate-x-1/2"
      >
        <Scroll className="w-5 h-5 text-amber-700/50" />
      </motion.div>

      {/* Main content */}
      <div className="w-full max-w-xl relative z-10">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <SealedScroll key="closed" onOpen={handleOpen} />
          ) : (
            <OpenedLetter key="open" />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
