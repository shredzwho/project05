"use client";

import { motion } from "framer-motion";

export default function Success() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center h-screen text-center p-4"
    >
      <div className="rounded-lg overflow-hidden shadow-xl mb-8">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full max-w-4xl"
        >
          <source src="/lego-batman-in-love-temptation.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <h1 className="text-4xl md:text-6xl font-bold text-red-600 mb-6 drop-shadow-sm">
        Yayyyy! I knew you&apos;d say yes! ❤️
      </h1>
      <p className="text-xl md:text-2xl text-pink-600 mb-8 max-w-lg">
        can't wait to meet you soon sharu 🥰😘
      </p>
    </motion.div>
  );
}
