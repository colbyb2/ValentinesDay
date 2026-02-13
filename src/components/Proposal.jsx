import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import useIsMobile from '../hooks/useIsMobile';

const NO_MESSAGES = [
  'No',
  'Are you sure?',
  'Really?',
  'Think again!',
  "Last chance!",
  "You're breaking my heart!",
  "I'll cry...",
  'Pretty please?',
];

export default function Proposal({ onYes }) {
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const isMobile = useIsMobile();
  const noBtnRef = useRef(null);

  const yesScale = 1 + noCount * 0.2;
  const yesText =
    noCount === 0 ? 'Yes!' : noCount < 3 ? 'Yes! ❤️' : 'YES PLEASE! 💕';
  const noText = NO_MESSAGES[Math.min(noCount, NO_MESSAGES.length - 1)];

  const moveNoButton = useCallback(() => {
    const padding = 100;
    const maxX = window.innerWidth - padding * 2;
    const maxY = window.innerHeight - padding * 2;
    setNoPos({
      x: Math.random() * maxX - maxX / 2,
      y: Math.random() * maxY - maxY / 2,
    });
    setNoCount((c) => c + 1);
  }, []);

  const handleNoClick = () => {
    setNoCount((c) => c + 1);
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen px-4 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      {/* Floating hearts background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-valentine-pink opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${20 + Math.random() * 40}px`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            ♥
          </motion.div>
        ))}
      </div>

      {/* Couple photo placeholder */}
      <motion.div
        className="w-40 h-40 md:w-52 md:h-52 rounded-full bg-valentine-pink border-4 border-valentine-hot shadow-lg mb-8 flex items-center justify-center overflow-hidden"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-6xl md:text-7xl">💑</span>
      </motion.div>

      {/* Main question */}
      <motion.h1
        className="text-3xl md:text-5xl lg:text-6xl font-display text-valentine-red text-center mb-12 leading-relaxed"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.3 }}
      >
        Will you be my Valentine?
      </motion.h1>

      {/* Buttons */}
      <div className="flex gap-6 items-center relative z-10">
        {/* Yes button */}
        <motion.button
          className="px-8 py-4 bg-valentine-red text-white rounded-full text-xl font-bold shadow-lg cursor-pointer"
          animate={{
            scale: [yesScale, yesScale * 1.08, yesScale],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          whileHover={{ scale: yesScale * 1.15 }}
          whileTap={{ scale: yesScale * 0.95 }}
          onClick={onYes}
        >
          {yesText}
        </motion.button>

        {/* No button */}
        <motion.button
          ref={noBtnRef}
          className="px-6 py-3 bg-valentine-pink text-valentine-red rounded-full text-lg font-bold shadow cursor-pointer"
          animate={{
            x: noPos.x,
            y: noPos.y,
            scale: Math.max(0.5, 1 - noCount * 0.1),
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 20,
          }}
          onHoverStart={!isMobile ? moveNoButton : undefined}
          onClick={isMobile ? handleNoClick : undefined}
          style={{ opacity: Math.max(0.3, 1 - noCount * 0.1) }}
        >
          {noText}
        </motion.button>
      </div>

      {noCount > 0 && (
        <motion.p
          className="mt-6 text-valentine-hot text-lg font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {noCount >= 5
            ? "C'mon, you know you want to! 💗"
            : 'The answer is obviously yes 😉'}
        </motion.p>
      )}
    </motion.div>
  );
}
