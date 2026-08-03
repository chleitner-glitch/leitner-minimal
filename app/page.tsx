"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 relative">
      
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-20"
      >
        <Image
          src="/logo.jpg"
          alt="Leitner Studios"
          width={240}
          height={80}
          className="mx-auto"
          priority
        />
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1.2 }}
        className="flex flex-col sm:flex-row gap-5"
      >
        <a
          href="https://www.peerspace.com/pages/listings/68a232d99b6754a2b2f57af3"
          target="_blank"
          rel="noopener noreferrer"
          className="px-12 py-4 border border-white/20 rounded-full text-[11px] tracking-[0.25em] uppercase hover:bg-white hover:text-black transition-all duration-500"
        >
          Studio 1
        </a>
        <a
          href="https://www.peerspace.com/pages/listings/6a2c6caf7b3f8e8de2f8d382"
          target="_blank"
          rel="noopener noreferrer"
          className="px-12 py-4 border border-white/20 rounded-full text-[11px] tracking-[0.25em] uppercase hover:bg-white hover:text-black transition-all duration-500"
        >
          Studio 2
        </a>
      </motion.div>

      {/* Footer */}
      <div className="absolute bottom-10 text-center text-sm text-white/35">
        <a
          href="mailto:info@leitnerstudiosla.com"
          className="hover:text-white transition"
        >
          info@leitnerstudiosla.com
        </a>
        <p className="mt-1">719 S Los Angeles St · Downtown Los Angeles</p>
      </div>
    </div>
  );
}