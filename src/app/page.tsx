'use client'

import Image from "next/image";
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-12">
      <motion.div 
        className="max-w-[700px] text-center mx-auto"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Hero Image with soft background effect */}
        <div className="mb-12 flex justify-center">
          <div className="relative">
            {/* Soft gradient background effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 rounded-full blur-2xl opacity-70 scale-110"></div>
            <Image
              src="/beers.png"
              alt="Beers"
              width={280}
              height={280}
              className="relative z-10 rounded-full shadow-sm"
              priority
            />
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight tracking-tight">
          Social network beer
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed font-normal">
          BeerTok is the social video app for beer lovers to share and sip 🍺
        </p>

        {/* CTA Button */}
        <a
          href="https://expo.dev/preview/update?message=First+public+release&updateRuntimeVersion=1.0.0&createdAt=2025-08-05T12%3A11%3A29.255Z&slug=exp&projectId=6493e440-22d0-4100-9f0e-363a6c91da4d&group=8469f634-bbe9-4edc-8fdc-921a37b6c3e2"
          target="_blank"
          rel="noopener noreferrer"
        >
          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium px-10 py-4 rounded-full transition-all duration-300 ease-in-out text-lg shadow-sm hover:shadow-md cursor-pointer"
          >
            Click now to try app
          </motion.button>
        </a>
      </motion.div>
    </div>
  );
}
