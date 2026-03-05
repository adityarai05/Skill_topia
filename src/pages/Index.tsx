import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useRegistration } from "@/contexts/RegistrationContext";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  GraduationCap,
  Users,
  Award,
  ShieldCheck,
  BookOpen,
  Puzzle,
  PenTool,
  Calculator,
  ClipboardList,
  MousePointerClick,
  Trophy,
  CheckCircle,
  Eye,
  Star,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
  Hearts,
} from "lucide-react";
import { testimonials, faqs } from "@/data/events";
import "@/components/LandingPage.css";

const fade = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const programs = [
  { icon: BookOpen, title: "Just A Minute (JAM)", desc: "Speak with confidence — 1 minute topics", link: "/competitions/just-a-minute-jam" },
  { icon: Calculator, title: "Red Light Green Light", desc: "Math Race — fun mental calculations", link: "/competitions/red-light-green-light" },
  { icon: Puzzle, title: "Spell Bee", desc: "Word power & spelling rounds", link: "/competitions/spell-bee" },
  { icon: PenTool, title: "Junk to Genius", desc: "Creative innovation from recycled materials", link: "/competitions/junk-to-genius" },
];

const highlights = [
  { icon: GraduationCap, text: "Conducted in reputed colleges" },
  { icon: Users, text: "Max 20 students per batch" },
  { icon: Award, text: "Skill-based evaluation" },
  { icon: ShieldCheck, text: "Safe & supervised rounds" },
  { icon: Trophy, text: "Certificates for all participants" },
];

const steps = [
  { icon: ClipboardList, title: "Register Online", desc: "Fill a simple form with student details" },
  { icon: MousePointerClick, title: "Choose Event", desc: "Pick a competition or workshop" },
  { icon: Users, title: "Participate", desc: "Attend structured rounds at a college venue" },
  { icon: Award, title: "Get Certified", desc: "Receive scorecard, certificate & feedback" },
];

const Index = () => {
  const { user } = useRegistration();
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section - Split Layout */}
      <section className="section-bg-gradient min-h-screen relative overflow-hidden py-20 md:py-32 pattern-overlay">
        {/* Decorative blobs */}
        <div className="blob-1 -top-20 -right-20 floating-slow" />
        <div className="blob-2 top-1/2 -left-32 floating-slow" style={{ animationDelay: '1s' }} />
        <div className="blob-3 bottom-0 right-1/3 floating-slow" style={{ animationDelay: '2s' }} />
        
        <div className="container relative z-10">
          {/* Welcome badge */}
          {user && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-100 to-orange-100 px-6 py-3 border border-purple-200/50 backdrop-blur-sm"
            >
              <span className="text-lg">👋</span>
              <p className="text-sm font-semibold text-purple-900">
                Welcome back, <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-orange-600">{user.name}</span>!
              </p>
            </motion.div>
          )}

          {/* Split Layout */}
          <div className="hero-split">
            {/* Left: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-20"
            >
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-slate-900 leading-tight mb-6">
                Discover <br />Your <span className="bg-gradient-to-r from-purple-600 via-purple-500 to-orange-600 bg-clip-text text-transparent">Potential</span>
              </h1>

              <p className="text-xl md:text-2xl text-slate-700 mb-8 leading-relaxed font-medium">
                Unlock your child's talent through skill-based competitions and expert-led workshops in a safe, inspiring environment.
              </p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="flex flex-wrap gap-4 mb-8"
              >
                {user ? (
                  <>
                    <Button size="lg" className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105" asChild>
                      <Link to="/dashboard">My Dashboard</Link>
                    </Button>
                    <Button size="lg" className="bg-white border-2 border-purple-300 text-purple-700 px-8 rounded-xl font-semibold hover:bg-purple-50 hover:shadow-lg transition-all duration-300 hover:border-purple-400" asChild>
                      <Link to="/competitions">Browse Events</Link>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button size="lg" className="bg-gradient-to-r from-purple-600 to-orange-600 text-white px-10 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105" asChild>
                      <Link to="/auth">Get Started Free</Link>
                    </Button>
                    <Button size="lg" className="bg-white/80 border-2 border-slate-200 text-slate-700 px-8 rounded-xl font-semibold backdrop-blur-sm hover:bg-white hover:shadow-lg transition-all duration-300" asChild>
                      <Link to="/competitions">Explore Programs</Link>
                    </Button>
                  </>
                )}
              </motion.div>

              {/* Trust Line */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex items-center gap-2 text-slate-600 font-medium"
              >
                <ShieldCheck className="w-5 h-5 text-green-600 flex-shrink-0" />
                Trusted by 10,000+ students and parents
              </motion.div>
            </motion.div>

            {/* Right: Illustration Area */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-20 hidden md:block h-[500px]"
            >
              <div className="hero-image-container h-full">
                <img 
                  src="/homepage.jpg" 
                  alt="Teacher and students learning together" 
                />
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/15 to-orange-600/10"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights with Curved Divider */}
      <svg className="curved-divider w-full" viewBox="0 0 1440 100" preserveAspectRatio="none">
        <path d="M 0,50 Q 360,0 720,50 T 1440,50 L 1440,100 L 0,100 Z" fill="#F8F6F2" />
      </svg>

      <section className="section-bg-cream py-16 pattern-overlay">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-6">
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fade}
                className="flex flex-col items-center text-center p-4 rounded-xl hover:bg-white/60 transition-all duration-300"
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-purple-100 to-orange-100 mb-3 shadow-sm">
                  <h.icon className="h-6 w-6 text-purple-600" />
                </div>
                <p className="text-xs md:text-sm font-semibold text-slate-800">{h.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Skill Arena Section */}
      <section className="section-bg-soft-teal py-24 pattern-overlay">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center relative z-10"
          >
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-4">
              Why <span className="bg-gradient-to-r from-purple-600 to-orange-600 bg-clip-text text-transparent">Skill Arena?</span>
            </h2>
            <p className="text-xl text-slate-700 max-w-2xl mx-auto font-medium">
              We design transformative experiences that help young learners discover and develop their unique talents
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {[
              { icon: Target, title: "Skill-Based Competitions", desc: "Rigorous, fair evaluation that rewards true skill and effort", color: "from-purple-600 to-purple-500" },
              { icon: TrendingUp, title: "Expert-Led Workshops", desc: "Learn from experienced educators in a structured environment", color: "from-teal-600 to-teal-500" },
              { icon: Eye, title: "Student Dashboard Tracking", desc: "Real-time progress monitoring and detailed performance analytics", color: "from-orange-600 to-orange-500" },
              { icon: Trophy, title: "Certificates & Recognition", desc: "Recognized credentials that build confidence and portfolio", color: "from-blue-600 to-blue-500" }
            ].map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fade}
              >
                <div className="feature-block h-full group">
                  <div className={`feature-icon-circle bg-gradient-to-br ${item.color} text-white`}>
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Illustration Strip 1 */}
      <div className="illustration-strip">
        <div className="illustration-icon">📚</div>
        <div className="illustration-icon">👨‍🎓</div>
        <div className="illustration-icon">💡</div>
        <div className="illustration-icon">🎯</div>
        <div className="illustration-icon">✨</div>
      </div>

      {/* Featured Programs */}
      <section className="section-bg-cream py-24 pattern-overlay">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center relative z-10"
          >
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-4">
              Featured <span className="bg-gradient-to-r from-purple-600 to-orange-600 bg-clip-text text-transparent">Programs</span>
            </h2>
            <p className="text-xl text-slate-700 max-w-2xl mx-auto font-medium">
              Premium skill-building experiences designed for every learner
            </p>
          </motion.div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 relative z-10">
            {programs.map((p, i) => {
              const gradients = [
                { gradient: 'from-purple-600 to-pink-500', bg: 'bg-purple-50', border: 'border-purple-200', accent: 'text-purple-700' },
                { gradient: 'from-blue-600 to-cyan-500', bg: 'bg-blue-50', border: 'border-blue-200', accent: 'text-blue-700' },
                { gradient: 'from-orange-600 to-yellow-500', bg: 'bg-orange-50', border: 'border-orange-200', accent: 'text-orange-700' },
                { gradient: 'from-indigo-600 to-purple-500', bg: 'bg-indigo-50', border: 'border-indigo-200', accent: 'text-indigo-700' }
              ];
              const grd = gradients[i % gradients.length];
              
              return (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fade}
                  className="group h-full"
                >
                  <Link to={p.link} className="block h-full no-underline">
                    <motion.div
                      whileHover={{ y: -12 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="h-full cursor-pointer"
                    >
                      <div className={`h-full rounded-3xl overflow-hidden bg-gradient-to-br ${grd.gradient} p-0.5 shadow-lg hover:shadow-2xl transition-all duration-300`}>
                        <div className={`flex flex-col items-center justify-start h-full rounded-3xl p-8 relative ${grd.bg} bg-gradient-to-br from-white to-slate-50`}>
                          {/* Decorative top accent */}
                          <div className="absolute -top-1 -right-1 w-20 h-20 bg-gradient-to-br opacity-10 rounded-full pointer-events-none"></div>
                          
                          {/* Icon Circle */}
                          <div className={`feature-icon-circle bg-gradient-to-br ${grd.gradient} text-white mb-6 ring-4 ring-white shadow-lg`}>
                            <p.icon className="w-8 h-8" />
                          </div>

                          {/* Title */}
                          <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3 text-center leading-tight">{p.title}</h3>

                          {/* Description */}
                          <p className={`${grd.accent} text-sm font-semibold leading-relaxed text-center mb-4 flex-grow`}>
                            {p.desc}
                          </p>

                          {/* CTA Arrow */}
                          <motion.div
                            initial={{ opacity: 0.7, x: 0 }}
                            whileHover={{ opacity: 1, x: 4 }}
                            className={`text-sm font-bold ${grd.accent} inline-flex items-center gap-2 transition-all duration-300 hover:gap-3`}
                          >
                            Explore <span className="text-lg">→</span>
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-bg-soft-purple py-24 pattern-overlay">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center relative z-10"
          >
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-4">
              How It <span className="bg-gradient-to-r from-purple-600 to-orange-600 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-xl text-slate-700 max-w-2xl mx-auto font-medium">
              Four simple steps to unlock your child's potential
            </p>
          </motion.div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 relative z-10">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fade}
              >
                <div className="step-card">
                  <div className="step-number">{i + 1}</div>
                  <div className="mb-4 inline-flex p-3 rounded-lg bg-gradient-to-br from-purple-100 to-orange-50">
                    <s.icon className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Illustration Strip 2 */}
      <div className="illustration-strip">
        <div className="illustration-icon">🎓</div>
        <div className="illustration-icon">🌟</div>
        <div className="illustration-icon">📊</div>
        <div className="illustration-icon">🎉</div>
        <div className="illustration-icon">🏅</div>
      </div>

      {/* Visual Band Section */}
      <section className="visual-band bg-gradient-to-r from-purple-600 via-purple-500 to-orange-600 animated-gradient">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="blob-1 top-0 -left-20 opacity-30" />
          <div className="blob-2 bottom-0 -right-20 opacity-30" />
        </div>
        
        <div className="visual-band-content">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-4"
          >
            Building Confident, <br />Skilled Young Achievers
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            At Skill Arena, we believe every child has unique talents waiting to be discovered. Our programs nurture confidence, build real skills, and inspire young minds to achieve their dreams in a safe, supportive environment.
          </motion.p>
        </div>
      </section>

      {/* For Parents Section */}
      <section className="section-bg-gradient py-24 pattern-overlay">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Left: Illustration/Image Area */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex items-center justify-center"
            >
              <div className="relative w-full h-full max-w-md">
                <div className="parent-image-container h-[450px]">
                  <img 
                    src="/parent_home.jpg" 
                    alt="Parent and child learning together"
                  />
                </div>
              </div>
            </motion.div>

            {/* Right: Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-6">
                Designed for <span className="bg-gradient-to-r from-purple-600 to-orange-600 bg-clip-text text-transparent">Student Growth</span>
              </h2>
              
              <p className="text-lg text-slate-700 mb-8 leading-relaxed font-medium">
                We create a supportive ecosystem where students shine and parents stay informed every step of the journey.
              </p>

              <div className="space-y-4">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Safe & Structured Environment",
                    desc: "All events held in accredited institutions with trained supervisors and strict safety protocols"
                  },
                  {
                    icon: Target,
                    title: "Age-Appropriate Challenges",
                    desc: "Programs thoughtfully designed for each grade level and learning style"
                  },
                  {
                    icon: Eye,
                    title: "Transparent Registration System",
                    desc: "Clear information about programs, schedules, evaluation criteria, and instructor credentials"
                  },
                  {
                    icon: TrendingUp,
                    title: "Real-Time Progress Tracking",
                    desc: "Dashboard access to performance metrics, feedback, and growth indicators"
                  }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4 p-4 rounded-xl bg-white/70 border-2 border-white/60 backdrop-blur-sm hover:bg-white hover:shadow-lg transition-all duration-300 group"
                  >
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-purple-100 to-orange-100 group-hover:from-purple-200 group-hover:to-orange-200 transition-colors duration-300">
                        <item.icon className="h-6 w-6 text-purple-600" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Illustration Strip 3 */}
      <div className="illustration-strip">
        <div className="illustration-icon">✏️</div>
        <div className="illustration-icon">💭</div>
        <div className="illustration-icon">🎨</div>
        <div className="illustration-icon">🧮</div>
        <div className="illustration-icon">📚</div>
      </div>

      {/* Safety & Trust */}
      <section className="section-bg-cream py-24 pattern-overlay">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center relative z-10"
          >
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-4">
              Safety & <span className="bg-gradient-to-r from-purple-600 to-orange-600 bg-clip-text text-transparent">Trust</span>
            </h2>
            <p className="text-xl text-slate-700 max-w-2xl mx-auto font-medium">
              Your child's safety and learning are our core commitment
            </p>
          </motion.div>
          
          <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-3 relative z-10">
            {[
              { icon: ShieldCheck, title: "Supervised Rounds", desc: "All rounds conducted under trained supervisors in verified college venues with safety protocols." },
              { icon: Eye, title: "Transparent Evaluation", desc: "Fair, rubric-based scoring visible to all participants and parents in real-time." },
              { icon: CheckCircle, title: "Parent Observation", desc: "Parents welcome to observe rounds and evaluation in person for complete transparency." },
            ].map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fade}
              >
                <div className="glass-card p-8 h-full text-center rounded-2xl group">
                  <div className="mb-4 inline-flex p-4 rounded-xl bg-gradient-to-br from-teal-100 to-blue-100 group-hover:from-teal-200 group-hover:to-blue-200 transition-colors duration-300">
                    <item.icon className="h-8 w-8 text-teal-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-bg-soft-teal py-24 pattern-overlay">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center relative z-10"
          >
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-4">
              What Parents & Students <span className="bg-gradient-to-r from-purple-600 to-orange-600 bg-clip-text text-transparent">Say</span>
            </h2>
            <p className="text-xl text-slate-700 max-w-2xl mx-auto font-medium">
              Hear from families transforming their children's confidence and skills
            </p>
          </motion.div>
          
          <div className="grid gap-8 md:grid-cols-3 relative z-10">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fade}
              >
                <div className="glass-card p-8 h-full rounded-2xl border-2 border-white/60 group hover:border-purple-200">
                  <div className="mb-4 flex gap-1">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="h-5 w-5 fill-amber-400 text-amber-400 group-hover:scale-110 transition-transform duration-300" />
                    ))}
                  </div>
                  <p className="mb-6 text-slate-700 italic text-lg leading-relaxed">"{t.text}"</p>
                  <div className="pt-4 border-t border-slate-100/50">
                    <p className="font-bold text-slate-900">{t.name}</p>
                    <p className="text-sm text-slate-600">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-bg-gradient py-24 pattern-overlay">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center relative z-10"
          >
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-4">
              Frequently Asked <span className="bg-gradient-to-r from-purple-600 to-orange-600 bg-clip-text text-transparent">Questions</span>
            </h2>
            <p className="text-xl text-slate-700 max-w-2xl mx-auto font-medium">
              Everything you need to know about Skill Arena programs
            </p>
          </motion.div>
          
          <div className="mx-auto max-w-3xl relative z-10">
            <Accordion type="single" collapsible>
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <AccordionItem value={`faq-${i}`} className="border-b-2 border-slate-200/50 last:border-b-0 mb-4 group">
                    <AccordionTrigger className="text-left text-lg font-bold text-slate-900 hover:text-purple-600 transition-colors py-4 group-hover:bg-white/40 px-4 rounded-lg">
                      <span className="group-hover:text-purple-600 transition-colors">{faq.q}</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-700 pb-4 px-4 text-base leading-relaxed font-medium">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-bg-gradient-overlay relative overflow-hidden py-24 md:py-32">
        {/* Decorative elements */}
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl opacity-30 bg-white/20 floating-slow" />
        <div className="absolute -bottom-32 -left-40 w-96 h-96 rounded-full blur-3xl opacity-25 bg-white/10 floating-slow" style={{ animationDelay: '2s' }} />
        
        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="mb-6 text-5xl md:text-7xl font-black text-white leading-tight">
              Ready to Transform Your Child's Future?
            </h2>
            <p className="mx-auto mb-12 max-w-2xl text-xl text-white/90 leading-relaxed font-medium">
              Join thousands of young learners discovering their talents, building confidence, and achieving their dreams at Skill Arena.
            </p>
            <div className="flex flex-wrap gap-5 justify-center">
              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Button size="lg" className="bg-white text-purple-600 hover:bg-slate-100 px-10 py-6 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300" asChild>
                  <Link to="/auth">Get Started Free</Link>
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Button size="lg" className="bg-white/20 text-white border-3 border-white hover:bg-white/30 px-10 py-6 rounded-xl font-bold text-lg backdrop-blur-sm transition-all duration-300" asChild>
                  <Link to="/competitions">Explore Programs</Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Index;
