import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, MessageCircle, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5 },
    }),
  };

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-40 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl" />

      <div className="container relative z-10 py-16">
        <div className="grid gap-12 md:grid-cols-5 mb-12">
          {/* Brand & Mission */}
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h3 className="mb-3 text-2xl font-black">
              Skill<span className="text-gradient">Arena</span>
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Empowering young minds through skill-based competitions and expert-led workshops.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Linkedin, href: "#", label: "LinkedIn" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  className="flex items-center justify-center h-9 w-9 rounded-full bg-white/10 border border-white/20 text-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-orange-600 hover:border-transparent transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-purple-400">Programs</h4>
            <nav className="flex flex-col gap-3 text-sm text-slate-300">
              <Link to="/competitions/spell-bee" className="hover:text-white hover:translate-x-1 transition-all duration-300">Spell Bee</Link>
              <Link to="/competitions/red-light-green-light" className="hover:text-white hover:translate-x-1 transition-all duration-300">Red Light Green Light</Link>
              <Link to="/competitions/junk-to-genius" className="hover:text-white hover:translate-x-1 transition-all duration-300">Junk to Genius</Link>
              <Link to="/workshops" className="hover:text-white hover:translate-x-1 transition-all duration-300">Workshops</Link>
            </nav>
          </motion.div>

          {/* Explore */}
          <motion.div
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-purple-400">Explore</h4>
            <nav className="flex flex-col gap-3 text-sm text-slate-300">
              <Link to="/" className="hover:text-white hover:translate-x-1 transition-all duration-300">Home</Link>
              <Link to="/competitions" className="hover:text-white hover:translate-x-1 transition-all duration-300">Competitions</Link>
              <Link to="/calendar" className="hover:text-white hover:translate-x-1 transition-all duration-300">Event Calendar</Link>
              <Link to="/register" className="hover:text-white hover:translate-x-1 transition-all duration-300">Register</Link>
            </nav>
          </motion.div>

          {/* Contact */}
          <motion.div
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-purple-400">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-slate-300">
              <a href="mailto:info@skillarena.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4 text-orange-500" /> info@skillarena.com
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="h-4 w-4 text-orange-500" /> +91 98765 43210
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-orange-500" /> Multiple Cities, India
              </div>
            </div>
          </motion.div>

          {/* Trust & Safety */}
          <motion.div
            custom={4}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-purple-400">Trust & Safety</h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              All events supervised in verified college venues with transparent, fair evaluation. Your child's safety is our priority.
            </p>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700/50 my-8" />

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-between gap-4 md:flex-row"
        >
          <p className="text-xs text-slate-400">© 2026 SkillArena. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-slate-400">
            <a href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Cookie Policy</a>
          </div>
        </motion.div>
      </div>

      {/* WhatsApp FAB */}
      <motion.a
        href="https://wa.me/919876543210?text=Hi%2C%20I%20have%20a%20query%20about%20SkillArena"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600 text-white shadow-lg hover:shadow-xl"
        aria-label="Chat on WhatsApp"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle className="h-6 w-6" />
      </motion.a>
    </footer>
  );
};

export default Footer;
