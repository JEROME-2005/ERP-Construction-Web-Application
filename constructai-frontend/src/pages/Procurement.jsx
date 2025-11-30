import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, ShoppingCart, Package, TrendingUp, AlertCircle, CheckCircle, Clock, X } from 'lucide-react';

const Procurement = () => {
    const [activeTab, setActiveTab] = useState('orders');
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);

    // Mock data - Replace with API calls
    const [purchaseOrders, setPurchaseOrders] = useState([
        {
            id: 'PO-001',
            vendor: 'ABC Supplies Ltd',
            items: 'Cement, Steel Bars, Aggregates',
            totalAmount: 45000,
            status: 'PENDING',
            orderDate: '2025-11-10',
            deliveryDate: '2025-11-20',
            project: 'Skyline Tower'
        },
        {
            id: 'PO-002',
            vendor: 'BuildMart Inc',
            items: 'Electrical Wiring, Switches',
            totalAmount: 12500,
            status: 'APPROVED',
            orderDate: '2025-11-12',
            deliveryDate: '2025-11-18',
            project: 'Green Valley Homes'
        },
        {
            id: 'PO-003',
            vendor: 'Steel Corporation',
            items: 'Structural Steel Beams',
            totalAmount: 78000,
            status: 'DELIVERED',
            orderDate: '2025-11-05',
            deliveryDate: '2025-11-14',
            project: 'Urban Plaza'
        },
        {
            id: 'PO-004',
            vendor: 'Plumbing Solutions',
            items: 'Pipes, Fittings, Valves',
            totalAmount: 18900,
            status: 'REJECTED',
            orderDate: '2025-11-08',
            deliveryDate: '2025-11-22',
            project: 'Riverside Complex'
        }
    ]);

    const [inventory, setInventory] = useState([
        { id: 1, name: 'Cement (50kg)', quantity: 450, unit: 'bags', reorderLevel: 200, status: 'IN_STOCK' },
        { id: 2, name: 'Steel Bars (12mm)', quantity: 85, unit: 'tons', reorderLevel: 100, status: 'LOW_STOCK' },
        { id: 3, name: 'Paint (White)', quantity: 15, unit: 'gallons', reorderLevel: 50, status: 'CRITICAL' },
        { id: 4, name: 'Electrical Wire', quantity: 320, unit: 'meters', reorderLevel: 150, status: 'IN_STOCK' }
    ]);

    const stats = [
        {
            label: 'Total Orders',
            value: '124',
            change: '+8 this month',
            icon: ShoppingCart,
            color: 'text-blue-600',
            bgColor: 'bg-blue-100'
        },
        {
            label: 'Pending Approval',
            value: '12',
            change: 'Needs review',
            icon: Clock,
            color: 'text-orange-600',
            bgColor: 'bg-orange-100'
        },
        {
            label: 'In Transit',
            value: '8',
            change: 'On schedule',
            icon: Package,
            color: 'text-purple-600',
            bgColor: 'bg-purple-100'
        },
        {
            label: 'Total Spend',
            value: '$1.2M',
            change: '+15% vs last month',
            icon: TrendingUp,
            color: 'text-green-600',
            bgColor: 'bg-green-100'
        }
    ];

    const getStatusBadge = (status) => {
        const styles = {
            PENDING: 'bg-yellow-100 text-yellow-800',
            APPROVED: 'bg-blue-100 text-blue-800',
            DELIVERED: 'bg-green-100 text-green-800',
            REJECTED: 'bg-red-100 text-red-800',
            IN_STOCK: 'bg-green-100 text-green-800',
            LOW_STOCK: 'bg-yellow-100 text-yellow-800',
            CRITICAL: 'bg-red-100 text-red-800'
        };
        return styles[status] || 'bg-gray-100 text-gray-800';
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'DELIVERED':
            case 'IN_STOCK':
                return <CheckCircle size={16} />;
            case 'PENDING':
            case 'LOW_STOCK':
                return <Clock size={16} />;
            case 'REJECTED':
            case 'CRITICAL':
                return <AlertCircle size={16} />;
            default:
                return <Clock size={16} />;
        }
    };

    const filteredOrders = purchaseOrders.filter(order => {
        const matchesSearch =
            order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.project.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const filteredInventory = inventory.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Procurement Management</h1>
                    <p className="text-gray-500 mt-1">Manage purchase orders and inventory</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex items-center gap-2"
                >
                    <Plus size={18} />
                    New Purchase Order
                </button>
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
                            <div>
                                <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
                                <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
                                <p className="text-sm text-gray-600">{stat.change}</p>
                            </div>
                            <div className={`${stat.bgColor} p-3 rounded-lg`}>
                                <stat.icon className={stat.color} size={24} />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-4 border-b border-gray-200">
                <button
                    onClick={() => setActiveTab('orders')}
                    className={`px-4 py-2 font-medium transition-colors ${
                        activeTab === 'orders'
                            ? 'text-orange-500 border-b-2 border-orange-500'
                            : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                    Purchase Orders
                </button>
                <button
                    onClick={() => setActiveTab('inventory')}
                    className={`px-4 py-2 font-medium transition-colors ${
                        activeTab === 'inventory'
                            ? 'text-orange-500 border-b-2 border-orange-500'
                            : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                    Inventory
                </button>
            </div>

            {/* Filters */}
            <div className="glass p-4 rounded-lg flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder={activeTab === 'orders' ? 'Search orders...' : 'Search inventory...'}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                </div>

                {activeTab === 'orders' && (
                    <div className="flex items-center gap-2">
                        <Filter size={20} className="text-gray-400" />
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                        >
                            <option value="ALL">All Status</option>
                            <option value="PENDING">Pending</option>
                            <option value="APPROVED">Approved</option>
                            <option value="DELIVERED">Delivered</option>
                            <option value="REJECTED">Rejected</option>
                        </select>
                    </div>
                )}
            </div>

            {/* Content */}
            {activeTab === 'orders' ? (
                <div className="space-y-4">
                    {filteredOrders.map((order, index) => (
                        <motion.div
                            key={order.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="glass p-6 rounded-lg hover:shadow-lg transition-shadow cursor-pointer"
                            onClick={() => setSelectedOrder(order)}
                        >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-lg font-bold text-gray-900">{order.id}</h3>
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusBadge(order.status)}`}>
                                            {getStatusIcon(order.status)}
                                            {order.status.replace('_', ' ')}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 mb-1"><strong>Vendor:</strong> {order.vendor}</p>
                                    <p className="text-gray-600 mb-1"><strong>Items:</strong> {order.items}</p>
                                    <p className="text-gray-600"><strong>Project:</strong> {order.project}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-bold text-gray-900">${order.totalAmount.toLocaleString()}</p>
                                    <p className="text-sm text-gray-500 mt-1">Order: {order.orderDate}</p>
                                    <p className="text-sm text-gray-500">Delivery: {order.deliveryDate}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredInventory.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="glass p-6 rounded-lg"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
                                    <p className="text-sm text-gray-500">{item.unit}</p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusBadge(item.status)}`}>
                                    {getStatusIcon(item.status)}
                                    {item.status.replace('_', ' ')}
                                </span>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Current Stock:</span>
                                    <span className="font-bold">{item.quantity}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Reorder Level:</span>
                                    <span className="font-medium">{item.reorderLevel}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                                    <div
                                        className={`h-2 rounded-full ${
                                            item.status === 'CRITICAL' ? 'bg-red-500' :
                                                item.status === 'LOW_STOCK' ? 'bg-yellow-500' : 'bg-green-500'
                                        }`}
                                        style={{ width: `${Math.min((item.quantity / item.reorderLevel) * 100, 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Modal for new purchase order */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                    >
                        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-gray-900">Create Purchase Order</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={24} />
                            </button>
                        </div>
                        <div className="p-6">
                            <p className="text-gray-500">Purchase order form will be implemented here...</p>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Procurement;