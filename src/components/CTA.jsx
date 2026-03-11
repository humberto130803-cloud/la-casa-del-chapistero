import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-24 lg:py-32 overflow-hidden isolate text-center"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 -z-20">
        <img
          src="https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1A1A1A] via-[#8B1A1A]/90 to-[#1A1A1A]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block bg-[#E67E22]/20 border border-[#E67E22]/40 text-[#E67E22] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            Cotización Gratuita
          </div>
          <h2 className="font-heading text-6xl lg:text-8xl text-white mb-4 leading-none">
            ¿LISTO PARA<br />
            <span className="text-[#E67E22]">REPARAR TU AUTO?</span>
          </h2>
          <p className="text-white/70 text-lg lg:text-xl mb-10 leading-relaxed max-w-2xl mx-auto">
            Escríbenos por WhatsApp, envía fotos del daño y recibe tu presupuesto
            sin costo ni compromiso. Respondemos rápido.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366] hover:bg-[#20BA5A] text-white px-10 py-5 rounded-full text-xl font-bold transition-all hover:scale-105 hover:shadow-2xl hover:shadow-[#25D366]/30 active:scale-95 w-full sm:w-auto justify-center"
            >
              <FaWhatsapp size={24} />
              Escríbenos por WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.business.phone}`}
              className="flex items-center gap-3 border-2 border-white/40 hover:border-white text-white px-8 py-5 rounded-full text-lg font-semibold transition-all hover:bg-white/10 w-full sm:w-auto justify-center"
            >
              <FaPhone />
              {siteConfig.business.phone}
            </a>
          </div>

          <p className="text-white/40 text-sm mt-8">
            También puedes visitar nuestro local en {siteConfig.business.address}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
