import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { site } from '../config/site'
import { whatsappLink } from '../lib/utils'
import { WhatsAppIcon } from './ui'
import { useI18n } from '../i18n'
import { useOrder } from '../order'

/** Bouton WhatsApp flottant : apparaît après le hero, se discrétise au survol du pied de page. */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false)
  const { t } = useI18n()
  const { count } = useOrder()

  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 200
      setVisible(window.scrollY > window.innerHeight * 0.6 && !nearBottom)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && count === 0 && (
        <motion.a
          href={whatsappLink(t(`Bonjour ${site.name}, `, `Hello ${site.name}, `))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('Nous écrire sur WhatsApp', 'Message us on WhatsApp')}
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-5 right-5 z-40 flex h-14 items-center gap-0 overflow-hidden rounded-full bg-[#1f7a4d] pl-4 pr-4 text-ivory shadow-[0_18px_40px_-12px_rgba(21,21,21,0.55)] ring-1 ring-ivory/15 transition-[gap,padding] duration-500 ease-lux hover:gap-3 hover:pr-6 sm:bottom-8 sm:right-8"
        >
          <WhatsAppIcon className="size-6 shrink-0" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-[15px] transition-[max-width] duration-500 ease-lux group-hover:max-w-[12rem] group-focus-visible:max-w-[12rem]">
            {t('Écrire sur WhatsApp', 'WhatsApp us')}
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
