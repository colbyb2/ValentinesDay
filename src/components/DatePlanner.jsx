import { useState } from 'react';
import { motion } from 'framer-motion';
import FoodWheel from './FoodWheel';
import MovieSelector from './MovieSelector';

export default function DatePlanner({ onComplete }) {
  const [food, setFood] = useState(null);
  const [movie, setMovie] = useState(null);

  const handleContinue = () => {
    if (food && movie) onComplete(food, movie);
  };

  return (
    <motion.div
      className="min-h-screen py-8 px-4 max-w-4xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.h2
        className="text-3xl md:text-5xl font-display text-valentine-red text-center mb-2"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      >
        Plan Our Date
      </motion.h2>
      <p className="text-center text-valentine-hot mb-10 text-lg">
        Let fate decide! ✨
      </p>

      {/* Step 1: Food */}
      <section className="mb-16">
        <h3 className="text-2xl font-bold text-valentine-hot mb-6 text-center">
          🍽️ First, what are we eating?
        </h3>
        <FoodWheel onSelect={setFood} selected={food} />
      </section>

      {/* Step 2: Movie - appears after food is picked */}
      {food && (
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 150, damping: 20 }}
        >
          <h3 className="text-2xl font-bold text-valentine-hot mb-6 text-center">
            🎬 Now, pick a movie!
          </h3>
          <MovieSelector onSelect={setMovie} selected={movie} />
        </motion.section>
      )}

      {/* Continue button */}
      {food && movie && (
        <motion.div
          className="text-center pb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        >
          <motion.button
            className="px-10 py-4 bg-valentine-red text-white rounded-full text-xl font-bold shadow-lg cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleContinue}
          >
            See Our Plan! 💝
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
}
