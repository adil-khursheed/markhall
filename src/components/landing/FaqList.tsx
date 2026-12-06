'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useId, useState } from 'react'

export type FaqItem = {
  q: string
  a: string
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function FaqList({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const baseId = useId()
  const reduceMotion = useReducedMotion()

  return (
    <div className="landing-faq-list">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index
        const buttonId = `${baseId}-btn-${index}`
        const panelId = `${baseId}-panel-${index}`

        return (
          <div className="landing-faq-item" data-open={isOpen || undefined} key={faq.q}>
            <button
              aria-controls={panelId}
              aria-expanded={isOpen}
              className="landing-faq-trigger"
              id={buttonId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              type="button"
            >
              <span>{faq.q}</span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  animate={{ height: 'auto', opacity: 1 }}
                  aria-labelledby={buttonId}
                  className="landing-faq-panel"
                  exit={{ height: 0, opacity: 0 }}
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  role="region"
                  transition={
                    reduceMotion
                      ? { duration: 0.01 }
                      : {
                          height: { duration: 0.26, ease: EASE_OUT_EXPO },
                          opacity: { duration: 0.2, ease: 'easeOut' },
                        }
                  }
                >
                  <p>{faq.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
