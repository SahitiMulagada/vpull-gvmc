'use client'

import { ReactNode, forwardRef } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect } from 'react'

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const AnimatedSection = forwardRef<HTMLDivElement, AnimatedSectionProps>(
  function AnimatedSection({ children, className, style }, ref) {
    const controls = useAnimation();
    const [inViewRef, inView] = useInView({
      triggerOnce: true,
      threshold: 0.2,
    });

    useEffect(() => {
      if (inView) {
        controls.start('visible');
      }
    }, [controls, inView]);

    return (
      <motion.div
        ref={(node) => {
          // Combine both refs
          inViewRef(node);
          if (typeof ref === 'function') {
            ref(node);
          } else if (ref) {
            ref.current = node;
          }
        }}
        initial="hidden"
        animate={controls}
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.6,
              ease: [0.4, 0, 0.2, 1],
            },
          },
        }}
        className={className}
        style={style}
      >
        {children}
      </motion.div>
    );
  }
);

export default AnimatedSection;
