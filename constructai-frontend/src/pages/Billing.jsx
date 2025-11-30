import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Receipt, Plus, Search, Filter, Download, Eye, Edit,
    Trash2, DollarSign, TrendingUp, Clock, AlertCircle
} from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const Billing = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    // Mock data for invoices
    const invoices = [
        {
            id: 'INV-2024-001',
            projectName: 'Finanace Building',
            projectCode: 'PROJ-001',
            type: 'Running Account',
            amount: 1500000,
            status: 'PAID',
            dueDate: '2024-01-15',
            paidDate: '2024-01-10',
            clientName: 'LMC Developers'
        },
        {
            id: 'INV-2024-002',
            projectName: 'Commercial Complex',
            projectCode: 'PROJ-002',
            type: 'Milestone',
            amount: 2500000,
            status: 'PENDING',
            dueDate: '2024-01-20',
            paidDate: null,
            clientName: 'ABC Developers'
        },
        {
            id: 'INV-2024-003',
            projectName: 'Residential Tower',
            projectCode: 'PROJ-003',
            type: 'Progress',
            amount: 1800000,
            status: 'OVERDUE',
            dueDate: '2024-01-05',
            paidDate: null,
            clientName: 'XYZ Construction'
        }
    ];

    // Calculate stats
    const stats = {
        totalInvoices: invoices.length,
        totalAmount: invoices.reduce((sum, inv) => sum + inv.amount, 0),
        pending: invoices.filter(inv => inv.status === 'PENDING').length,
        overdue: invoices.filter(inv => inv.status === 'OVERDUE').length
    };

    const getStatusColor = (status) => {
        const colors = {
            PAID: 'bg-green-100 text-green-800',
            PENDING: 'bg-orange-100 text-orange-800',
            OVERDUE: 'bg-red-100 text-red-800',
            DRAFT: 'bg-gray-100 text-gray-800'
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    const getBillingTypeColor = (type) => {
        const colors = {
            'Running Account': 'bg-blue-100 text-blue-800',
            'Milestone': 'bg-purple-100 text-purple-800',
            'Progress': 'bg-indigo-100 text-indigo-800'
        };
        return colors[type] || 'bg-gray-100 text-gray-800';
    };

    const filteredInvoices = invoices.filter(invoice => {
        const matchesSearch = invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            invoice.projectName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTab = activeTab === 'all' || invoice.status.toLowerCase() === activeTab;
        return matchesSearch && matchesTab;
    });

    return (
        <div className="space-y-6">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Billing & Invoices</h1>
                    <p className="text-gray-500 mt-1">Manage construction billing and payments</p>
                </div>
                <Button icon={Plus}>
                    Create Invoice
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <Card className="border-l-4 border-blue-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Total Invoices</p>
                                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalInvoices}</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Receipt className="text-blue-600" size={24} />
                            </div>
                        </div>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <Card className="border-l-4 border-green-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                                <p className="text-3xl font-bold text-gray-900 mt-2">
                                    ₹{(stats.totalAmount / 10000000).toFixed(1)}Cr
                                </p>
                            </div>
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <DollarSign className="text-green-600" size={24} />
                            </div>
                        </div>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <Card className="border-l-4 border-orange-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Pending</p>
                                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.pending}</p>
                            </div>
                            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                <Clock className="text-orange-600" size={24} />
                            </div>
                        </div>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <Card className="border-l-4 border-red-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Overdue</p>
                                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.overdue}</p>
                            </div>
                            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                <AlertCircle className="text-red-600" size={24} />
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </div>

            {/* Filters and Search */}
            <Card>
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                    {/* Tabs */}
                    <div className="flex gap-2">
                        {['all', 'paid', 'pending', 'overdue'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                                    activeTab === tab
                                        ? 'bg-orange-500 text-white'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Search */}
                    <div className="relative w-full md:w-auto md:min-w-[300px]">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search invoices..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                        />
                    </div>
                </div>
            </Card>

            {/* Invoice List */}
            <div className="space-y-4">
                {filteredInvoices.map((invoice, index) => (
                    <motion.div
                        key={invoice.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="hover:shadow-lg transition-shadow">
                            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                                {/* Invoice Info */}
                                <div className="flex-1">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Receipt className="text-blue-600" size={24} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg text-gray-900">{invoice.id}</h3>
                                            <p className="text-gray-600">{invoice.projectName}</p>
                                            <p className="text-sm text-gray-500">{invoice.clientName}</p>
                                            <div className="flex gap-2 mt-2">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getBillingTypeColor(invoice.type)}`}>
                                                    {invoice.type}
                                                </span>
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(invoice.status)}`}>
                                                    {invoice.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Amount & Dates */}
                                <div className="text-right">
                                    <p className="text-2xl font-bold text-gray-900">
                                        ₹{invoice.amount.toLocaleString('en-IN')}
                                    </p>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Due: {new Date(invoice.dueDate).toLocaleDateString()}
                                    </p>
                                    {invoice.paidDate && (
                                        <p className="text-sm text-green-600">
                                            Paid: {new Date(invoice.paidDate).toLocaleDateString()}
                                        </p>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors">
                                        <Eye size={20} className="text-blue-600" />
                                    </button>
                                    <button className="p-2 hover:bg-green-50 rounded-lg transition-colors">
                                        <Download size={20} className="text-green-600" />
                                    </button>
                                    <button className="p-2 hover:bg-orange-50 rounded-lg transition-colors">
                                        <Edit size={20} className="text-orange-600" />
                                    </button>
                                    <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                                        <Trash2 size={20} className="text-red-600" />
                                    </button>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}

                {filteredInvoices.length === 0 && (
                    <Card>
                        <div className="text-center py-12">
                            <Receipt size={64} className="mx-auto text-gray-400 mb-4" />
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">No invoices found</h3>
                            <p className="text-gray-500 mb-6">Create your first invoice to get started</p>
                            <Button icon={Plus}>Create Invoice</Button>
                        </div>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default Billing;