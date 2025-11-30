import React from 'react';
import { motion } from 'framer-motion';

const Card = ({
                  children,
                  className = '',
                  glass = false,
                  hover = true
              }) => {
    const baseClass = glass
        ? 'glass p-6 rounded-lg'
        : 'construction-card p-6';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            whileHover={hover ? { y: -5 } : {}}
            className={`${baseClass} ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default Card;