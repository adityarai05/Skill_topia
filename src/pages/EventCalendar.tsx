import { Calendar as CalendarIcon, MapPin, Clock, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { competitions, workshops } from "@/data/events";

const allEvents = [
  ...competitions.map((c) => ({
    id: c.id,
    title: c.title,
    date: c.date,
    city: c.city,
    venue: c.venue,
    duration: c.duration,
    type: "Competition" as const,
  })),
  ...workshops.map((w) => ({
    id: w.id,
    title: w.title,
    date: w.date,
    city: w.city,
    venue: w.venue,
    duration: "1.5 hours",
    type: "Workshop" as const,
  })),
].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

// Color schemes for different event types
const eventColorMap: Record<string, { borderColor: string; bgColor: string; dateColor: string; icon: string }> = {
  Competition: {
    borderColor: "border-l-4 border-l-purple-500",
    bgColor: "bg-gradient-to-r from-purple-50 to-pink-50",
    dateColor: "bg-gradient-to-br from-purple-500 to-pink-500 text-white",
    icon: "🎯",
  },
  Workshop: {
    borderColor: "border-l-4 border-l-orange-500",
    bgColor: "bg-gradient-to-r from-orange-50 to-yellow-50",
    dateColor: "bg-gradient-to-br from-orange-500 to-yellow-500 text-white",
    icon: "✨",
  },
};

const EventCalendar = () => {
  const cardVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" },
    }),
  };

  const hoverVariants = {
    hover: {
      x: 8,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  return (
    <>
      {/* Vibrant Header Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 py-20 md:py-28">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-screen animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full mix-blend-screen animate-pulse" style={{ animationDelay: "1s" }}></div>
        </div>

        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
              📅 Event Quest Path
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-xl mx-auto">
              Your adventure awaits! Explore exciting competitions and workshops!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content Section - Vibrant Gradient Background */}
      <section className="relative min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 py-12 md:py-20">
        {/* Subtle pattern background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="quest" x="50" y="50" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1.5" fill="currentColor" />
                <path d="M 20 20 L 50 50 L 20 50 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#quest)" className="text-purple-400" />
          </svg>
        </div>

        <div className="container relative z-10 max-w-2xl">
          {allEvents.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-2xl font-black text-slate-700">No events scheduled yet! 🚀</p>
              <p className="text-slate-600 mt-2">Check back soon for more exciting adventures!</p>
            </motion.div>
          ) : (
            <div className="space-y-6">
              {/* Timeline Container */}
              <div className="relative">
                {/* Central timeline line */}
                <div className="absolute left-20 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-300 via-pink-300 to-orange-300 rounded-full" />

                {/* Event Cards */}
                {allEvents.map((e, i) => {
                  const colorScheme = eventColorMap[e.type];
                  const eventDate = new Date(e.date);
                  const dayOfMonth = eventDate.getDate();
                  const month = eventDate.toLocaleDateString("en", { month: "short" }).toUpperCase();

                  return (
                    <motion.div
                      key={e.id}
                      custom={i}
                      initial="hidden"
                      whileInView="visible"
                      whileHover="hover"
                      viewport={{ once: true }}
                      variants={cardVariants}
                    >
                      <motion.div className="flex gap-6 md:gap-8 ml-2 md:ml-0" variants={hoverVariants}>
                        {/* Date Block - Quest Marker */}
                        <div className="flex-shrink-0 w-40">
                          <div
                            className={`${colorScheme.dateColor} rounded-2xl p-4 text-center font-black shadow-lg hover:shadow-xl transition-shadow relative`}
                          >
                            {/* Timeline dot */}
                            <div className="absolute -right-11 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border-4 border-gradient-to-r rounded-full shadow-md ring-4 ring-purple-200" />

                            <div className="text-3xl mb-1">{colorScheme.icon}</div>
                            <div className="text-4xl leading-none mb-1">{dayOfMonth}</div>
                            <div className="text-sm tracking-widest font-bold">{month}</div>
                            <div className="text-[0.65rem] mt-2 opacity-90">{e.type}</div>
                          </div>
                        </div>

                        {/* Event Details Card */}
                        <div className={`flex-1 ${colorScheme.bgColor} rounded-3xl p-6 shadow-lg hover:shadow-xl transition-shadow border-l-4 ${colorScheme.borderColor} bg-white border-b-4 border-b-gray-200`}>
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                            <div className="flex-1">
                              <h3 className="text-xl md:text-2xl font-black text-slate-800 mb-2 line-clamp-2">
                                {e.title}
                              </h3>

                              {/* Event Info Grid */}
                              <div className="space-y-2 text-sm">
                                <div className="flex items-center gap-2 text-slate-700">
                                  <MapPin className="h-4 w-4 text-red-500 flex-shrink-0" />
                                  <span className="font-semibold">{e.venue}, {e.city}</span>
                                </div>
                                <div className="flex items-center gap-2 text-slate-700">
                                  <Clock className="h-4 w-4 text-blue-500 flex-shrink-0" />
                                  <span className="font-semibold">{e.duration}</span>
                                </div>
                              </div>
                            </div>

                            {/* Register Button */}
                            <motion.div
                              className="flex-shrink-0 w-full sm:w-auto"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Link
                                to={`/register?event=${e.id}`}
                                className={`block text-center px-6 py-3 rounded-2xl font-bold text-white transition-shadow shadow-lg hover:shadow-xl border-b-4 ${
                                  e.type === "Competition"
                                    ? "bg-gradient-to-r from-purple-500 to-pink-500 border-b-purple-700"
                                    : "bg-gradient-to-r from-orange-500 to-yellow-500 border-b-orange-700"
                                }`}
                              >
                                Register
                              </Link>
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default EventCalendar;
