import { motion } from 'framer-motion'
import { FaCheckCircle, FaMapMarkerAlt } from 'react-icons/fa'

const highlights = [
  'Más de 5 años especializados en chapa y pintura',
  'Distribuidor autorizado de SKYCO y marcas líderes',
  'Atención a talleres y clientes particulares',
  'Cobertura en todo el territorio nacional',
  'Presupuesto gratuito sin compromiso',
]

export default function About() {
  return (
    <section id="nosotros" className="bg-[#FAF8F5] py-20 lg:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/maps_photo_1.jpg"
                alt="La Casa del Chapistero — Nuestro local"
                className="w-full h-80 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#8B1A1A]/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-2 text-white bg-[#1A1A1A]/70 backdrop-blur-sm rounded-xl px-4 py-3">
                  <FaMapMarkerAlt className="text-[#E67E22] flex-shrink-0" />
                  <span className="text-sm font-semibold">PH Galerías Plaza Carolina, Panamá</span>
                </div>
              </div>
            </div>

            {/* Floating accent card */}
            <div className="absolute -bottom-6 -right-6 bg-[#C0392B] text-white rounded-2xl p-5 shadow-xl hidden lg:block">
              <div className="font-heading text-4xl">4.8★</div>
              <div className="text-sm text-white/80 mt-1">Calificación<br />en Google</div>
            </div>

            {/* Decorative element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl bg-[#E67E22]/20 -z-10" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-[#C0392B] font-bold text-sm uppercase tracking-widest mb-3">
              ¿Quiénes somos?
            </span>
            <h2 className="font-heading text-5xl lg:text-6xl text-[#1A1A1A] leading-tight mb-6">
              TU TALLER DE<br />
              <span className="text-[#C0392B]">CONFIANZA</span>
              <br />EN PANAMÁ
            </h2>
            <p className="text-[#333333] text-lg leading-relaxed mb-4">
              En <strong>La Casa del Chapistero</strong> combinamos la experiencia de un taller profesional
              con la conveniencia de una tienda especializada. Ofrecemos servicios de pintura automotriz
              y chapistería, además de venta de materiales y herramientas para talleres en todo el país.
            </p>
            <p className="text-[#333333]/80 leading-relaxed mb-8">
              Somos distribuidores autorizados de marcas reconocidas como SKYCO y trabajamos en
              colaboración con Refinish Center Panamá. Nuestro compromiso es la calidad y el precio
              justo en cada servicio.
            </p>

            <ul className="space-y-3 mb-8">
              {highlights.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-start gap-3 text-[#333333]"
                >
                  <FaCheckCircle className="text-[#C0392B] mt-1 flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>

            {/* Brand logos text */}
            <div className="border-t border-[#333333]/10 pt-6">
              <p className="text-[#333333]/60 text-sm uppercase tracking-wide mb-3">
                Distribuidores de:
              </p>
              <div className="flex flex-wrap gap-3">
                {['SKYCO', 'Refinish Center Panamá', 'Plastobond'].map((brand) => (
                  <span
                    key={brand}
                    className="bg-[#1A1A1A] text-white/80 text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
