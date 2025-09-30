import { motion } from 'framer-motion'

export const MotionCard: React.FC<React.PropsWithChildren<{ className?: string }>> = ({ children, className }) => (
  <motion.div
    initial={{ y: 8, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
    className={`card ${className ?? ''}`}
  >
    {children}
  </motion.div>
)

export const SectionHeader: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="mb-6">
    <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
    {subtitle ? <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p> : null}
  </div>
)


