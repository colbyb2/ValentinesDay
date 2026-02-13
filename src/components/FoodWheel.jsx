import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

const FOODS = [
  { label: 'Japanese', emoji: '🍣', color: '#FF69B4' },
  { label: 'Peruvian', emoji: '🥘', color: '#FF8C94' },
  { label: 'Pizza', emoji: '🍕', color: '#FFC0CB' },
  { label: 'Tacos', emoji: '🌮', color: '#FFB6C1' },
  { label: 'Dessert First', emoji: '🍰', color: '#FF1493' },
  { label: 'Surprise Me', emoji: '🎲', color: '#FF69B4' },
];

const SEGMENT_ANGLE = 360 / FOODS.length;

export default function FoodWheel({ onSelect, selected }) {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const wheelRef = useRef(null);

  const gradientStops = FOODS.map((food, i) => {
    const start = i * SEGMENT_ANGLE;
    const end = (i + 1) * SEGMENT_ANGLE;
    return `${food.color} ${start}deg ${end}deg`;
  }).join(', ');

  const spin = useCallback(() => {
    if (isSpinning) return;
    setIsSpinning(true);
    setResult(null);

    const winnerIndex = Math.floor(Math.random() * FOODS.length);
    const targetCenter = winnerIndex * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;
    const fullSpins = (5 + Math.floor(Math.random() * 3)) * 360;
    const finalRotation = rotation + fullSpins + (360 - targetCenter);

    setRotation(finalRotation);

    const handleEnd = () => {
      setIsSpinning(false);
      setResult(FOODS[winnerIndex]);
      onSelect(FOODS[winnerIndex].label);
    };

    if (wheelRef.current) {
      wheelRef.current.addEventListener('transitionend', handleEnd, {
        once: true,
      });
    } else {
      setTimeout(handleEnd, 4100);
    }
  }, [isSpinning, rotation, onSelect]);

  return (
    <div className="flex flex-col items-center">
      {/* Wheel container */}
      <div className="relative inline-block">
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 z-10">
          <div className="wheel-pointer" />
        </div>

        {/* Wheel */}
        <div
          ref={wheelRef}
          className="w-64 h-64 md:w-80 md:h-80 rounded-full shadow-2xl border-4 border-valentine-red relative"
          style={{
            background: `conic-gradient(${gradientStops})`,
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning
              ? 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)'
              : 'none',
          }}
        >
          {/* Segment labels */}
          {FOODS.map((food, i) => {
            const angle = i * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;
            return (
              <div
                key={food.label}
                className="absolute font-bold text-xs md:text-sm text-center"
                style={{
                  top: '50%',
                  left: '50%',
                  width: '80px',
                  marginLeft: '-40px',
                  marginTop: '-20px',
                  transform: `rotate(${angle}deg) translateY(-85px) rotate(-${angle}deg)`,
                }}
              >
                <div className="text-xl md:text-2xl">{food.emoji}</div>
                <div className="text-white drop-shadow-md">{food.label}</div>
              </div>
            );
          })}

          {/* Center circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 rounded-full bg-white shadow-lg border-2 border-valentine-red flex items-center justify-center">
            <span className="text-xl md:text-2xl">💖</span>
          </div>
        </div>
      </div>

      {/* Spin button */}
      <motion.button
        className="mt-8 px-8 py-3 bg-valentine-red text-white rounded-full text-lg font-bold shadow-lg cursor-pointer disabled:opacity-50"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={spin}
        disabled={isSpinning}
      >
        {isSpinning ? 'Spinning...' : result ? 'Spin Again!' : '🎰 Spin!'}
      </motion.button>

      {/* Result */}
      {result && !isSpinning && (
        <motion.div
          className="mt-4 text-center"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
        >
          <p className="text-2xl font-bold text-valentine-red">
            {result.emoji} {result.label}!
          </p>
          {selected && (
            <p className="text-sm text-valentine-hot mt-1">
              Locked in! (or spin again to change)
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
}
