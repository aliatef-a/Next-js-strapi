"use client";

import { motion } from "framer-motion";

export default function Loader({
  text = "Loading...",
}: {
  text?: string;
  fullscreen?: boolean;
}) {
  return (
    <div className=" h-screen  flex flex-col items-center justify-center bg-gradient-to-br from-[#4B2615] via-[#643F2E] to-[#000000] z-50">
      {/* Loader Icon */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-16 h-16 flex items-center justify-center"
      >
        <svg
          className="animate-spin-slow drop-shadow-lg"
          xmlns="http://www.w3.org/2000/svg"
          fill="#ECECEC"
          viewBox="0 0 24 24"
        >
          <path d="M12,23a9.63,9.63,0,0,1-8-9.5,9.51,9.51,0,0,1,6.79-9.1A1.66,1.66,0,0,0,12,2.81h0a1.67,1.67,0,0,0-1.94-1.64A11,11,0,0,0,12,23Z">
            <animateTransform
              attributeName="transform"
              type="rotate"
              dur="0.9s"
              values="0 12 12;360 12 12"
              repeatCount="indefinite"
            />
          </path>
        </svg>
      </motion.div>

      {/* Loading Text */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-6 text-white text-lg font-medium tracking-wide"
      >
        {text}
      </motion.p>
    </div>
  );
}
