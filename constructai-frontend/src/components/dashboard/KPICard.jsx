import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';

const KPICard = ({ title, value, icon: Icon, color, trend }) => {
    const colorClasses = {
        blue: 'bg-blue-500',
        orange: 'bg-orange-500',
        green: 'bg-green-500',
        red: 'bg-red-500',
    };

    return (
        <Card className="relative overflow-hidden">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-500 text-sm font-medium mb-2">{title}</p>
                    <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
                    {trend && (
                        <p className={`text-sm mt-2 ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {trend > 0 ? '+' : ''}{trend}% from last month
                        </p>
                    )}
                </div>

                <motion.div
                    whilehover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={`${colorClasses[color]} p-4 rounded-full`}
                >
                    <Icon size={32} className="text-white" />
                </motion.div>
            </div>

            {/* Decorative background */}
            <div className={`absolute -right-10 -bottom-10 w-32 h-32 ${colorClasses[color]} opacity-10 rounded-full`} />
        </Card>
    );
};

export default KPICard;