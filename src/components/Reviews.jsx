import { motion } from 'framer-motion'
import { FaStar, FaGoogle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

function StarRating({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <FaStar key={i} className="text-[#F39C12] text-sm" />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reseñas" className="bg-[#1A1A1A] py-20 lg:py-28 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#C0392B]/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-14 gap-6"
        >
          <div>
            <span className="inline-block text-[#E67E22] font-bold text-sm uppercase tracking-widest mb-3">
              Lo que dicen nuestros clientes
            </span>
            <h2 className="font-heading text-5xl lg:text-6xl text-white">
              RESEÑAS & <span className="text-[#C0392B]">TESTIMONIOS</span>
            </h2>
          </div>
          <div className="flex items-center gap-4 bg-[#2C2C2C] rounded-2xl px-6 py-4">
            <FaGoogle className="text-[#E67E22] text-3xl" />
            <div>
              <div className="font-heading text-4xl text-[#F39C12]">{siteConfig.business.googleRating}</div>
              <StarRating />
              <div className="text-white/50 text-xs mt-1">{siteConfig.business.googleReviewCount} reseñas</div>
            </div>
          </div>
        </motion.div>

        {/* Review cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#2C2C2C] rounded-2xl p-6 border border-white/5 hover:border-[#C0392B]/30 transition-colors flex flex-col gap-4"
            >
              <StarRating count={review.stars} />
              <p className="text-white/80 leading-relaxed text-sm italic flex-1">
                "{review.text}"
              </p>
              <div className="border-t border-white/10 pt-4">
                <div className="font-semibold text-white text-sm">{review.name}</div>
                <div className="text-white/40 text-xs mt-0.5">{review.badge}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-white/60 text-sm">
            ¿Ya visitaste nuestro taller? Déjanos tu reseña en Google.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
