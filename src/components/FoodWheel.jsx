import { useState } from "react";
import { motion, useAnimate } from "framer-motion";
import { ArrowDown, Utensils } from "lucide-react";

const COLORS = [
  "#ef4444", // Red 500
  "#f97316", // Orange 500
  "#f59e0b", // Amber 500
  "#84cc16", // Lime 500
  "#06b6d4", // Cyan 500
  "#d946ef", // Fuchsia 500
];

const FOODS = [
  { label: "Japanese", emoji: "🍣" },
  { label: "Peruvian", emoji: "🥘" },
  { label: "Pizza", emoji: "🍕" },
  { label: "Tacos", emoji: "🌮" },
  { label: "Dessert", emoji: "🍰" },
  { label: "Surprise", emoji: "🎲" },
];

export default function FoodWheel({ onSelect }) {
  const [scope, animate] = useAnimate();
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState(null);

  const spin = async () => {
    if (spinning) return;
    setSpinning(true);
    setWinner(null);
    onSelect(null);

    const sliceAngle = 360 / FOODS.length;
    const randomSlice = Math.floor(Math.random() * FOODS.length);
    const centerAngle = randomSlice * sliceAngle + sliceAngle / 2;

    // Add extra spins and calculate target
    const extraSpins = 360 * 5;
    const targetRotation =
      rotation + extraSpins + (360 - centerAngle + (rotation % 360));

    setRotation(targetRotation);

    await animate(
      scope.current,
      { rotate: targetRotation },
      {
        duration: 4,
        ease: [0.15, 0.5, 0.3, 1],
      },
    );

    setSpinning(false);
    setWinner(FOODS[randomSlice]);
    onSelect(FOODS[randomSlice].label);
  };

  const createSlicePath = (index, total) => {
    const startAngle = (index * 360) / total;
    const endAngle = ((index + 1) * 360) / total;
    const x1 = 50 + 50 * Math.cos((startAngle - 90) * (Math.PI / 180));
    const y1 = 50 + 50 * Math.sin((startAngle - 90) * (Math.PI / 180));
    const x2 = 50 + 50 * Math.cos((endAngle - 90) * (Math.PI / 180));
    const y2 = 50 + 50 * Math.sin((endAngle - 90) * (Math.PI / 180));
    return `M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`;
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 w-full max-w-4xl mx-auto">
      {/* Title / Header Area - If you have a header above, this margin helps */}
      <div className="mb-8 text-center space-y-2">
        <h2 className="text-3xl md:text-4xl font-bold text-rose-500 font-display">
          Plan Our Date
        </h2>
        <p className="text-rose-400 text-lg">Let fate decide! ✨</p>
        <p className="text-gray-500 font-medium">
          🍽️ First, what are we eating?
        </p>
      </div>

      {/* Wheel Assembly */}
      <div className="relative mt-8 mb-12">
        {/* Pointer (Moved Up for Spacing) */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-20 filter drop-shadow-lg">
          <ArrowDown
            size={64}
            className="text-rose-600 fill-rose-600"
            strokeWidth={3}
          />
        </div>

        {/* The Rotating Wheel Container */}
        <div className="w-72 h-72 md:w-96 md:h-96 relative">
          <motion.div
            ref={scope}
            className="w-full h-full rounded-full border-4 border-white shadow-2xl overflow-hidden relative"
            initial={{ rotate: 0 }}
          >
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full transform scale-105"
            >
              {FOODS.map((food, i) => {
                const sliceAngle = 360 / FOODS.length;
                const rotationAngle = i * sliceAngle + sliceAngle / 2;

                return (
                  <g key={i}>
                    <path
                      d={createSlicePath(i, FOODS.length)}
                      fill={COLORS[i % COLORS.length]}
                      stroke="white"
                      strokeWidth="0.8" // Thicker divider lines
                    />

                    {/* Text Label - Pushed outwards (y -34 instead of -32) */}
                    <g
                      transform={`rotate(${rotationAngle}, 50, 50) translate(0, -34)`}
                    >
                      <text
                        x="50"
                        y="50"
                        textAnchor="middle"
                        fill="white"
                        fontSize="7" // Slightly larger Emoji
                        fontWeight="bold"
                        style={{
                          filter: "drop-shadow(0px 1px 1px rgba(0,0,0,0.3))",
                        }}
                      >
                        {food.emoji}
                      </text>
                      <text
                        x="50"
                        y="59"
                        textAnchor="middle"
                        fill="white"
                        fontSize="3.5"
                        fontWeight="bold"
                        letterSpacing="0.5"
                        style={{
                          filter: "drop-shadow(0px 1px 1px rgba(0,0,0,0.3))",
                        }}
                      >
                        {food.label.toUpperCase()}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </motion.div>

          {/* Center Hub */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full shadow-lg border-4 border-rose-100 flex items-center justify-center z-10">
            <div className="w-14 h-14 bg-rose-500 rounded-full flex items-center justify-center shadow-inner">
              <Utensils size={24} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Action Area - HUGE padding and min-width */}
      <div className="min-h-[120px] flex flex-col items-center justify-center">
        {!winner ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={spin}
            disabled={spinning}
            // Key Fix: min-w-[260px], px-12, py-5
            className={`
              min-w-[260px] px-12 py-5 rounded-full text-2xl font-black text-white shadow-xl tracking-wider uppercase whitespace-nowrap
              ${spinning ? "bg-gray-300 cursor-not-allowed" : "bg-rose-500 hover:bg-rose-600 hover:shadow-rose-500/40"}
              transition-all duration-200 border-b-4 border-black/10 active:border-b-0 active:translate-y-1
            `}
          >
            {spinning ? "Spinning..." : "Spin the Wheel"}
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-rose-200 shadow-xl"
          >
            <div className="flex items-center gap-3 text-3xl font-bold text-rose-600 mb-2">
              <span className="text-4xl">{winner.emoji}</span>
              <span>{winner.label}!</span>
            </div>
            <button
              onClick={spin}
              className="text-gray-400 text-sm hover:text-rose-500 underline underline-offset-4 mt-2"
            >
              Spin Again
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
