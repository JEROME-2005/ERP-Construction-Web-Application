import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, TrendingDown, DollarSign, Calendar, Download, Filter } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Analytics = () => {
    const [timeRange, setTimeRange] = useState('month');
    const [selectedMetric, setSelectedMetric] = useState('revenue');

    // Mock data - Replace with API calls
    const monthlyRevenue = [
        { month: 'Jan', revenue: 45000, expenses: 32000, profit: 13000 },
        { month: 'Feb', revenue: 52000, expenses: 35000, profit: 17000 },
        { month: 'Mar', revenue: 48000, expenses: 33000, profit: 15000 },
        { month: 'Apr', revenue: 61000, expenses: 38000, profit: 23000 },
        { month: 'May', revenue: 55000, expenses: 36000, profit: 19000 },
        { month: 'Jun', revenue: 67000, expenses: 41000, profit: 26000 }
    ];

    const projectStatus = [
        { name: 'Active', value: 12, color: '#10b981' },
        { name: 'On Hold', value: 3, color: '#f59e0b' },
        { name: 'Completed', value: 24, color: '#3b82f6' },
        { name: 'Cancelled', value: 2, color: '#ef4444' }
    ];

    const resourceUtilization = [
        { category: 'Labor', utilized: 85, capacity: 100 },
        { category: 'Equipment', utilized: 72, capacity: 100 },
        { category: 'Materials', utilized: 68, capacity: 100 },
        { category: 'Vehicles', utilized: 91, capacity: 100 }
    ];

    const stats = [
        {
            label: 'Total Revenue',
            value: '$328,000',
            change: '+12.5%',
            trend: 'up',
            icon: DollarSign,
            color: 'text-green-600',
            bgColor: 'bg-green-100'
        },
        {
            label: 'Active Projects',
            value: '12',
            change: '+3 new',
            trend: 'up',
            icon: BarChart3,
            color: 'text-blue-600',
            bgColor: 'bg-blue-100'
        },
        {
            label: 'Avg Project Duration',
            value: '4.2 months',
            change: '-0.5 months',
            trend: 'down',
            icon: Calendar,
            color: 'text-purple-600',
            bgColor: 'bg-purple-100'
        },
        {
            label: 'Resource Efficiency',
            value: '79%',
            change: '+5.2%',
            trend: 'up',
            icon: TrendingUp,
            color: 'text-orange-600',
            bgColor: 'bg-orange-100'
        }
    ];

    const exportReport = () => {
        // Implement export functionality
        console.log('Exporting report...');
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
                    <p className="text-gray-500 mt-1">Comprehensive insights into your business performance</p>
                </div>
                <div className="flex gap-3">
                    <select
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value)}
                        className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    >
                        <option value="week">Last Week</option>
                        <option value="month">Last Month</option>
                        <option value="quarter">Last Quarter</option>
                        <option value="year">Last Year</option>
                    </select>
                    <button
                        onClick={exportReport}
                        className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex items-center gap-2"
                    >
                        <Download size={18} />
                        Export
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass p-6 rounded-lg"
                    >
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
                                <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
                                <div className="flex items-center gap-1">
                                    {stat.trend === 'up' ? (
                                        <TrendingUp size={16} className="text-green-600" />
                                    ) : (
                                        <TrendingDown size={16} className="text-red-600" />
                                    )}
                                    <span className={stat.trend === 'up' ? 'text-green-600 text-sm' : 'text-red-600 text-sm'}>
                                        {stat.change}
                                    </span>
                                </div>
                            </div>
                            <div className={`${stat.bgColor} p-3 rounded-lg`}>
                                <stat.icon className={stat.color} size={24} />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Revenue Chart */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass p-6 rounded-lg"
                >
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Revenue vs Expenses</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={monthlyRevenue}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis dataKey="month" stroke="#6b7280" />
                            <YAxis stroke="#6b7280" />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} />
                            <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} />
                            <Line type="monotone" dataKey="profit" stroke="#3b82f6" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Project Status */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="glass p-6 rounded-lg"
                >
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Project Status Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={projectStatus}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {projectStatus.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Resource Utilization */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="glass p-6 rounded-lg lg:col-span-2"
                >
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Resource Utilization</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={resourceUtilization}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis dataKey="category" stroke="#6b7280" />
                            <YAxis stroke="#6b7280" />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="utilized" fill="#10b981" name="Utilized %" />
                            <Bar dataKey="capacity" fill="#e5e7eb" name="Capacity %" />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>

            {/* Quick Insights */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="glass p-6 rounded-lg"
            >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Insights</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Best Performing Month</p>
                        <p className="text-lg font-bold text-blue-600">June - $67,000</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Highest Profit Margin</p>
                        <p className="text-lg font-bold text-green-600">April - 37.7%</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Most Utilized Resource</p>
                        <p className="text-lg font-bold text-purple-600">Vehicles - 91%</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Analytics;