import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    FileText, Plus, Search, Clock, CheckCircle, AlertCircle,
    XCircle, MessageSquare, Paperclip, User, Calendar
} from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const RFI = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    // Mock RFI data
    const rfis = [
        {
            id: 'RFI-001',
            title: 'Clarification on Foundation Depth',
            project: 'Finanace Building',
            projectCode: 'PROJ-001',
            status: 'OPEN',
            priority: 'HIGH',
            createdBy: 'Site Engineer A',
            assignedTo: 'Architect John',
            createdDate: '2024-01-10',
            dueDate: '2024-01-15',
            responses: 2,
            attachments: 3
        },
        {
            id: 'RFI-002',
            title: 'MEP Coordination Issue - Floor 3',
            project: 'Commercial Complex',
            projectCode: 'PROJ-002',
            status: 'IN_PROGRESS',
            priority: 'CRITICAL',
            createdBy: 'MEP Engineer',
            assignedTo: 'Consultant B',
            createdDate: '2024-01-08',
            dueDate: '2024-01-12',
            responses: 5,
            attachments: 7
        },
        {
            id: 'RFI-003',
            title: 'Material Specification Change',
            project: 'Residential Tower',
            projectCode: 'PROJ-003',
            status: 'RESOLVED',
            priority: 'MEDIUM',
            createdBy: 'Procurement Manager',
            assignedTo: 'Architect Smith',
            createdDate: '2024-01-05',
            dueDate: '2024-01-10',
            responses: 8,
            attachments: 4
        },
        {
            id: 'RFI-004',
            title: 'Drawing Discrepancy - Block B',
            project: 'Finanace Building',
            projectCode: 'PROJ-001',
            status: 'CLOSED',
            priority: 'LOW',
            createdBy: 'Site Engineer B',
            assignedTo: 'Architect John',
            createdDate: '2024-01-01',
            dueDate: '2024-01-08',
            responses: 12,
            attachments: 6
        }
    ];

    // Calculate stats
    const stats = {
        total: rfis.length,
        open: rfis.filter(r => r.status === 'OPEN').length,
        inProgress: rfis.filter(r => r.status === 'IN_PROGRESS').length,
        resolved: rfis.filter(r => r.status === 'RESOLVED').length
    };

    const getStatusConfig = (status) => {
        const config = {
            OPEN: { color: 'bg-orange-100 text-orange-800', icon: AlertCircle, label: 'Open' },
            IN_PROGRESS: { color: 'bg-blue-100 text-blue-800', icon: Clock, label: 'In Progress' },
            RESOLVED: { color: 'bg-green-100 text-green-800', icon: CheckCircle, label: 'Resolved' },
            CLOSED: { color: 'bg-gray-100 text-gray-800', icon: XCircle, label: 'Closed' }
        };
        return config[status] || config.OPEN;
    };

    const getPriorityColor = (priority) => {
        const colors = {
            CRITICAL: 'bg-red-100 text-red-800 border-red-300',
            HIGH: 'bg-orange-100 text-orange-800 border-orange-300',
            MEDIUM: 'bg-yellow-100 text-yellow-800 border-yellow-300',
            LOW: 'bg-blue-100 text-blue-800 border-blue-300'
        };
        return colors[priority] || colors.MEDIUM;
    };

    const filteredRFIs = rfis.filter(rfi => {
        const matchesSearch = rfi.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            rfi.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            rfi.project.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTab = activeTab === 'all' || rfi.status.toLowerCase().replace('_', '') === activeTab.replace('_', '');
        return matchesSearch && matchesTab;
    });

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">RFI Management</h1>
                    <p className="text-gray-500 mt-1">Request for Information tracking and resolution</p>
                </div>
                <Button icon={Plus}>
                    Create RFI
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
                                <p className="text-sm font-medium text-gray-600">Total RFIs</p>
                                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <FileText className="text-blue-600" size={24} />
                            </div>
                        </div>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <Card className="border-l-4 border-orange-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Open</p>
                                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.open}</p>
                            </div>
                            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                <AlertCircle className="text-orange-600" size={24} />
                            </div>
                        </div>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <Card className="border-l-4 border-blue-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">In Progress</p>
                                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.inProgress}</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Clock className="text-blue-600" size={24} />
                            </div>
                        </div>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <Card className="border-l-4 border-green-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Resolved</p>
                                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.resolved}</p>
                            </div>
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <CheckCircle className="text-green-600" size={24} />
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </div>

            {/* Filters */}
            <Card>
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="flex gap-2 flex-wrap">
                        {['all', 'open', 'inprogress', 'resolved'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                                    activeTab === tab
                                        ? 'bg-orange-500 text-white'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                            >
                                {tab === 'inprogress' ? 'In Progress' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-auto md:min-w-[300px]">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search RFIs..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                        />
                    </div>
                </div>
            </Card>

            {/* RFI List */}
            <div className="space-y-4">
                {filteredRFIs.map((rfi, index) => {
                    const statusConfig = getStatusConfig(rfi.status);
                    const StatusIcon = statusConfig.icon;

                    return (
                        <motion.div
                            key={rfi.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                                <div className="space-y-4">
                                    {/* Header Row */}
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex items-start gap-4 flex-1">
                                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                                <FileText className="text-blue-600" size={24} />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="font-bold text-lg text-gray-900">{rfi.id}</h3>
                                                    <span className={`px-2 py-1 rounded text-xs font-bold border ${getPriorityColor(rfi.priority)}`}>
                                                        {rfi.priority}
                                                    </span>
                                                </div>
                                                <p className="text-gray-900 font-medium">{rfi.title}</p>
                                                <p className="text-sm text-gray-600">{rfi.project} ({rfi.projectCode})</p>
                                            </div>
                                        </div>

                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${statusConfig.color}`}>
                                            <StatusIcon size={14} />
                                            {statusConfig.label}
                                        </span>
                                    </div>

                                    {/* Info Row */}
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
                                        <div className="flex items-center gap-2 text-sm">
                                            <User size={16} className="text-gray-400" />
                                            <div>
                                                <p className="text-gray-500">Created By</p>
                                                <p className="font-medium text-gray-900">{rfi.createdBy}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 text-sm">
                                            <User size={16} className="text-orange-500" />
                                            <div>
                                                <p className="text-gray-500">Assigned To</p>
                                                <p className="font-medium text-gray-900">{rfi.assignedTo}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 text-sm">
                                            <Calendar size={16} className="text-gray-400" />
                                            <div>
                                                <p className="text-gray-500">Due Date</p>
                                                <p className="font-medium text-gray-900">
                                                    {new Date(rfi.dueDate).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4 text-sm">
                                            <div className="flex items-center gap-1">
                                                <MessageSquare size={16} className="text-blue-500" />
                                                <span className="font-medium text-gray-900">{rfi.responses}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Paperclip size={16} className="text-green-500" />
                                                <span className="font-medium text-gray-900">{rfi.attachments}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    );
                })}

                {filteredRFIs.length === 0 && (
                    <Card>
                        <div className="text-center py-12">
                            <FileText size={64} className="mx-auto text-gray-400 mb-4" />
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">No RFIs found</h3>
                            <p className="text-gray-500 mb-6">Create your first RFI to get started</p>
                            <Button icon={Plus}>Create RFI</Button>
                        </div>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default RFI;