import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FoodWheel from "./FoodWheel";
import MovieSelector from "./MovieSelector";

export default function DatePlanner({ onComplete }) {
  const [food, setFood] = useState(null);
  const [movie, setMovie] = useState(null);

  // Refs for auto-scrolling
  const movieSectionRef = useRef(null);
  const finishButtonRef = useRef(null);

  // Auto-scroll logic
  useEffect(() => {
    if (food && movieSectionRef.current) {
      setTimeout(() => {
        movieSectionRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 500);
    }
  }, [food]);

  useEffect(() => {
    if (movie && finishButtonRef.current) {
      setTimeout(() => {
        finishButtonRef.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 300);
    }
  }, [movie]);

  return (
    <div className="w-full bg-gradient-to-br from-rose-100 via-pink-200 to-rose-100">
      {/* ---------------------------------------------------- */}
      {/* SECTION 1: FOOD WHEEL (FULL SCREEN HERO)             */}
      {/* ---------------------------------------------------- */}
      <motion.section
        className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold text-rose-500 font-display drop-shadow-sm mb-4">
            Step 1
          </h2>
          <p className="text-rose-400 text-2xl font-medium">
            Let fate decide our dinner! 🎲
          </p>
        </div>

        {/* This div ensures the wheel stays centered */}
        <div className="w-full max-w-4xl flex justify-center">
          <FoodWheel onSelect={setFood} />
        </div>

        {/* Helper text to scroll if they get stuck, hides after selection */}
        {!food && (
          <motion.div
            className="absolute bottom-10 text-rose-400 opacity-60 animate-bounce"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            ↓
          </motion.div>
        )}
      </motion.section>

      {/* ---------------------------------------------------- */}
      {/* SECTION 2: MOVIE SELECTOR (APPEARS BELOW)            */}
      {/* ---------------------------------------------------- */}
      <AnimatePresence>
        {food && (
          <motion.section
            ref={movieSectionRef}
            className="min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Added max-w-7xl to give the movie grid room to be wide */}
            <div className="w-full max-w-7xl">
              {/* Glass Card - Added flex flex-col items-center to FORCE centering */}
              <div className="bg-white/40 backdrop-blur-xl rounded-[3rem] border border-white/50 shadow-2xl p-8 md:p-20 flex flex-col items-center">
                {/* Header text with much more vertical spacing */}
                <div className="text-center mb-16 space-y-4">
                  <h2 className="text-5xl md:text-6xl font-bold text-rose-500 font-display drop-shadow-sm">
                    Step 2
                  </h2>
                  <p className="text-rose-400 text-xl md:text-2xl font-medium">
                    We are eating{" "}
                    <span className="text-rose-600 font-bold underline decoration-rose-300 decoration-wavy underline-offset-4">
                      {food}
                    </span>
                    ... now what are we watching? 🍿
                  </p>
                </div>

                {/* Movie Selector Container - ensured full width so mx-auto inside works */}
                <div className="w-full">
                  <MovieSelector onSelect={setMovie} selected={movie} />
                </div>
              </div>

              {/* FINISH BUTTON AREA */}
              {movie && (
                <motion.div
                  ref={finishButtonRef}
                  className="flex justify-center mt-16 pb-20"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <button
                    onClick={() => onComplete(food, movie)}
                    className="group relative px-16 py-6 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-full text-2xl font-black shadow-2xl shadow-rose-500/40 hover:shadow-rose-500/60 transition-all transform hover:-translate-y-1 active:translate-y-1"
                  >
                    <span className="flex items-center gap-3 relative z-10">
                      Lock it in! 💘
                    </span>
                    <div className="absolute inset-0 rounded-full bg-white/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </motion.div>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
