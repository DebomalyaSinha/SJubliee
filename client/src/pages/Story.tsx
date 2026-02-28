import { motion } from "framer-motion";
import { Heart, Star, BookOpen, Camera, Home, Users } from "lucide-react";
import { useLocation } from "wouter";
import { useEffect, useState, memo } from "react";
import { useAudio } from "@/hooks/use-audio";
import { MusicPlayer } from "@/components/MusicPlayer";

const chapters = [
  {
    year: "2001",
    title: "The Beginning",
    subtitle: "Where Two Lives Became One",
    icon: Heart,
    color: "#8B4513",
    bgTone: "from-amber-50 to-orange-50",
    borderColor: "border-amber-300/50",
    image: "/chapter-1.jpeg",
    quote: "Some stories begin with a glance. Theirs began with a promise.",
    detail:
      "In the heart of Sribhumi, two families came together to join two souls. It was an arranged beginning — but what grew from that first meeting was anything but arranged. It was real, quiet, and profound. Dipenjit and Deepmala stepped into marriage with grace, trust, and open hearts, and from that foundation, they built everything.",
    emoji: "🌸",
  },
  {
    year: "The Early Years",
    title: "Roots & Foundations",
    subtitle: "Learning Each Other",
    icon: Home,
    color: "#6B5B45",
    bgTone: "from-stone-50 to-amber-50",
    borderColor: "border-stone-300/50",
    image: "/chapter-2.jpeg",
    quote:
      "A home is not built with walls — it's built with patience and love.",
    detail:
      "The early years were filled with the tender work of learning — learning each other's silences, each other's rhythms, each other's way of being in the world. They moved through life with a quiet steadiness. No grand declarations, but an endless stream of small, faithful acts that wove their lives together into something warm and unbreakable.",
    emoji: "🏡",
  },
  {
    year: "Growing Together",
    title: "A Family Blooms",
    subtitle: "Two Children, One Beautiful Home",
    icon: Users,
    color: "#7A5C1E",
    bgTone: "from-yellow-50 to-amber-50",
    borderColor: "border-yellow-300/50",
    image: "/chapter-3.jpeg",
    quote: "The greatest gift they ever gave each other was a family.",
    detail:
      "Their love bore its most beautiful fruit in their two children. Watching Dipenjit and Deepmala as parents is to understand what love really looks like — not loud or showy, but deeply present, endlessly patient, and steadfastly devoted. Every bedtime story, every quiet sacrifice, every proud smile — these are the chapters written for us.",
    emoji: "👨‍👩‍👧‍👦",
  },
  {
    year: "Through the Years",
    title: "Seasons of Life",
    subtitle: "Side by Side, Always",
    icon: Star,
    color: "#8B6914",
    bgTone: "from-amber-50 to-rose-50",
    borderColor: "border-amber-200/50",
    image: "/chapter-4.jpeg",
    quote: "Mature love doesn't shout. It simply stays.",
    detail:
      "Through every season — the joyful ones and the difficult ones — they stayed. Steady and calm, like two trees whose roots have grown so intertwined they no longer know where one ends and the other begins. They showed us that love is not a feeling that happens to you. It's a choice you make, quietly, every single day.",
    emoji: "🍂",
  },
  {
    year: "2026",
    title: "Twenty-Five Years",
    subtitle: "A Silver Anniversary",
    icon: BookOpen,
    color: "#A0820D",
    bgTone: "from-amber-50 to-yellow-50",
    borderColor: "border-amber-400/50",
    image: "/chapter-5.jpeg",
    quote: "Twenty-five years and the story is far from over.",
    detail:
      "A silver anniversary is a rare and beautiful thing. Silver because it has been tested — pressed under the weight of ordinary days, polished by time and care, and made precious by endurance. Today we celebrate not just a marriage, but a masterpiece — one painted in patience, kindness, and a love so quiet it fills every room.",
    emoji: "🥂",
  },
];

const GoldDivider = memo(() => (
  <div className="flex items-center justify-center gap-2">
    <div className="h-px w-12 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
    <Star className="w-2.5 h-2.5 text-amber-400/60 fill-amber-300/50" />
    <div className="h-px w-6 bg-amber-400/30" />
    <Star className="w-3 h-3 text-amber-500/70 fill-amber-400/60" />
    <div className="h-px w-6 bg-amber-400/30" />
    <Star className="w-2.5 h-2.5 text-amber-400/60 fill-amber-300/50" />
    <div className="h-px w-12 bg-gradient-to-l from-transparent via-amber-400/50 to-transparent" />
  </div>
));
GoldDivider.displayName = "GoldDivider";

const ChapterCard = memo(
  ({ chapter, index }: { chapter: (typeof chapters)[0]; index: number }) => {
    const Icon = chapter.icon;
    const isEven = index % 2 === 0;

    return (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, delay: index * 0.05 }}
        className={`relative bg-gradient-to-br ${chapter.bgTone} rounded-2xl border ${chapter.borderColor} overflow-hidden shadow-md`}
        style={{
          boxShadow:
            "0 4px 24px rgba(139,105,20,0.1), inset 0 1px 0 rgba(255,255,255,0.6)",
        }}
      >
        {/* Aged paper texture */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E")`,
          }}
        />

        <div
          className={`relative z-10 flex flex-col md:flex-row items-center gap-8 px-6 sm:px-10 py-10 ${isEven ? "" : "md:flex-row-reverse"}`}
        >
          {/* Polaroid image */}
          <motion.div
            initial={{ opacity: 0, rotate: isEven ? -4 : 4 }}
            whileInView={{ opacity: 1, rotate: isEven ? -2 : 2 }}
            whileHover={{ scale: 1.03, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.05 + 0.2 }}
            className="relative flex-shrink-0 w-full md:w-[40%]"
          >
            {/* Shadow layers */}
            <div
              className="absolute inset-3 rounded-sm"
              style={{
                background: "rgba(139,90,43,0.12)",
                transform: isEven ? "rotate(4deg)" : "rotate(-4deg)",
              }}
            />
            <div
              className="absolute inset-3 rounded-sm"
              style={{
                background: "rgba(139,90,43,0.08)",
                transform: isEven ? "rotate(2deg)" : "rotate(-2deg)",
              }}
            />

            {/* Polaroid frame */}
            <div
              className="relative bg-white p-3 pb-10 shadow-xl rounded-sm"
              style={{ boxShadow: "0 8px 32px rgba(101,72,33,0.2)" }}
            >
              <div
                className="w-full overflow-hidden"
                style={{ aspectRatio: "4/3" }}
              >
                <img
                  src={chapter.image}
                  alt={chapter.title}
                  className="w-full h-full object-cover"
                  style={{
                    filter: "sepia(20%) contrast(1.05) brightness(0.97)",
                  }}
                />
              </div>
              {/* Polaroid label */}
              <div className="absolute bottom-0 left-0 right-0 h-10 flex items-center justify-center">
                <span
                  className="text-xs tracking-widest text-amber-800/60 uppercase"
                  style={{ fontFamily: "'Lora', serif" }}
                >
                  {chapter.year}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.05 + 0.1 }}
            className="flex-1 space-y-5"
          >
            {/* Chapter badge */}
            <div className="flex items-center gap-3">
              <div
                className="p-2.5 rounded-full"
                style={{
                  background: `linear-gradient(135deg, ${chapter.color}22, ${chapter.color}44)`,
                  border: `1px solid ${chapter.color}40`,
                }}
              >
                <Icon className="w-5 h-5" style={{ color: chapter.color }} />
              </div>
              <span
                className="text-xs tracking-[0.3em] uppercase"
                style={{
                  fontFamily: "'Lora', serif",
                  color: chapter.color + "aa",
                }}
              >
                {chapter.year} {chapter.emoji}
              </span>
            </div>

            {/* Title */}
            <div className="space-y-1">
              <h3
                className="text-2xl sm:text-3xl md:text-4xl leading-tight"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: chapter.color,
                }}
              >
                {chapter.title}
              </h3>
              <p
                className="text-sm italic"
                style={{
                  fontFamily: "'Lora', serif",
                  color: chapter.color + "88",
                }}
              >
                {chapter.subtitle}
              </p>
            </div>

            {/* Quote */}
            <div className="border-l-2 border-amber-300/50 pl-4">
              <p
                className="text-base sm:text-lg italic text-amber-900/75 leading-relaxed"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                "{chapter.quote}"
              </p>
            </div>

            {/* Detail */}
            <p
              className="text-sm sm:text-base text-amber-900/65 leading-relaxed"
              style={{ fontFamily: "'Lora', serif" }}
            >
              {chapter.detail}
            </p>

            {/* Hearts */}
            <div className="flex items-center gap-2 pt-1">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -5, 0], opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                >
                  <Heart className="w-2.5 h-2.5 text-amber-600/50 fill-amber-400/40" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  },
);
ChapterCard.displayName = "ChapterCard";

export default function Story() {
  const [, setLocation] = useLocation();
  const { isPlaying, toggle } = useAudio();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Safety net: if user lands here directly and audio isn't playing, start it
  useEffect(() => {
    if (!isPlaying) toggle();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #fdf6e3 0%, #f5e6c8 50%, #ede0c4 100%)",
      }}
    >
      {/* Paper texture */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(101,72,33,0.12) 100%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 space-y-6"
        >
          <p
            className="text-xs tracking-[0.5em] uppercase text-amber-700/60"
            style={{ fontFamily: "'Lora', serif" }}
          >
            A Silver Anniversary Chronicle
          </p>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              background:
                "linear-gradient(135deg, #7a5c1e 0%, #c9a84c 50%, #7a5c1e 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Their Story
          </h1>

          <GoldDivider />

          <p
            className="text-base sm:text-lg text-amber-900/65 italic max-w-xl mx-auto leading-relaxed px-4"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Twenty-five years of quiet devotion, patient love, and a life
            beautifully shared.
          </p>

          <div className="flex items-center justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -8, 0], opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }}
              >
                <Heart className="w-3 h-3 text-amber-600/50 fill-amber-400/40" />
              </motion.div>
            ))}
          </div>
        </motion.header>

        {/* Chapters */}
        <div className="space-y-10 mb-20">
          {chapters.map((chapter, index) => (
            <ChapterCard
              key={chapter.year + index}
              chapter={chapter}
              index={index}
            />
          ))}
        </div>

        {/* CTA to memories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6"
        >
          <GoldDivider />
          <p
            className="text-lg sm:text-xl italic text-amber-900/70"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            "The best chapters are the ones we remember together…"
          </p>

          <motion.button
            onClick={() => setLocation("/memories")}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="relative px-10 py-4 rounded-full overflow-hidden cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #c9a84c, #e8d5a3, #c9a84c)",
              border: "1.5px solid rgba(180,140,60,0.5)",
              boxShadow: "0 4px 20px rgba(180,140,60,0.25)",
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
            <span className="relative text-amber-900 font-medium tracking-widest text-sm uppercase flex items-center gap-2">
              <Camera className="w-4 h-4" />
              View Our Memories
            </span>
          </motion.button>
        </motion.div>
      </div>

      {/* Persistent music player */}
      <MusicPlayer />
    </div>
  );
}
