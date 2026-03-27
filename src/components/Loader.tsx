import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ isLoading }: { isLoading: boolean }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          animate={{ opacity: 1, backdropFilter: 'blur(24px)' }}
          exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white/70"
        >
          <div className="relative flex items-center justify-center">
            
            {/* Bars */}
            {[...Array(9)].map((_, i) => (
              <div
                key={`bar-${i}`}
                className="loader absolute"
                style={{ transform: `rotate(${i * 20}deg)` }}
              />
            ))}

            {/* Balls */}
            {[...Array(9)].map((_, i) => (
              <div
                key={`ball-container-${i}`}
                className="loaderA absolute"
                style={{ transform: `rotate(${i * 20}deg)` }}
              >
                <div className={`ball ball${i}`} />
              </div>
            ))}

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}