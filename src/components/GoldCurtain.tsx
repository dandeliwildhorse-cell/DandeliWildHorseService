import { AnimatePresence, motion } from 'framer-motion';

interface GoldCurtainProps {
  active: boolean;
  label?: string;
}

export function GoldCurtain({ active, label = 'DANDELI WILD HORSE' }: GoldCurtainProps) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          className="pointer-events-none fixed inset-0 z-[110] flex items-center justify-center bg-[#0B0F0E]"
        >
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#D4A857] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#D4A857] to-transparent" />
          <div className="flex flex-col items-center gap-3">
            <span className="text-[11px] uppercase tracking-[0.36em] text-[#D4A857]">
              {label}
            </span>
            <span className="h-[1px] w-24 bg-[#D4A857]/60" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
