import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Lock, Heart } from "lucide-react";

const CORRECT_CODE = "0414";

export default function PasswordScreen({ onUnlock }) {
  const [code, setCode] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);
  const inputRefs = [useRef(), useRef(), useRef(), useRef()];

  const handleChange = (index, value) => {
    // Only allow digits
    if (value && !/^\d$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setError(false);

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs[index + 1].current.focus();
    }

    // Check if all digits entered
    if (newCode.every((d) => d !== "")) {
      const entered = newCode.join("");
      if (entered === CORRECT_CODE) {
        onUnlock();
      } else {
        setError(true);
        // Shake then clear after a moment
        setTimeout(() => {
          setCode(["", "", "", ""]);
          inputRefs[0].current.focus();
        }, 600);
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-rose-100 via-pink-200 to-rose-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating hearts background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-rose-300/30"
            initial={{
              x:
                Math.random() *
                (typeof window !== "undefined" ? window.innerWidth : 400),
              y:
                (typeof window !== "undefined" ? window.innerHeight : 800) + 50,
            }}
            animate={{ y: -50, rotate: Math.random() * 360 }}
            transition={{
              duration: 12 + Math.random() * 15,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 8,
            }}
          >
            <Heart size={16 + Math.random() * 30} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="relative z-10 w-full max-w-sm bg-white/30 backdrop-blur-md rounded-3xl border border-white/50 shadow-xl p-10 flex flex-col items-center text-center"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Lock Icon */}
        <motion.div
          className="w-20 h-20 bg-rose-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-rose-500/30"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
        >
          <Lock className="text-white" size={36} />
        </motion.div>

        <h1 className="text-3xl font-bold text-rose-600 font-display mb-2">
          Secret Entry
        </h1>
        <p className="text-rose-400 font-medium mb-8">
          Enter the code to continue...
        </p>

        {/* PIN Input */}
        <motion.div
          className="flex gap-4 mb-6"
          animate={error ? { x: [0, -12, 12, -12, 12, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          {code.map((digit, i) => (
            <input
              key={i}
              ref={inputRefs[i]}
              type="tel"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className={`w-16 h-20 text-center text-3xl font-black rounded-2xl border-2 outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm shadow-sm
                ${
                  error
                    ? "border-red-400 text-red-500"
                    : digit
                      ? "border-rose-400 text-rose-600"
                      : "border-rose-200 text-gray-800 focus:border-rose-500 focus:shadow-rose-200/50 focus:shadow-lg"
                }
              `}
              autoFocus={i === 0}
            />
          ))}
        </motion.div>

        {/* Error message */}
        <div className="h-6">
          {error && (
            <motion.p
              className="text-red-400 font-bold text-sm"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Wrong code! Try again...
            </motion.p>
          )}
        </div>

        {/* Hint */}
        <p className="text-rose-300 text-xs mt-4">
          Hint: Ask me for the code 💕
        </p>
      </motion.div>
    </div>
  );
}
