import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Film,
  ArrowLeft,
  Star,
  Check,
  Clapperboard,
  Ghost,
  Heart,
  Laugh,
} from "lucide-react";
import { MOVIE_DATA } from "../data/movies";

// Helper to map genres to Lucide icons dynamically
const getGenreIcon = (genreKey) => {
  switch (genreKey.toLowerCase()) {
    case "action":
      return <Clapperboard size={32} />;
    case "horror":
      return <Ghost size={32} />;
    case "romance":
      return <Heart size={32} />;
    case "comedy":
      return <Laugh size={32} />;
    default:
      return <Film size={32} />;
  }
};

export default function MovieSelector({ onSelect, selected }) {
  const [selectedGenre, setSelectedGenre] = useState(null);

  const handleGenreSelect = (key) => {
    setSelectedGenre(key);
    onSelect(null); // Reset selection when changing genre
  };

  return (
    <div className="w-full mx-auto px-4 py-8 md:py-12">
      {/* Main Header - Only show if no genre selected to reduce clutter */}
      {!selectedGenre && (
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-rose-500 font-display mt-8 mb-12">
            🎥 What are we watching?
          </h3>
          <p className="text-rose-400 text-xl opacity-90">
            Pick a vibe, then pick a flick!
          </p>
        </div>
      )}

      <AnimatePresence mode="wait">
        {!selectedGenre ? (
          /* ---------------- GENRE GRID ---------------- */
          <motion.div
            key="genres"
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            {Object.keys(MOVIE_DATA).map((genreKey, i) => {
              const genre = MOVIE_DATA[genreKey];
              return (
                <motion.button
                  key={genreKey}
                  className="group relative flex flex-col items-center justify-center p-8 h-48 bg-white rounded-[2rem] shadow-xl border-4 border-rose-50 hover:border-rose-300 hover:shadow-rose-200/50 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleGenreSelect(genreKey)}
                >
                  <div className="mb-4 text-rose-400 group-hover:text-rose-600 transition-colors bg-rose-50 p-4 rounded-full group-hover:bg-rose-100">
                    {getGenreIcon(genreKey)}
                  </div>
                  <span className="text-xl font-bold text-gray-700 group-hover:text-rose-600">
                    {genre.label}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        ) : (
          /* ---------------- MOVIE LIST ---------------- */
          <motion.div
            key="movies"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full flex flex-col items-center"
          >
            {/* Header Area with Back Button */}
            <div className="w-full flex flex-col items-center relative mb-12">
              <button
                onClick={() => setSelectedGenre(null)}
                className="flex items-center gap-2 text-rose-400 font-bold hover:text-rose-600 hover:bg-rose-50 px-6 py-3 rounded-full transition-all mb-4 self-center"
              >
                <ArrowLeft size={20} />
                <span>Choose a different vibe</span>
              </button>

              <h4 className="text-3xl md:text-4xl font-bold text-gray-800 flex items-center gap-3 text-center">
                <span className="text-4xl">
                  {MOVIE_DATA[selectedGenre].emoji}
                </span>
                <span>Top picks for {MOVIE_DATA[selectedGenre].label}</span>
              </h4>
            </div>

            {/* Movie Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
              {MOVIE_DATA[selectedGenre].movies.map((movie, i) => {
                const isSelected = selected === movie.title;

                return (
                  <motion.div
                    key={movie.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <button
                      onClick={() => onSelect(movie.title)}
                      className={`w-full relative p-6 rounded-2xl border-2 text-left transition-all duration-300 group
                      ${
                        isSelected
                          ? "bg-rose-500 border-rose-600 shadow-xl shadow-rose-500/40 scale-[1.02] z-10"
                          : "bg-white border-rose-100 hover:border-rose-300 hover:shadow-lg hover:-translate-y-1"
                      }
                    `}
                    >
                      <div className="flex justify-between items-center gap-4">
                        {/* Text Section */}
                        <div className="flex-1 min-w-0">
                          {" "}
                          {/* min-w-0 prevents text truncation issues */}
                          <h5
                            className={`font-bold text-lg md:text-xl mb-1 truncate ${
                              isSelected ? "text-white" : "text-gray-800"
                            }`}
                          >
                            {movie.title}
                          </h5>
                          <div
                            className={`flex items-center gap-2 text-sm font-medium ${
                              isSelected
                                ? "text-rose-100"
                                : "text-gray-400 group-hover:text-rose-400"
                            }`}
                          >
                            <Film size={16} />
                            <span>{movie.year}</span>
                          </div>
                        </div>

                        {/* Selection Indicator (Icon) */}
                        <div
                          className={`
        shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-sm
        ${
          isSelected
            ? "bg-white text-rose-500"
            : "bg-rose-50 text-gray-300 group-hover:bg-rose-100 group-hover:text-rose-500"
        }
      `}
                        >
                          {isSelected ? (
                            <Check size={22} strokeWidth={3} />
                          ) : (
                            <Star size={18} />
                          )}
                        </div>
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
