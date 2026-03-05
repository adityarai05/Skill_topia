import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  CheckCircle,
  Users,
  MapPin,
  Calendar,
  PenTool,
  Mic2,
  BookOpen,
  Brain,
  Eye,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { workshopDetails, workshops } from "@/data/events";

const workshopThemes: Record<string, { gradient: string; bgColor: string; image: string; icon: React.ReactNode; accentColor: string }> = {
  "creative-writing": {
    gradient: "from-pink-100 to-rose-100",
    bgColor: "bg-gradient-to-br from-pink-50 to-rose-50",
    image: "https://images.unsplash.com/photo-1455390883262-7282860fc7e8?w=400&h=300&fit=crop",
    icon: "✍️",
    accentColor: "text-pink-600",
  },
  "public-speaking": {
    gradient: "from-orange-100 to-yellow-100",
    bgColor: "bg-gradient-to-br from-orange-50 to-yellow-50",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop",
    icon: "🎤",
    accentColor: "text-orange-600",
  },
  "reading-comprehension": {
    gradient: "from-blue-100 to-cyan-100",
    bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
    image: "https://images.unsplash.com/photo-1507842217343-583f7270bfba?w=400&h=300&fit=crop",
    icon: "📚",
    accentColor: "text-blue-600",
  },
  "logic-puzzles": {
    gradient: "from-purple-100 to-indigo-100",
    bgColor: "bg-gradient-to-br from-purple-50 to-indigo-50",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=300&fit=crop",
    icon: "🧩",
    accentColor: "text-purple-600",
  },
};

const getWorkshopTheme = (title: string) => {
  const key = Object.keys(workshopThemes).find((k) =>
    title.toLowerCase().includes(k.split("-").join(" "))
  );
  return workshopThemes[key] || {
    gradient: "from-indigo-100 to-purple-100",
    bgColor: "bg-gradient-to-br from-indigo-50 to-purple-50",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
    icon: "💡",
    accentColor: "text-indigo-600",
  };
};

const Workshops = () => {
  const [expandedWorkshop, setExpandedWorkshop] = useState<string | null>(null);

  const getWorkshopBatches = (workshopId: string) => {
    return workshops.filter((w) => w.id === workshopId);
  };

  const toggleDetails = (workshopId: string) => {
    setExpandedWorkshop(expandedWorkshop === workshopId ? null : workshopId);
  };

  return (
    <>
      {/* Vibrant Header Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500 py-20 md:py-28">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-64 h-64 bg-white rounded-full mix-blend-screen animate-pulse"></div>
          <div className="absolute bottom-10 right-20 w-80 h-80 bg-white rounded-full mix-blend-screen animate-pulse" style={{ animationDelay: "1.5s" }}></div>
        </div>

        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
              🌟 Skill-Building Workshops
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              Hands-on workshops that bring out the best in every student!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content Section - Vibrant Gradient Background */}
      <section className="relative min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-pink-50 py-12 md:py-20">
        {/* Subtle pattern background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" x="30" y="30" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="15" cy="15" r="2" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" className="text-orange-400" />
          </svg>
        </div>

        <div className="container relative z-10">
          {/* Workshop Cards */}
          <div className="space-y-8">
            {workshopDetails.map((workshop, idx) => {
              const batches = getWorkshopBatches(workshop.id);
              const isExpanded = expandedWorkshop === workshop.id;
              const theme = getWorkshopTheme(workshop.title);

              return (
                <motion.div
                  key={workshop.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15, duration: 0.6 }}
                >
                  <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow border-b-4 border-orange-300">
                    {/* Feature Card Layout */}
                    <div className="flex flex-col lg:flex-row gap-6 p-6 md:p-8">
                      {/* Image Section - Left Side */}
                      <motion.div
                        className="w-full lg:w-1/3 flex-shrink-0"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                      >
                        <div className={`relative h-56 lg:h-80 rounded-2xl overflow-hidden bg-gradient-to-br ${theme.gradient} shadow-lg`}>
                          <img
                            src={theme.image}
                            alt={workshop.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                          <div className="absolute top-4 right-4 text-4xl bg-white/95 backdrop-blur p-3 rounded-2xl">
                            {theme.icon}
                          </div>
                        </div>
                      </motion.div>

                      {/* Content Section - Right Side */}
                      <div className="flex-1">
                        {/* Title and Meta */}
                        <div className="mb-6">
                          <h2 className={`text-3xl md:text-4xl font-black ${theme.accentColor} mb-2`}>
                            {workshop.title}
                          </h2>
                          <p className="text-slate-600 font-semibold">
                            {workshop.grades} • {workshop.duration} • Max {workshop.batchSize} per batch • Rs.{workshop.price}
                          </p>
                        </div>

                        {/* Overview - Sticky Note Style */}
                        <motion.div
                          className="mb-6 p-4 md:p-5 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl border-2 border-dashed border-orange-300 relative"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          <div className="absolute -top-3 -right-3 w-8 h-8 bg-orange-200 rounded-full opacity-50"></div>
                          <p className="text-sm md:text-base text-slate-700 leading-relaxed">
                            <strong className="text-orange-700">✨ Overview:</strong> {workshop.description}
                          </p>
                        </motion.div>

                        {/* Batches Section */}
                        <div className="mb-6">
                          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-orange-500" />
                            Upcoming <span className="text-orange-600">Batches</span>
                          </h3>

                          {batches.length > 0 ? (
                            <div className="space-y-3">
                              {batches.map((batch) => (
                                <motion.div
                                  key={batch.id}
                                  initial={{ opacity: 0, y: 10 }}
                                  whileInView={{ opacity: 1, y: 0 }}
                                  className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl border-2 border-orange-200 p-4"
                                >
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                    <div className="flex items-start gap-3">
                                      <Calendar className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                                      <div>
                                        <p className="font-bold text-slate-800 text-sm">Date</p>
                                        <p className="text-sm text-slate-600">
                                          {new Date(batch.date).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                          })}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                      <MapPin className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                                      <div>
                                        <p className="font-bold text-slate-800 text-sm">Location</p>
                                        <p className="text-sm text-slate-600">
                                          {batch.venue}, {batch.city}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                      <Users className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                                      <div>
                                        <p className="font-bold text-slate-800 text-sm">Availability</p>
                                        <p className="text-sm text-slate-600">
                                          <span className="font-bold text-orange-600">{batch.seatsAvailable}</span>/{batch.batchSize} seats
                                        </p>
                                      </div>
                                    </div>
                                  </div>

                                    <p className="text-sm font-semibold text-emerald-700 mb-4">Fee: Rs.{batch.price}</p>

                                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Link
                                      to={`/register?event=${batch.id}`}
                                      className="block w-full text-center px-4 py-3 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-b-4 border-orange-700"
                                    >
                                      Register Now
                                    </Link>
                                  </motion.div>
                                </motion.div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-slate-600 font-semibold">No batches scheduled yet</p>
                          )}
                        </div>

                        {/* Toggle Details Button */}
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <button
                            onClick={() => toggleDetails(workshop.id)}
                            className="w-full sm:w-auto px-6 py-3 bg-white border-2 border-orange-300 rounded-2xl text-orange-700 font-bold hover:bg-orange-50 transition-colors flex items-center justify-center gap-2"
                          >
                            {isExpanded ? (
                              <>
                                <ChevronUp className="h-5 w-5" />
                                Hide Details
                              </>
                            ) : (
                              <>
                                <Eye className="h-5 w-5" />
                                View Details
                              </>
                            )}
                          </button>
                        </motion.div>
                      </div>
                    </div>

                    {/* Expanded Details Section */}
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4 }}
                        className="border-t-2 border-orange-200 p-6 md:p-8 bg-gradient-to-b from-white to-orange-50"
                      >
                        <div className="grid gap-12 lg:grid-cols-2">
                          {/* Steps */}
                          <div>
                            <h3 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-2">
                              📋 Step-by-Step <span className="text-orange-600">Process</span>
                            </h3>
                            <div className="space-y-3">
                              {workshop.steps.map((step, i) => (
                                <motion.div
                                  key={i}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: i * 0.1 }}
                                  className="flex items-start gap-4 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl p-4 border-2 border-orange-200"
                                >
                                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 text-white font-bold text-lg">
                                    {i + 1}
                                  </div>
                                  <span className="text-sm md:text-base text-slate-700 leading-relaxed pt-0.5">{step}</span>
                                </motion.div>
                              ))}
                            </div>
                          </div>

                          {/* Benefits */}
                          <div>
                            <h3 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-2">
                              🎯 What Students <span className="text-orange-600">Will Gain</span>
                            </h3>
                            <div className="space-y-3">
                              {workshop.benefits.map((benefit, i) => (
                                <motion.div
                                  key={i}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: i * 0.1 }}
                                  className="flex items-start gap-3"
                                >
                                  <CheckCircle className="h-6 w-6 text-orange-500 shrink-0 mt-0.5" />
                                  <span className="text-sm md:text-base text-slate-700">{benefit}</span>
                                </motion.div>
                              ))}
                            </div>

                            {workshop.materials && workshop.materials.length > 0 && (
                              <div className="mt-8">
                                <h3 className="text-xl font-black text-slate-800 mb-4 flex items-center gap-2">
                                  📦 Materials <span className="text-orange-600">Required</span>
                                </h3>
                                <div className="space-y-2 bg-blue-50 rounded-2xl border-2 border-blue-200 p-4">
                                  {workshop.materials.map((material, i) => (
                                    <motion.div
                                      key={i}
                                      initial={{ opacity: 0, x: -20 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: i * 0.1 }}
                                      className="flex items-center gap-2 text-sm text-slate-700"
                                    >
                                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                      {material}
                                    </motion.div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default Workshops;
