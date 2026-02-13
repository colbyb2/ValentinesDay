import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOVIE_DATA } from '../data/movies';

const genres = Object.keys(MOVIE_DATA);

export default function MovieSelector({ onSelect, selected }) {
  const [selectedGenre, setSelectedGenre] = useState(null);

  return (
    <div className="max-w-xl mx-auto">
      <AnimatePresence mode="wait">
        {!selectedGenre ? (
          /* Genre selection grid */
          <motion.div
            key="genres"
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -20 }}
          >
            {genres.map((genreKey, i) => {
              const genre = MOVIE_DATA[genreKey];
              return (
                <motion.button
                  key={genreKey}
                  className="p-6 rounded-2xl border-2 border-valentine-pink bg-white shadow-md text-center cursor-pointer hover:bg-valentine-blush transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedGenre(genreKey)}
                >
                  <div className="text-4xl mb-2">{genre.emoji}</div>
                  <div className="text-lg font-bold text-valentine-red">
                    {genre.label}
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        ) : (
          /* Movie suggestions */
          <motion.div
            key="movies"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
          >
            <button
              className="mb-4 text-valentine-hot font-semibold underline cursor-pointer"
              onClick={() => {
                setSelectedGenre(null);
                onSelect(null);
              }}
            >
              ← Back to genres
            </button>

            <h4 className="text-lg font-bold text-valentine-red mb-4 text-center">
              {MOVIE_DATA[selectedGenre].emoji}{' '}
              {MOVIE_DATA[selectedGenre].label} picks:
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {MOVIE_DATA[selectedGenre].movies.map((movie, i) => (
                <motion.button
                  key={movie.title}
                  className={`p-4 rounded-xl border-2 text-left cursor-pointer transition-colors ${
                    selected === movie.title
                      ? 'border-valentine-red bg-valentine-pink shadow-lg'
                      : 'border-valentine-pink bg-white hover:bg-valentine-blush'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onSelect(movie.title)}
                >
                  <p className="font-bold text-valentine-red">{movie.title}</p>
                  <p className="text-sm text-gray-500">({movie.year})</p>
                  {selected === movie.title && (
                    <motion.span
                      className="text-sm text-valentine-red font-semibold"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      ✓ Selected
                    </motion.span>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
