import { motion, useScroll, useSpring } from 'framer-motion'

/**
 * A hairline of gold at the very top of /feria that fills left to right as the
 * page is scrolled, with a soft glow at its leading edge.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  // A light spring so it glides instead of jumping with each scroll tick.
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#C8A45A]/50 via-[#C8A45A] to-[#F1D48F] shadow-[0_0_8px_rgba(200,164,90,0.75)]"
      style={{ scaleX }}
    />
  )
}
