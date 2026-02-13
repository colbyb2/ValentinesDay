import { motion } from "framer-motion";
import { Check, Send, Sparkles, Utensils, Clapperboard } from "lucide-react";

export default function Summary({ choices }) {
  // Construct the SMS message
  // Note: On iOS, the '&' symbol needs to be encoded as %26, but usually encodeURIComponent handles body well.
  const message = `I said YES! 💘\n\nOur Valentine's Date Plan:\n🍽️ Eating: ${choices.food}\n🎬 Watching: ${choices.movie}\n\nCan't wait! ❤️`;

  // Create SMS URL (universal format)
  const smsUrl = `sms:?&body=${encodeURIComponent(message)}`;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-rose-100 via-pink-200 to-rose-100 flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-lg"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
      >
        {/* The "Ticket" Card */}
        <div className="bg-white/60 backdrop-blur-xl rounded-[2rem] shadow-2xl border-2 border-white/50 overflow-hidden relative">
          {/* Decorative Background Elements */}
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-rose-200/50 to-transparent" />

          {/* Header */}
          <div className="text-center pt-10 pb-6 relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-20 h-20 bg-rose-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-rose-500/30"
            >
              <Check className="text-white w-10 h-10" strokeWidth={3} />
            </motion.div>

            <h2 className="text-4xl font-bold text-rose-600 font-display mb-2">
              It's a Date!
            </h2>
            <p className="text-rose-400 font-medium">
              See you on Valentine's Day 💕
            </p>
          </div>

          {/* Details Section */}
          <div className="px-8 pb-8 space-y-4">
            {/* Food Card */}
            <motion.div
              className="bg-white/80 p-6 rounded-2xl shadow-sm border border-rose-100 flex items-center gap-4"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-500">
                <Utensils size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Dinner Choice
                </p>
                <p className="text-xl font-bold text-gray-800">
                  {choices.food}
                </p>
              </div>
            </motion.div>

            {/* Movie Card */}
            <motion.div
              className="bg-white/80 p-6 rounded-2xl shadow-sm border border-rose-100 flex items-center gap-4"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-500">
                <Clapperboard size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Movie Choice
                </p>
                <p className="text-xl font-bold text-gray-800">
                  {choices.movie}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Action Footer */}
          <div className="p-8 bg-white/50 border-t border-rose-100">
            <a
              href={smsUrl}
              className="group block w-full py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-xl font-bold text-xl text-center shadow-lg shadow-rose-500/30 hover:shadow-xl hover:shadow-rose-500/50 hover:-translate-y-1 transition-all active:scale-95"
            >
              <span className="flex items-center justify-center gap-2">
                Send Confirmation <Send size={20} />
              </span>
            </a>

            <p className="text-center text-rose-300 text-sm mt-4 flex items-center justify-center gap-1">
              <Sparkles size={14} />
              <span>Screenshot this just in case!</span>
              <Sparkles size={14} />
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
