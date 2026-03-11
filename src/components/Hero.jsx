import { motion } from 'framer-motion'
import { FaWhatsapp, FaChevronDown } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80"
          alt="Taller de pintura automotriz"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/60 to-[#1A1A1A]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#8B1A1A]/30 via-transparent to-transparent" />

      {/* Decorative stripe */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#E67E22] via-[#C0392B] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#E67E22]/20 border border-[#E67E22]/40 text-[#E67E22] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#E67E22] animate-pulse" />
            Panamá · Provincia de Panamá
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-heading text-7xl sm:text-8xl lg:text-[10rem] leading-none text-white mb-2"
          >
            LA CASA
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="font-heading text-7xl sm:text-8xl lg:text-[10rem] leading-none text-[#E67E22] mb-6"
          >
            DEL CHAPISTERO
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-white/80 text-lg sm:text-xl max-w-xl mb-10 leading-relaxed"
          >
            Pintura automotriz, chapistería y venta de materiales para talleres.
            Calidad, precio y experiencia que se nota en cada trabajo.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#E67E22] hover:bg-[#F39C12] text-white px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 hover:shadow-xl hover:shadow-[#E67E22]/30 active:scale-95"
            >
              <FaWhatsapp size={22} />
              Escríbenos por WhatsApp
            </a>
            <a
              href="#servicios"
              className="flex items-center justify-center gap-3 border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-full text-lg font-semibold transition-all hover:bg-white/10"
            >
              Ver Servicios
            </a>
          </motion.div>

          {/* Trust mini-bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex items-center gap-6 mt-12 flex-wrap"
          >
            <div className="flex items-center gap-2 text-[#F39C12]">
              <span className="text-2xl font-heading">4.8★</span>
              <span className="text-white/60 text-sm">en Google</span>
            </div>
            <div className="w-px h-6 bg-white/20" />
            <div className="flex items-center gap-2">
              <span className="text-[#E67E22] font-heading text-2xl">+5</span>
              <span className="text-white/60 text-sm">años de experiencia</span>
            </div>
            <div className="w-px h-6 bg-white/20" />
            <div className="flex items-center gap-2">
              <span className="text-[#E67E22] font-heading text-2xl">Nacional</span>
              <span className="text-white/60 text-sm">distribución</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#servicios"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-[#E67E22] transition-colors"
      >
        <FaChevronDown size={24} />
      </motion.a>
    </section>
  )
}
