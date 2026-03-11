import { motion } from 'framer-motion'
import { FaTag, FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Promo() {
  const { promo } = siteConfig
  return (
    <section className="relative bg-[#8B1A1A] py-20 lg:py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background texture */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover opacity-10"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#8B1A1A] via-[#8B1A1A]/90 to-[#C0392B]/80" />

      {/* Diagonal stripe accent */}
      <div className="absolute top-0 right-0 bottom-0 w-1/3 bg-gradient-to-l from-[#E67E22]/10 to-transparent -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#E67E22] text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5">
            <FaTag />
            Ofertas Especiales
          </div>
          <h2 className="font-heading text-5xl lg:text-7xl text-white leading-tight">
            {promo.title}
            <br />
            <span className="text-[#E67E22]">{promo.subtitle}</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {promo.items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-7 hover:bg-white/15 transition-colors"
            >
              <span className="inline-block bg-[#E67E22] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                {item.tag}
              </span>
              <h3 className="font-heading text-3xl text-white mb-3">{item.title}</h3>
              <p className="text-white/80 leading-relaxed mb-4">{item.description}</p>
              <div className="flex items-center gap-2 text-[#E67E22] font-semibold text-sm">
                <span className="w-2 h-2 rounded-full bg-[#E67E22]" />
                {item.badge}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Promo image row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 gap-4 mb-10"
        >
          <div className="rounded-xl overflow-hidden h-48 shadow-xl">
            <img src="/post_3.jpg" alt="Promo Black Week" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="rounded-xl overflow-hidden h-48 shadow-xl">
            <img src="/post_4.jpg" alt="Promo Black Week" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#E67E22] hover:bg-[#F39C12] text-white px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 hover:shadow-xl hover:shadow-[#E67E22]/30"
          >
            <FaWhatsapp size={20} />
            Consultar Promociones
          </a>
          <p className="text-white/40 text-xs mt-4">{promo.disclaimer}</p>
        </motion.div>
      </div>
    </section>
  )
}
