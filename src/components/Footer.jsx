import { FaWhatsapp, FaInstagram, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="font-heading text-3xl text-white mb-1">LA CASA DEL</div>
            <div className="font-heading text-3xl text-[#E67E22] mb-4">CHAPISTERO</div>
            <p className="text-white/60 text-sm leading-relaxed">
              Pintura automotriz, chapistería y distribución de productos para talleres en Panamá.
              Calidad y precio que se nota.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href={siteConfig.business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center hover:scale-110 transition-transform"
              >
                <FaWhatsapp />
              </a>
              <a
                href={siteConfig.business.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] flex items-center justify-center hover:scale-110 transition-transform"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading text-xl text-white mb-4">NAVEGACIÓN</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: '#servicios', label: 'Servicios' },
                { href: '#nosotros', label: 'Nosotros' },
                { href: '#galeria', label: 'Galería' },
                { href: '#reseñas', label: 'Reseñas' },
                { href: '#contacto', label: 'Contacto' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/60 hover:text-[#E67E22] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-xl text-white mb-4">CONTACTO</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-white/60">
                <FaMapMarkerAlt className="text-[#E67E22] mt-0.5 flex-shrink-0" />
                <span>{siteConfig.business.address}</span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <FaPhone className="text-[#E67E22] flex-shrink-0" />
                <a href={`tel:${siteConfig.business.phone}`} className="hover:text-[#E67E22] transition-colors">
                  {siteConfig.business.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <FaWhatsapp className="text-[#E67E22] flex-shrink-0" />
                <a href={siteConfig.business.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-[#E67E22] transition-colors">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>© {new Date().getFullYear()} La Casa del Chapistero. Todos los derechos reservados.</span>
          <span>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E67E22] hover:text-[#F39C12] transition-colors font-semibold"
            >
              Axiom Software & AI Solutions
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
