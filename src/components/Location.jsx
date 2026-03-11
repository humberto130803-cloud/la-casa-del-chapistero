import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaClock, FaInstagram } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="bg-[#FAF8F5] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-[#C0392B] font-bold text-sm uppercase tracking-widest mb-3">
            ¿Dónde estamos?
          </span>
          <h2 className="font-heading text-5xl lg:text-6xl text-[#1A1A1A]">
            UBÍCANOS & <span className="text-[#C0392B]">CONTÁCTANOS</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 rounded-2xl overflow-hidden shadow-xl border-4 border-white"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.6308!2d-79.5125!3d9.0163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMDAnNTguNyJOIDc5wrAzMCc0NS4wIlc!5e0!3m2!1ses!2spa!4v1700000000000!5m2!1ses!2spa"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa La Casa del Chapistero"
            />
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Address */}
            <div className="bg-[#1A1A1A] text-white rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C0392B]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FaMapMarkerAlt className="text-[#C0392B]" />
                </div>
                <div>
                  <div className="font-semibold text-sm uppercase tracking-wide text-white/60 mb-1">Dirección</div>
                  <div className="text-white">{siteConfig.business.address}</div>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-[#1A1A1A] text-white rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E67E22]/20 flex items-center justify-center flex-shrink-0">
                  <FaPhone className="text-[#E67E22]" />
                </div>
                <div>
                  <div className="font-semibold text-sm uppercase tracking-wide text-white/60 mb-1">Teléfono</div>
                  <a href={`tel:${siteConfig.business.phone}`} className="text-white hover:text-[#E67E22] transition-colors font-semibold">
                    {siteConfig.business.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-2xl p-5 transition-colors group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <FaWhatsapp size={20} />
              </div>
              <div>
                <div className="font-semibold text-sm uppercase tracking-wide text-white/80 mb-0.5">WhatsApp</div>
                <div className="font-bold">{siteConfig.business.phone}</div>
              </div>
            </a>

            {/* Hours */}
            <div className="bg-[#1A1A1A] text-white rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C0392B]/20 flex items-center justify-center flex-shrink-0">
                  <FaClock className="text-[#C0392B]" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-sm uppercase tracking-wide text-white/60 mb-3">Horario</div>
                  {siteConfig.hours.map((h) => (
                    <div key={h.day} className="flex justify-between items-center py-1.5 border-b border-white/10 last:border-0 text-sm">
                      <span className="text-white/70">{h.day}</span>
                      <span className="font-semibold text-[#E67E22]">{h.time}</span>
                    </div>
                  ))}
                  <p className="text-white/40 text-xs mt-3 italic">
                    * Horario sujeto a confirmación. Contáctanos para verificar.
                  </p>
                </div>
              </div>
            </div>

            {/* Instagram */}
            <a
              href={siteConfig.business.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white rounded-2xl p-5 transition-all hover:scale-[1.02]"
            >
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <FaInstagram size={20} />
              </div>
              <div>
                <div className="font-semibold text-sm text-white/80 mb-0.5">Instagram</div>
                <div className="font-bold">{siteConfig.business.instagramHandle}</div>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
