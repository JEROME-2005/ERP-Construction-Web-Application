import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
                    children,
                    variant = 'primary',
                    onClick,
                    disabled = false,
                    className = '',
                    type = 'button',
                    icon: Icon
                }) => {
    const variants = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        outline: 'border-2 border-construction-orange-500 text-construction-orange-500 hover:bg-construction-orange-50 px-6 py-3 rounded-lg font-semibold transition-all',
        danger: 'bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-all',
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} flex items-center gap-2 ${className}`}
        >
            {Icon && <Icon size={20} />}
            {children}
        </motion.button>
    );
};

export default Button;