"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import "./[locale]/globals.css";

export default function NotFound() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#4B2615] via-[#643F2E] to-[#000000] text-white overflow-hidden p-4">
      {/* Background animated circle */}
      <motion.div
        className="absolute w-64 h-64 bg-[#FFD700] rounded-full opacity-20 top-1/4 left-1/4"
        animate={{ scale: [1, 1.5, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-64 h-64 bg-[#FFD700] rounded-full opacity-20 bottom-1/4 right-1/4"
        animate={{ scale: [1, 1.5, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Error Code */}
      <h1 className="text-[8rem] md:text-[12rem] font-extrabold tracking-widest z-10 relative">
        404
      </h1>

      {/* Main Message */}
      <p className="text-2xl md:text-3xl mt-4 text-center z-10 relative font-semibold">
        Oops! Page not found.
      </p>

      {/* Description */}
      <p className="text-center mt-2 text-[#FFD700] z-10 relative max-w-md">
        The page you are looking for might have been removed or is temporarily
        unavailable.
      </p>

      {/* Back to Home Button */}
      <Link
        href="/"
        className="mt-8 px-8 py-3 bg-[#FFD700] text-[#4B2615] font-semibold rounded-xl shadow-xl hover:scale-105 hover:bg-yellow-400 transition-all z-10 relative"
      >
        Go Back Home
      </Link>
    </div>
  );
}
