"use client";

import { motion } from "framer-motion";

export default function Button({ children }: { children: React.ReactNode }) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className="w-full bg-primary text-white py-2 rounded-xl font-medium shadow-md"
    >
      {children}
    </motion.button>
  );
}