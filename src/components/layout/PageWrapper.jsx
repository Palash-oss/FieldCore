import React from 'react';
import { motion } from 'framer-motion';

const PageWrapper = ({ children, className = "" }) => {
  return (
    <motion.main
      initial={{ opacity: 0, scale: 0.995, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.005, y: -15 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`min-h-screen w-full font-body scroll-smooth ${className}`}
    >
      {children}
    </motion.main>
  );
};

export default PageWrapper;
