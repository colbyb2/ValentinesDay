import { useEffect, useState } from 'react';
import Confetti from 'react-confetti';
import { motion } from 'framer-motion';
import useIsMobile from '../hooks/useIsMobile';

export default function Celebration({ onDone }) {
  const [dimensions, setDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleResize = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const timer = setTimeout(onDone, 4000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen px-4"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
    >
      <Confetti
        width={dimensions.width}
        height={dimensions.height}
        numberOfPieces={isMobile ? 150 : 300}
        recycle={false}
        colors={['#FF69B4', '#FFC0CB', '#FF0000', '#FFD700', '#FF1493']}
      />

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 10,
          delay: 0.2,
        }}
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display text-valentine-red text-center leading-relaxed">
          YAY! I knew you'd say yes! ❤️
        </h1>
      </motion.div>

      <motion.p
        className="mt-6 text-xl md:text-2xl text-valentine-hot font-semibold"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        Now let's plan our date... 💕
      </motion.p>

      <motion.div
        className="mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <div className="w-8 h-8 border-4 border-valentine-hot border-t-transparent rounded-full animate-spin" />
      </motion.div>
    </motion.div>
  );
}
