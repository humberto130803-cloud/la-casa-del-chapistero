import { motion } from 'framer-motion'
import { FaInstagram } from 'react-icons/fa'

const galleryImages = [
  { src: '/post_1.jpg', alt: 'Marcas asociadas — SKYCO' },
  { src: '/post_2.jpg', alt: 'Colaboración con Refinish Center Panamá' },
  { src: '/post_5.jpg', alt: 'Evento con distribuidores' },
  { src: '/post_6.jpg', alt: 'Exhibición Refinish Center Panamá' },
  { src: '/post_7.jpg', alt: 'Accesorios de puller — herramientas especializadas' },
  { src: '/post_8.jpg', alt: 'Colaboración con Refinish Center' },
  { src: '/post_9.jpg', alt: 'Distribuidores Refinish Center' },
  { src: '/post_10.jpg', alt: 'La Casa del Chapistero con Refinish Center' },
]

export default function Gallery() {
  return (
    <section id="galeria" className="bg-[#FAF8F5] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-[#C0392B] font-bold text-sm uppercase tracking-widest mb-3">
            Nuestro trabajo
          </span>
          <h2 className="font-heading text-5xl lg:text-6xl text-[#1A1A1A]">
            GALERÍA & <span className="text-[#C0392B]">COLABORACIONES</span>
          </h2>
          <p className="text-[#333333]/70 mt-4 max-w-lg mx-auto">
            Distribuidores autorizados, eventos de la industria y nuestros productos en acción.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`rounded-xl overflow-hidden shadow-md group cursor-pointer ${
                i === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <div className="relative h-full min-h-[160px]">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  style={{ minHeight: i === 0 ? '320px' : '160px' }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                  <FaInstagram className="text-white text-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <a
            href="https://www.instagram.com/lacasadelchapistero/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white px-7 py-3 rounded-full font-bold hover:scale-105 transition-transform shadow-lg"
          >
            <FaInstagram size={18} />
            Ver más en Instagram @lacasadelchapistero
          </a>
        </motion.div>
      </div>
    </section>
  )
}
