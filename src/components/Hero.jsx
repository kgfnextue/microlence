import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Package,
  Store,
  BarChart3,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { navigateToSection } from '../navigation';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center overflow-hidden hero-surface pt-24 pb-16"
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-1.5 mb-6"
            >
              <ShieldCheck size={15} className="text-teal-300" />
              <span className="text-slate-200 text-xs sm:text-sm font-medium">
                Automotive aftermarket technology
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold font-heading text-white leading-[1.12] tracking-tight mb-6"
            >
              Move your automotive business{' '}
              <span className="gradient-text-hero">forward.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-xl"
            >
              Connected software for distributors, manufacturers, dealers, and service
              networks. Simplify operations, empower sales teams, and build stronger
              customer relationships.
            </motion.p>

            {/* Key value points */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-slate-300 mb-9"
            >
              {[
                'Connected operations',
                'Clearer decisions',
                'Better experiences',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-300 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <button
                type="button"
                onClick={() => navigateToSection('#contact')}
                className="btn-primary text-sm sm:text-base"
              >
                Schedule a Free Demo <ArrowRight size={18} />
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('#products')}
                className="btn-outline-light text-sm sm:text-base"
              >
                Explore Products
              </button>
            </motion.div>

          </div>

          {/* Right - Platform Overview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="lg:col-span-6 relative min-w-0"
          >
            <div className="relative bg-slate-900/90 backdrop-blur-xl border border-white/15 rounded-2xl p-3 sm:p-6 shadow-2xl">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                </div>
                <span className="text-[11px] text-slate-400">Connected Operations</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3.5">
                {[
                  { title: 'Distribution', desc: 'Orders, inventory, billing, and routes', icon: <Package size={18} /> },
                  { title: 'Sales Network', desc: 'Field activity and dealer engagement', icon: <Store size={18} /> },
                  { title: 'Executive Insights', desc: 'Operational reports and dashboards', icon: <BarChart3 size={18} /> },
                  { title: 'Field Operations', desc: 'Visit, delivery, and location workflows', icon: <MapPin size={18} /> },
                ].map((item) => (
                  <div key={item.title} className="bg-white/[0.04] border border-white/10 rounded-xl p-4">
                    <div className="text-teal-300 mb-3">{item.icon}</div>
                    <div className="text-sm font-bold text-white mb-1">{item.title}</div>
                    <div className="text-xs text-slate-400 leading-relaxed">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
