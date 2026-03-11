import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown } from 'react-icons/fa'
import siteConfig from '../siteConfig'

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="border-b border-white/10 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
      >
        <span className="font-semibold text-white group-hover:text-[#E67E22] transition-colors">
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className={`flex-shrink-0 w-7 h-7 rounded-full border border-white/20 flex items-center justify-center ${
            open ? 'bg-[#E67E22] border-[#E67E22]' : 'group-hover:border-[#E67E22]/50'
          } transition-colors`}
        >
          <FaChevronDown className={`text-xs ${open ? 'text-white' : 'text-white/60'}`} />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="text-white/70 leading-relaxed pb-5 text-sm">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="bg-[#2C2C2C] py-20 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-[#E67E22] font-bold text-sm uppercase tracking-widest mb-3">
            Respuestas rápidas
          </span>
          <h2 className="font-heading text-5xl lg:text-6xl text-white">
            PREGUNTAS <span className="text-[#C0392B]">FRECUENTES</span>
          </h2>
        </motion.div>

        <div className="bg-[#1A1A1A] rounded-2xl p-6 lg:p-8">
          {siteConfig.faq.map((item, i) => (
            <FAQItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
