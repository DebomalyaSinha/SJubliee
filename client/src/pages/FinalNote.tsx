import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, memo } from "react";
import { Heart, Star, Feather } from "lucide-react";

// ── Letter paragraphs — rendered all at once with stagger, not typed ──────────
const paragraphs = [
  {
    id: 1,
    text: "There are words that live inside you for years before you find a way to say them. This is one of those.",
    indent: true,
  },
  {
    id: 2,
    text: "Twenty-five years ago, in Sribhumi, two people who were strangers to each other made a quiet, faithful promise. They could not have known then what that promise would grow into — the warmth of a home, the sound of two children learning to walk, a thousand meals shared, and a thousand more silences that needed no words to fill them.",
    indent: true,
  },
  {
    id: 3,
    text: "You are not a loud love story, Maa and Baba. You are a long one. And long love stories are the rarest, most beautiful kind.",
    indent: true,
    emphasis: true,
  },
  {
    id: 4,
    text: "We grew up watching you choose each other — not in grand gestures, but in the daily, patient way of people who understand that love is less of a feeling and more of a practice. We saw it in how Baba never once needed to be asked before he was already there. We saw it in how Maa carries the weight of everyone quietly, and still somehow makes the house feel light.",
    indent: true,
  },
  {
    id: 5,
    text: "You taught us, without a single lesson, that a good life is not built on extraordinary moments. It is built on ordinary ones that you keep showing up for.",
    indent: true,
  },
  {
    id: 6,
    text: "Thank you for every sacrifice that went unspoken. Thank you for every year you stayed. Thank you for being exactly the kind of people — the kind of parents — that we did not know we needed until we understood what it meant to be lucky.",
    indent: true,
  },
];

// ── Decorative stamp in corner ────────────────────────────────────────────────
const PostageStamp = memo(() => (
  <div className="absolute top-6 right-6" style={{ transform: "rotate(3deg)" }}>
    <div
      className="relative flex flex-col items-center justify-center p-1"
      style={{
        width: 60,
        height: 70,
        background: "#fdf6e3",
        border: "2px solid rgba(180,140,60,0.4)",
        boxShadow:
          "inset 0 0 0 3px rgba(255,255,255,0.8), 0 2px 8px rgba(101,72,33,0.18)",
      }}
    >
      {/* Perforations simulated with border-radius trick */}
      <div
        className="absolute inset-0"
        style={{
          outline: "2px dashed rgba(180,140,60,0.3)",
          outlineOffset: -4,
        }}
      />
      <Heart className="w-5 h-5 text-amber-600/60 fill-amber-400/50 mb-0.5" />
      <div
        className="text-[8px] tracking-wider text-center text-amber-700/60 leading-tight uppercase"
        style={{ fontFamily: "'Lora', serif" }}
      >
        Silver
        <br />
        2026
      </div>
    </div>
  </div>
));
PostageStamp.displayName = "PostageStamp";

// ── Paragraph with animation ──────────────────────────────────────────────────
const LetterParagraph = memo(
  ({ para, index }: { para: (typeof paragraphs)[0]; index: number }) => (
    <motion.p
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.75, delay: index * 0.1, ease: "easeOut" }}
      className={[
        "text-base sm:text-lg md:text-xl leading-loose",
        para.indent ? "pl-6 sm:pl-8" : "",
        para.emphasis ? "font-semibold italic" : "",
      ].join(" ")}
      style={{
        fontFamily: "'Lora', serif",
        color: para.emphasis ? "transparent" : "rgba(92,61,20,0.82)",
        ...(para.emphasis
          ? {
              background: "linear-gradient(135deg, #7a5c1e, #c9a84c, #8B4513)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }
          : {}),
      }}
    >
      {para.indent && (
        <span className="absolute" style={{ userSelect: "none" }}>
          &emsp;
        </span>
      )}
      {para.text}
    </motion.p>
  ),
);
LetterParagraph.displayName = "LetterParagraph";

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function FinalNote() {
  const pageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pageRef });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div
      ref={pageRef}
      className="min-h-screen relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #f0e0c0 0%, #e8d0a8 40%, #dcc090 80%, #d0b080 100%)",
      }}
    >
      {/* ── Atmospheric background ──────────────────────────────────────── */}
      <motion.div
        style={{ y: parallaxY }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Warm light bloom */}
        <div
          className="absolute rounded-full blur-[120px]"
          style={{
            width: 700,
            height: 700,
            top: "10%",
            left: "50%",
            transform: "translateX(-50%)",
            background:
              "radial-gradient(ellipse, rgba(255,220,120,0.18), transparent 70%)",
          }}
        />
        {/* Paper grain */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='4'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.09'/%3E%3C/svg%3E")`,
          }}
        />
      </motion.div>

      {/* Floating gold dust */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${(i * 17 + 5) % 100}%`,
              top: `${(i * 23 + 10) % 100}%`,
            }}
            animate={{
              opacity: [0, 0.3, 0],
              scale: [0, 1, 0],
              y: [0, -18, -36],
            }}
            transition={{
              duration: 5 + (i % 4),
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut",
            }}
          >
            <Star className="w-2.5 h-2.5 text-amber-500/35 fill-amber-400/30" />
          </motion.div>
        ))}
      </div>

      {/* ── Stationery page ─────────────────────────────────────────────── */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-start py-16 sm:py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative w-full max-w-3xl"
        >
          {/* Stationery sheet */}
          <div
            className="relative px-10 sm:px-16 md:px-20 py-14 sm:py-18 shadow-2xl"
            style={{
              background:
                "linear-gradient(170deg, #fffdf5 0%, #fdf6e3 25%, #f9eed6 70%, #f5e8cc 100%)",
              border: "1px solid rgba(180,140,60,0.15)",
              boxShadow:
                "0 20px 80px rgba(101,72,33,0.22), 8px 8px 0 rgba(139,99,50,0.06), 16px 16px 0 rgba(139,99,50,0.04)",
            }}
          >
            {/* Ruled lines */}
            <div
              className="absolute inset-0 pointer-events-none opacity-10"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent, transparent 36px, rgba(139,105,20,0.18) 36px, rgba(139,105,20,0.18) 37px)",
                backgroundPositionY: "72px",
              }}
            />

            {/* Margin line — vertical left rule */}
            <div
              className="absolute top-0 bottom-0 pointer-events-none"
              style={{
                left: "10%",
                width: 1,
                background: "rgba(220,150,100,0.18)",
              }}
            />

            {/* Postage stamp */}
            <PostageStamp />

            {/* Letterhead */}
            <div className="mb-10 sm:mb-12 space-y-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="flex items-center gap-3"
              >
                <Feather className="w-5 h-5 text-amber-600/50" />
                <div
                  className="h-px flex-1"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(180,140,60,0.5), transparent)",
                  }}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.7 }}
              >
                <h1
                  className="text-3xl sm:text-4xl md:text-5xl leading-tight"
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
                  To Dipenjit & Deepmala
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.7 }}
                className="flex items-center gap-3"
              >
                <p
                  className="text-xs tracking-[0.35em] uppercase text-amber-700/50"
                  style={{ fontFamily: "'Lora', serif" }}
                >
                  On your 25th Anniversary · 2001–2026
                </p>
              </motion.div>

              {/* Gold divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.65, duration: 0.8, ease: "easeOut" }}
                className="origin-left"
                style={{
                  height: 1,
                  background:
                    "linear-gradient(to right, rgba(180,140,60,0.6), rgba(180,140,60,0.1), transparent)",
                  marginTop: 12,
                }}
              />
            </div>

            {/* Opening salutation */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="text-lg sm:text-xl mb-6"
              style={{
                fontFamily: "'Lora', serif",
                fontStyle: "italic",
                color: "rgba(92,61,20,0.75)",
              }}
            >
              My dearest Maa and Baba,
            </motion.p>

            {/* Body paragraphs */}
            <div className="space-y-6 mb-12">
              {paragraphs.map((para, i) => (
                <LetterParagraph key={para.id} para={para} index={i} />
              ))}
            </div>

            {/* Divider before signature */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="origin-left mb-8"
              style={{
                height: 1,
                background:
                  "linear-gradient(to right, rgba(180,140,60,0.5), rgba(180,140,60,0.1), transparent)",
              }}
            />

            {/* Closing & signature */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-4"
            >
              <p
                className="text-base sm:text-lg"
                style={{
                  fontFamily: "'Lora', serif",
                  color: "rgba(92,61,20,0.72)",
                  fontStyle: "italic",
                }}
              >
                With all of our love, always and always —
              </p>

              <div className="flex items-end gap-4">
                <div>
                  <p
                    className="text-3xl sm:text-4xl italic leading-snug"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      background: "linear-gradient(135deg, #7a5c1e, #c9a84c)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Your Children
                  </p>
                  <p
                    className="text-xs tracking-widest uppercase text-amber-700/40 mt-1"
                    style={{ fontFamily: "'Lora', serif" }}
                  >
                    {new Date().getFullYear()} · Sribhumi
                  </p>
                </div>

                {/* Animated heartbeat row */}
                <div className="flex items-center gap-1.5 pb-2">
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        scale: [1, 1.35, 1],
                        opacity: [0.35, 0.7, 0.35],
                      }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        delay: i * 0.22,
                      }}
                    >
                      <Heart className="w-3 h-3 text-amber-600/50 fill-amber-500/40" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Decorative flourish at very bottom */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="mt-14 flex items-center justify-center gap-4"
            >
              <div
                className="h-px w-20"
                style={{
                  background:
                    "linear-gradient(to right, transparent, rgba(180,140,60,0.4))",
                }}
              />
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              >
                <Star className="w-5 h-5 text-amber-500/50 fill-amber-400/40" />
              </motion.div>
              <p
                className="text-sm tracking-[0.3em] uppercase text-amber-700/40 italic"
                style={{ fontFamily: "'Lora', serif" }}
              >
                25 Years · 2001–2026
              </p>
              <motion.div
                animate={{ rotate: [360, 0] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              >
                <Star className="w-5 h-5 text-amber-500/50 fill-amber-400/40" />
              </motion.div>
              <div
                className="h-px w-20"
                style={{
                  background:
                    "linear-gradient(to left, transparent, rgba(180,140,60,0.4))",
                }}
              />
            </motion.div>
          </div>

          {/* Paper fold shadow */}
          <div
            className="absolute left-6 right-6 bottom-0 h-4 -z-10"
            style={{
              background: "rgba(101,72,33,0.15)",
              filter: "blur(8px)",
              transform: "translateY(6px) scaleX(0.96)",
            }}
          />
        </motion.div>

        {/* Below card message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mt-14 mb-8 space-y-3"
        >
          <motion.p
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 3.5, repeat: Infinity }}
            className="text-2xl sm:text-3xl italic"
            style={{
              fontFamily: "'Playfair Display', serif",
              background: "linear-gradient(135deg, #7a5c1e, #c9a84c)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Happy Silver Anniversary ♡
          </motion.p>

          <p
            className="text-sm text-amber-700/50 italic"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Made with love, from your family
          </p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-xs text-amber-700/35 italic pt-2"
            style={{ fontFamily: "'Lora', serif" }}
          >
            🌼 Sribhumi, 2001 — Forever 🌼
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
