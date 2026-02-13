import { useEffect, useState } from "react";
import Confetti from "react-confetti";
import { motion } from "framer-motion";
import { Heart } from "lucide-react"; // Ensure lucide-react is installed

export default function Celebration({ onDone }) {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // Handle window resize for Confetti
  useEffect(() => {
    const handleResize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-advance logic
  useEffect(() => {
    const timer = setTimeout(onDone, 5000); // Increased to 5s to enjoy the confetti
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-rose-100 via-pink-200 to-rose-100 flex flex-col items-center justify-center overflow-hidden">
      {/* Full Screen Confetti with specific Valentine colors */}
      <Confetti
        width={windowSize.width}
        height={windowSize.height}
        recycle={true} // Keep raining!
        numberOfPieces={500}
        gravity={0.15}
        colors={[
          "#FF69B4", // Hot Pink
          "#FF1493", // Deep Pink
          "#FF0000", // Red
          "#ffffff", // White
          "#fb7185", // Tailwind Rose-400
        ]}
      />

      <motion.div
        className="z-10 flex flex-col items-center text-center p-8 max-w-2xl"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", duration: 0.8, bounce: 0.5 }}
      >
        {/* Success Title */}
        <motion.h1
          className="text-6xl md:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600 mb-8 drop-shadow-sm"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
        >
          YAY!!!!!
        </motion.h1>

        {/* Cute GIF Placeholder - Replace with a specific GIF URL if you have one */}
        <motion.img
          src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3R6bW13ZmZ3bnR6bW13ZmZ3bnR6bW13ZmZ3bnR6bW13ZmZ3biZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/T86i6yDyOYz7J6dPhf/giphy.gif" // Cute bear hug gif
          alt="Celebration"
          className="rounded-2xl shadow-2xl border-4 border-white w-64 h-64 object-cover mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        />

        {/* Subtext */}
        <motion.p
          className="text-2xl md:text-3xl text-rose-600 font-bold mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          I knew you would say yes! ❤️
        </motion.p>

        {/* Custom "Loading" State */}
        <motion.div
          className="flex items-center gap-3 text-rose-400 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <span>Preparing our date...</span>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
          >
            <Heart className="fill-rose-400 text-rose-400" size={24} />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
