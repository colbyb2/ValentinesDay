import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react"; // Make sure to npm install lucide-react

export default function Proposal({ onYes }) {
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // The "Yes" button grows aggressively
  const yesScale = 1 + noCount * 0.15;

  // Dynamic text based on persistence
  const getNoText = () => {
    const messages = [
      "No",
      "Are you sure?",
      "Really?",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "You might regret this!",
      "Give it another thought!",
      "Are you absolutely certain?",
      "This could be a mistake!",
      "Have a heart!",
      "Don't be so cold!",
      "Change of heart?",
      "Wouldn't you reconsider?",
      "Is that your final answer?",
      "You're breaking my heart ;(",
    ];
    return messages[Math.min(noCount, messages.length - 1)];
  };

  // Smart runaway logic (keeps button on screen)
  const moveNoButton = () => {
    if (!containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const btnWidth = 100; // approx
    const btnHeight = 50; // approx

    // Calculate safe bounds
    const maxX = containerRect.width - btnWidth;
    const maxY = containerRect.height - btnHeight;

    const newX = Math.random() * (maxX / 2) * (Math.random() > 0.5 ? 1 : -1);
    const newY = Math.random() * (maxY / 2) * (Math.random() > 0.5 ? 1 : -1);

    setNoPos({ x: newX, y: newY });
    setNoCount((prev) => prev + 1);
  };

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-rose-100 via-pink-200 to-rose-100 flex items-center justify-center overflow-hidden p-4">
      {/* Animated Background Hearts (Subtle) */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-rose-300/40"
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 100,
            }}
            animate={{
              y: -100,
              rotate: Math.random() * 360,
            }}
            transition={{
              duration: 10 + Math.random() * 20,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10,
            }}
          >
            <Heart size={20 + Math.random() * 40} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      {/* Main Card Container */}
      <motion.div
        ref={containerRef}
        className="relative z-10 w-full max-w-md bg-white/30 backdrop-blur-md rounded-3xl border border-white/50 shadow-xl p-8 flex flex-col items-center text-center"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Photo Area - Polaroid Style */}
        <motion.div
          className="relative mb-8 bg-white p-4 pb-12 shadow-lg rotate-[-3deg] rounded-sm hover:rotate-0 transition-transform duration-300"
          whileHover={{ scale: 1.05, rotate: 0 }}
        >
          {/* REPLACE SRC WITH YOUR PHOTO */}
          <div className="w-64 h-64 bg-rose-100 overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1000&auto=format&fit=crop"
              alt="Us"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-4 left-0 right-0 text-center font-handwriting text-gray-600 font-bold text-xl transform rotate-[-1deg]">
            Us ❤️
          </div>

          {/* Cute Sticker */}
          <motion.div
            className="absolute -top-4 -right-4 text-rose-500"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart size={40} fill="#f43f5e" />
          </motion.div>
        </motion.div>

        {/* The Question */}
        <h1 className="text-3xl md:text-4xl font-bold text-rose-600 mb-2 drop-shadow-sm">
          Will you be my Valentine?
        </h1>
        <p className="text-rose-400 mb-8 font-medium">
          {noCount > 0 ? "Don't be mean... 🥺" : "I have a question for you..."}
        </p>

        {/* Buttons Area */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-8 w-full">
          {/* YES Button */}
          <motion.button
            className="bg-rose-500 text-white font-bold py-3 px-10 rounded-full shadow-lg border-2 border-rose-600 active:border-0 active:translate-y-1 transition-all z-20 text-lg md:text-xl whitespace-nowrap min-w-[150px]"
            style={{ scale: yesScale }}
            whileHover={{ scale: yesScale * 1.05 }}
            whileTap={{ scale: yesScale * 0.95 }}
            onClick={onYes}
          >
            {noCount === 0 ? "Yes 💘" : "YES!"}
          </motion.button>

          {/* NO Button */}
          <motion.button
            className="bg-white text-rose-500 font-bold py-8 px-15 rounded-full shadow-md border-2 border-rose-200 z-10 text-lg md:text-xl whitespace-nowrap min-w-[150px]"
            animate={{ x: noPos.x, y: noPos.y }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onMouseEnter={moveNoButton}
            onClick={moveNoButton}
          >
            {getNoText()}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
