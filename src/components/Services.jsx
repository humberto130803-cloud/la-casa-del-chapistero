import { motion } from 'framer-motion'
import { FaCar, FaTools, FaMagnet, FaPaintBrush, FaBoxOpen, FaWrench } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = {
  FaCar: FaCar,
  FaTools: FaTools,
  FaMagnet: FaMagnet,
  FaPaintBrush: FaPaintBrush,
  FaBoxOpen: FaBoxOpen,
  FaWrench: FaWrench,
}

export default function Services() {
  return (
    <section id="servicios" className="bg-[#1A1A1A] py-20 lg:py-28 relative overflow-hidden">
      {/* Background decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#C0392B]/5 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#E67E22]/5 translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[#E67E22] font-bold text-sm uppercase tracking-widest mb-3">
            Lo que hacemos
          </span>
          <h2 className="font-heading text-5xl lg:text-6xl text-white">
            NUESTROS <span className="text-[#C0392B]">SERVICIOS</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto leading-relaxed">
            Desde reparaciones de golpes hasta distribución de materiales para talleres —
            cubrimos todas tus necesidades de chapistería.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-[#2C2C2C] hover:bg-[#8B1A1A] rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#C0392B]/20 border border-white/5 hover:border-[#C0392B]/30 cursor-default"
              >
                <div className="w-14 h-14 rounded-xl bg-[#E67E22]/10 group-hover:bg-white/10 flex items-center justify-center mb-5 transition-colors">
                  {Icon && <Icon className="text-[#E67E22] group-hover:text-white text-2xl transition-colors" />}
                </div>
                <h3 className="font-heading text-2xl text-white mb-3 group-hover:text-white">
                  {service.title}
                </h3>
                <p className="text-white/60 group-hover:text-white/80 leading-relaxed text-sm transition-colors">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-white/60 mb-4">¿No ves lo que necesitas? Contáctanos.</p>
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-[#E67E22] text-[#E67E22] hover:bg-[#E67E22] hover:text-white px-6 py-3 rounded-full font-bold transition-all"
          >
            Consultar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
