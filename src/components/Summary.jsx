import { motion } from 'framer-motion';

export default function Summary({ choices }) {
  const message = `I said YES! 💕\n\nOur Valentine's Date Plan:\n🍽️ Dinner: ${choices.food}\n🎬 Movie: ${choices.movie}\n\nCan't wait! ❤️`;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
  const smsUrl = `sms:?body=${encodeURIComponent(message)}`;

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.h2
        className="text-3xl md:text-5xl font-display text-valentine-red text-center mb-8"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      >
        Our Date Night ❤️
      </motion.h2>

      <motion.div
        className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 max-w-md w-full"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
      >
        <div className="text-center mb-6">
          <p className="text-sm uppercase tracking-wider text-gray-400 mb-1">
            Dinner
          </p>
          <p className="text-3xl font-bold text-valentine-hot">
            🍽️ {choices.food}
          </p>
        </div>

        <div className="border-t-2 border-valentine-pink my-4" />

        <div className="text-center mt-6">
          <p className="text-sm uppercase tracking-wider text-gray-400 mb-1">
            Movie
          </p>
          <p className="text-3xl font-bold text-valentine-hot">
            🎬 {choices.movie}
          </p>
        </div>
      </motion.div>

      <motion.div
        className="mt-8 flex flex-col sm:flex-row gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-green-500 text-white rounded-full font-bold shadow-lg hover:bg-green-600 transition-colors text-center"
        >
          📱 Send via WhatsApp
        </a>
        <a
          href={smsUrl}
          className="px-6 py-3 bg-valentine-hot text-white rounded-full font-bold shadow-lg hover:bg-pink-600 transition-colors text-center"
        >
          💬 Send via Text
        </a>
      </motion.div>

      <motion.p
        className="mt-6 text-valentine-hot text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Happy Valentine's Day! 💕
      </motion.p>
    </motion.div>
  );
}
