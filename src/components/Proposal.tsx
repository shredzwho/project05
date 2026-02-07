"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import confetti from "canvas-confetti";

interface ProposalProps {
  onAccept: () => void;
}

export default function Proposal({ onAccept }: ProposalProps) {
  const [noCount, setNoCount] = useState(0);

  const handleAccept = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ffa500', '#ffff00', '#008000', '#0000ff', '#4b0082', '#ee82ee']
    });
    onAccept();
  };

  const handleNoClick = () => {
      setNoCount(prev => prev + 1);
  };

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure? 🥺",
      "Think again! ",
      "You're breaking my heart ;(",
      "It's either you or no one else",
      "I'm serious sharvani",
      "I'm serious sharu",
      "what will i do without you 🥺",
      "i will cry 😭",
      "i will die 💀",
      "i will not be able to live without you",
      "I'm dead now ⚰️",
      "you are talking to my ghost 👻",
      "i will haunt you until you say yes 👻",
      "i will not leave you alone",
      "click yes 🥺",
      "just click yes 🥺",
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen p-4 relative overflow-hidden">
        
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center z-10 w-full max-w-4xl" // Added width constraints
      >
        <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="inline-block mb-8"
        >
            <img 
              src="/cute-cat.jpg" 
              alt="Cute cat requesting valentine" 
              className="w-64 h-auto rounded-lg shadow-xl"
            />
        </motion.div>

        <h1 className="text-4xl md:text-6xl font-bold text-red-600 mb-12 drop-shadow-md">
          Will you be my Valentine?
          pleaseeeee 🥺
        </h1>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 relative">
          <motion.button
            onClick={handleAccept}
            className={`bg-green-500 text-white font-bold rounded-full shadow-lg hover:bg-green-600 transition-colors cursor-pointer z-20`}
            style={{ 
                fontSize: `${20 + noCount * 20}px`, // Grow font size
                padding: `${16 + noCount * 10}px ${32 + noCount * 20}px` // Grow padding
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Yes
          </motion.button>

          <button
            onClick={handleNoClick}
            className="px-8 py-4 bg-red-500 text-white text-xl font-bold rounded-full shadow-lg hover:bg-red-600 transition-colors z-20"
          >
            {getNoButtonText()}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
