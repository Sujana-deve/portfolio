import { motion } from 'framer-motion'
import { EASE } from '../lib/motion'

export default function SectionHeading({ children }) {
  return (
    <h2 className="h2">
      <span className="mask">
        <motion.span
          initial={{ y: '105%' }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {children}
        </motion.span>
      </span>
    </h2>
  )
}