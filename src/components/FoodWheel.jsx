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
  { label: "Burgers", emoji: "🍔" },
  { label: "Chinese", emoji: "🍚" },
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
      {/* TITLE AREA 
         Updated with specific gaps and margins for clean hierarchy
      */}
      <div className="mb-12 flex flex-col items-center text-center gap-y-10">
        <h2 className="text-3xl md:text-5xl font-bold text-rose-500 font-display drop-shadow-sm">
          Plan Our Date
        </h2>

        <p className="text-rose-400 text-lg md:text-xl font-medium tracking-wide">
          Let fate decide! ✨
        </p>

        {/* Helper Badge */}
        <div className="mt-4 px-6 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-rose-200 shadow-sm">
          <p className="text-gray-600 font-bold text-sm md:text-base flex items-center gap-2">
            <Utensils size={18} className="text-rose-500" />
            First, what are we eating?
          </p>
        </div>
      </div>

      {/* Wheel Assembly */}
      <div className="relative mt-4 mb-16 scale-90 md:scale-100">
        {/* Pointer (Moved Up for Spacing) */}
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 z-20 filter drop-shadow-xl animate-bounce">
          <ArrowDown
            size={72}
            className="text-rose-600 fill-rose-600"
            strokeWidth={3}
          />
        </div>

        {/* The Rotating Wheel Container */}
        <div className="w-72 h-72 md:w-96 md:h-96 relative">
          <motion.div
            ref={scope}
            className="w-full h-full rounded-full border-[6px] border-white shadow-2xl overflow-hidden relative bg-white"
            initial={{ rotate: 0 }}
          >
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full transform scale-[1.02]"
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
                      strokeWidth="0.8"
                    />

                    {/* Text Label */}
                    <g
                      transform={`rotate(${rotationAngle}, 50, 50) translate(0, -34)`}
                    >
                      <text
                        x="50"
                        y="50"
                        textAnchor="middle"
                        fill="white"
                        fontSize="7"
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
                        fontWeight="900"
                        letterSpacing="0.5"
                        style={{
                          filter: "drop-shadow(0px 1px 2px rgba(0,0,0,0.5))",
                          fontFamily: "sans-serif",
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
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white rounded-full shadow-lg border-[6px] border-rose-100 flex items-center justify-center z-10">
            <div className="w-16 h-16 bg-rose-500 rounded-full flex items-center justify-center shadow-inner">
              <Utensils size={28} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Action Area */}
      <div className="min-h-[120px] flex flex-col items-center justify-center">
        {!winner ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={spin}
            disabled={spinning}
            className={`
              min-w-[280px] px-14 py-6 rounded-full text-2xl font-black text-white shadow-2xl tracking-wider uppercase whitespace-nowrap
              ${spinning ? "bg-gray-300 cursor-not-allowed" : "bg-gradient-to-r from-rose-500 to-pink-600 hover:shadow-rose-500/40"}
              transition-all duration-200 border-b-[6px] border-black/10 active:border-b-0 active:translate-y-1
            `}
          >
            {spinning ? "Spinning..." : "Spin the Wheel!"}
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-8 bg-white/90 backdrop-blur-md rounded-3xl border-2 border-rose-100 shadow-2xl transform hover:scale-105 transition-transform"
          >
            <p className="text-rose-400 font-bold uppercase tracking-widest text-sm mb-2">
              We are eating...
            </p>
            <div className="flex items-center gap-4 text-4xl font-black text-gray-800 mb-4">
              <span className="text-5xl">{winner.emoji}</span>
              <span>{winner.label}!</span>
            </div>
            <button
              onClick={spin}
              className="text-gray-400 text-sm font-semibold hover:text-rose-500 hover:underline underline-offset-4 transition-colors"
            >
              Spin Again
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
