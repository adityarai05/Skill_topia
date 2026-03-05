import { useState, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Clock, Users, Calendar, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { competitions, cities, gradeFilters } from "@/data/events";

// Competition slug to image theme mapping
const competitionThemes: Record<string, { bg: string; image: string; icon: React.ReactNode }> = {
  "just-a-minute-jam": {
    bg: "from-blue-100 via-cyan-50 to-blue-50",
    // Web URL to public/images/jam.png
    image: "/images/jam.png",
    icon: "🎤",
  },
  "red-light-green-light": {
    bg: "from-red-100 via-orange-50 to-yellow-50",
    image: "/images/math.png",
    icon: "🔢",
  },
  "spell-bee": {
    bg: "from-purple-100 via-pink-50 to-purple-50",
    image: "/images/spellbee.png",
    icon: "🐝",
  },
  "junk-to-genius": {
    bg: "from-green-100 via-emerald-50 to-green-50",
    image: "/images/junk.png",
    icon: "♻️",
  },
  "art-attack": {
    bg: "from-orange-100 via-yellow-50 to-pink-50",
    image: "/images/artattack.png",
    icon: "🎨",
  },
};

const getTheme = (slug: string) => {
  return competitionThemes[slug] || {
    bg: "from-indigo-100 via-purple-50 to-orange-50",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=240&fit=crop",
    icon: "⭐",
  };
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

const hoverVariants = {
  hover: {
    y: -8,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

const imageVariants = {
  hover: {
    scale: 1.08,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const Competitions = () => {
  const [city, setCity] = useState("All Cities");
  const [grade, setGrade] = useState("All Grades");

  const filtered = competitions.filter((c) => {
    const cityMatch = city === "All Cities" || c.city === city;
    const gradeMatch = grade === "All Grades" || c.grades === grade;
    return cityMatch && gradeMatch;
  });

  return (
    <>
      {/* Vibrant Header Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 py-20 md:py-28">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-10 w-72 h-72 bg-white rounded-full mix-blend-screen animate-pulse"></div>
          <div className="absolute bottom-0 right-10 w-96 h-96 bg-white rounded-full mix-blend-screen animate-pulse" style={{ animationDelay: "1s" }}></div>
        </div>
        
        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 font-sans">
              🎯 Competitions Arena
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-xl mx-auto">
              Challenge yourself in exciting competitions and showcase your skills!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content Section - Vibrant Gradient Background */}
      <section className="relative min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-orange-50 py-12 md:py-20">
        {/* Subtle pattern background */}
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="polka" x="40" y="40" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="10" r="2" fill="currentColor" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#polka)" className="text-purple-400" />
          </svg>
        </div>

        <div className="container relative z-10">
          {/* Filter Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex flex-wrap gap-4">
                <Select value={city} onValueChange={setCity}>
                  <SelectTrigger className="w-[200px] bg-white border-2 border-purple-200 rounded-xl font-semibold">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={grade} onValueChange={setGrade}>
                  <SelectTrigger className="w-[200px] bg-white border-2 border-purple-200 rounded-xl font-semibold">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {gradeFilters.map((g) => (
                      <SelectItem key={g} value={g}>
                        {g}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </motion.div>

          {/* Games Grid */}
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-xl text-slate-600 font-semibold">No competitions match your filters. Try adjusting them! 🎯</p>
            </motion.div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((c, i) => {
                const theme = getTheme(c.slug);
                return (
                  <motion.div
                    key={c.id}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    whileHover="hover"
                    viewport={{ once: true }}
                    variants={cardVariants}
                  >
                    <motion.div
                      className="group h-full"
                      variants={hoverVariants}
                    >
                      {/* Competition Card */}
                      <div className="h-full bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 border-b-4 border-purple-300 flex flex-col">
                        {/* Image Container */}
                        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-purple-200 to-pink-100">
                          <motion.img
                            src={theme.image}
                            alt={c.title}
                            className="w-full h-full object-cover"
                            variants={imageVariants}
                            loading="lazy"
                            onError={(e: SyntheticEvent<HTMLImageElement>) => {
                              try {
                                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=240&fit=crop';
                              } catch (_) {
                                // Ignore image fallback failures.
                              }
                            }}
                          />
                          {/* Overlay with card type */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                          <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-3 py-1 rounded-full">
                            <span className="text-sm font-black">{theme.icon}</span>
                          </div>
                        </div>

                        {/* Content Container */}
                        <div className="p-5 md:p-6 flex flex-col flex-grow">
                          {/* Type Badge */}
                          <div className="mb-3">
                            <span className="inline-block rounded-full bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-1.5 text-xs font-bold text-purple-700 uppercase tracking-wide">
                              {c.type.charAt(0).toUpperCase() + c.type.slice(1)}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="text-xl md:text-2xl font-black text-slate-800 mb-2 line-clamp-2">
                            {c.title}
                          </h3>

                          {/* Description */}
                          <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                            {c.description}
                          </p>

                          {/* Info Grid */}
                          <div className="grid grid-cols-2 gap-3 mb-5 text-xs md:text-sm">
                            <div className="flex items-center gap-2 text-slate-700">
                              <Users className="h-4 w-4 text-purple-500 flex-shrink-0" />
                              <span className="font-semibold">{c.grades}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-700">
                              <Clock className="h-4 w-4 text-orange-500 flex-shrink-0" />
                              <span className="font-semibold">{c.duration}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-700">
                              <Zap className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                              <span className="font-semibold">Rs.{c.price}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-700 col-span-2">
                              <MapPin className="h-4 w-4 text-red-500 flex-shrink-0" />
                              <span className="font-semibold">{c.venue}, {c.city}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-700 col-span-2">
                              <Calendar className="h-4 w-4 text-blue-500 flex-shrink-0" />
                              <span className="font-semibold">
                                {new Date(c.date).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </span>
                            </div>
                          </div>

                          {/* Seats Progress */}
                          <div className="mb-6">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">Seats Available</span>
                              <span className="text-sm font-black text-purple-600">
                                {c.seatsAvailable}/{c.seatsTotal}
                              </span>
                            </div>
                            <div className="h-3 rounded-full bg-gradient-to-r from-purple-200 to-pink-200 overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                                style={{
                                  width: `${(c.seatsAvailable / c.seatsTotal) * 100}%`,
                                }}
                                initial={{ width: 0 }}
                                whileInView={{ width: `${(c.seatsAvailable / c.seatsTotal) * 100}%` }}
                                transition={{ delay: 0.2, duration: 1 }}
                              />
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-3 mt-auto">
                            <motion.div className="flex-1" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Link
                                to={`/competitions/${c.slug}`}
                                className="w-full block text-center px-4 py-2 rounded-2xl border-2 border-purple-300 text-purple-700 font-bold hover:bg-purple-50 transition-colors"
                              >
                                Details
                              </Link>
                            </motion.div>
                            <motion.div className="flex-1" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Link
                                to={`/register?event=${c.id}`}
                                className="w-full block text-center px-4 py-2 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold shadow-lg hover:shadow-xl transition-shadow border-b-4 border-purple-700"
                              >
                                Register
                              </Link>
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Competitions;
