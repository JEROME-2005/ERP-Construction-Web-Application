import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Users, Wrench, Truck, HardHat, Calendar, MapPin, Phone, Mail, MoreVertical } from 'lucide-react';

const Resources = () => {
    const [activeTab, setActiveTab] = useState('labor');
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Mock data - Replace with API calls
    const [laborResources, setLaborResources] = useState([
        {
            id: 1,
            name: 'John Smith',
            role: 'Site Supervisor',
            skills: ['Leadership', 'Safety', 'Planning'],
            status: 'AVAILABLE',
            project: null,
            phone: '+1-555-0101',
            email: 'john.smith@company.com',
            hourlyRate: 45,
            experience: '10 years'
        },
        {
            id: 2,
            name: 'Maria Garcia',
            role: 'Carpenter',
            skills: ['Carpentry', 'Finishing', 'Framing'],
            status: 'ASSIGNED',
            project: 'Skyline Tower',
            phone: '+1-555-0102',
            email: 'maria.garcia@company.com',
            hourlyRate: 35,
            experience: '7 years'
        },
        {
            id: 3,
            name: 'David Chen',
            role: 'Electrician',
            skills: ['Wiring', 'Installation', 'Troubleshooting'],
            status: 'ASSIGNED',
            project: 'Green Valley Homes',
            phone: '+1-555-0103',
            email: 'david.chen@company.com',
            hourlyRate: 40,
            experience: '8 years'
        },
        {
            id: 4,
            name: 'Sarah Johnson',
            role: 'Mason',
            skills: ['Bricklaying', 'Concrete', 'Plastering'],
            status: 'ON_LEAVE',
            project: null,
            phone: '+1-555-0104',
            email: 'sarah.johnson@company.com',
            hourlyRate: 38,
            experience: '12 years'
        }
    ]);

    const [equipment, setEquipment] = useState([
        {
            id: 1,
            name: 'Excavator CAT 320',
            type: 'Heavy Machinery',
            status: 'IN_USE',
            project: 'Urban Plaza',
            location: 'Site A - Block 3',
            condition: 'EXCELLENT',
            lastMaintenance: '2025-11-01'
        },
        {
            id: 2,
            name: 'Concrete Mixer',
            type: 'Construction Equipment',
            status: 'AVAILABLE',
            project: null,
            location: 'Warehouse',
            condition: 'GOOD',
            lastMaintenance: '2025-10-15'
        },
        {
            id: 3,
            name: 'Tower Crane TC-5013',
            type: 'Heavy Machinery',
            status: 'IN_USE',
            project: 'Skyline Tower',
            location: 'Site B - Central',
            condition: 'GOOD',
            lastMaintenance: '2025-10-20'
        },
        {
            id: 4,
            name: 'Welding Machine',
            type: 'Tools',
            status: 'MAINTENANCE',
            project: null,
            location: 'Workshop',
            condition: 'FAIR',
            lastMaintenance: '2025-09-30'
        }
    ]);

    const [vehicles, setVehicles] = useState([
        {
            id: 1,
            name: 'Dump Truck DT-101',
            type: 'Transport',
            status: 'ACTIVE',
            driver: 'Mike Wilson',
            project: 'Green Valley Homes',
            lastService: '2025-11-05',
            nextService: '2025-12-05'
        },
        {
            id: 2,
            name: 'Pickup Truck PT-205',
            type: 'Light Vehicle',
            status: 'ACTIVE',
            driver: 'Lisa Brown',
            project: 'Skyline Tower',
            lastService: '2025-10-28',
            nextService: '2025-11-28'
        },
        {
            id: 3,
            name: 'Material Truck MT-302',
            type: 'Transport',
            status: 'MAINTENANCE',
            driver: null,
            project: null,
            lastService: '2025-11-10',
            nextService: '2025-12-10'
        }
    ]);

    const stats = [
        {
            label: 'Total Workers',
            value: '156',
            change: '12 available',
            icon: Users,
            color: 'text-blue-600',
            bgColor: 'bg-blue-100'
        },
        {
            label: 'Equipment',
            value: '42',
            change: '38 operational',
            icon: Wrench,
            color: 'text-green-600',
            bgColor: 'bg-green-100'
        },
        {
            label: 'Vehicles',
            value: '18',
            change: '15 active',
            icon: Truck,
            color: 'text-purple-600',
            bgColor: 'bg-purple-100'
        },
        {
            label: 'Utilization',
            value: '87%',
            change: '+5% this month',
            icon: HardHat,
            color: 'text-orange-600',
            bgColor: 'bg-orange-100'
        }
    ];

    const getStatusBadge = (status) => {
        const styles = {
            AVAILABLE: 'bg-green-100 text-green-800',
            ASSIGNED: 'bg-blue-100 text-blue-800',
            ON_LEAVE: 'bg-yellow-100 text-yellow-800',
            IN_USE: 'bg-blue-100 text-blue-800',
            MAINTENANCE: 'bg-orange-100 text-orange-800',
            ACTIVE: 'bg-green-100 text-green-800',
            EXCELLENT: 'bg-green-100 text-green-800',
            GOOD: 'bg-blue-100 text-blue-800',
            FAIR: 'bg-yellow-100 text-yellow-800'
        };
        return styles[status] || 'bg-gray-100 text-gray-800';
    };

    const filterResources = (resources) => {
        return resources.filter(resource => {
            const searchMatch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (resource.role && resource.role.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (resource.type && resource.type.toLowerCase().includes(searchTerm.toLowerCase()));
            const statusMatch = statusFilter === 'ALL' || resource.status === statusFilter;
            return searchMatch && statusMatch;
        });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Resource Management</h1>
                    <p className="text-gray-500 mt-1">Manage labor, equipment, and vehicles</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex items-center gap-2"
                >
                    <Plus size={18} />
                    Add Resource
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
                {['labor', 'equipment', 'vehicles'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 font-medium transition-colors capitalize ${
                            activeTab === tab
                                ? 'text-orange-500 border-b-2 border-orange-500'
                                : 'text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Filters */}
            <div className="glass p-4 rounded-lg flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder={`Search ${activeTab}...`}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <Filter size={20} className="text-gray-400" />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    >
                        <option value="ALL">All Status</option>
                        {activeTab === 'labor' && (
                            <>
                                <option value="AVAILABLE">Available</option>
                                <option value="ASSIGNED">Assigned</option>
                                <option value="ON_LEAVE">On Leave</option>
                            </>
                        )}
                        {activeTab === 'equipment' && (
                            <>
                                <option value="AVAILABLE">Available</option>
                                <option value="IN_USE">In Use</option>
                                <option value="MAINTENANCE">Maintenance</option>
                            </>
                        )}
                        {activeTab === 'vehicles' && (
                            <>
                                <option value="ACTIVE">Active</option>
                                <option value="MAINTENANCE">Maintenance</option>
                            </>
                        )}
                    </select>
                </div>
            </div>

            {/* Content */}
            {activeTab === 'labor' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filterResources(laborResources).map((worker, index) => (
                        <motion.div
                            key={worker.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="glass p-6 rounded-lg hover:shadow-lg transition-shadow"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                                        <Users className="text-orange-600" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">{worker.name}</h3>
                                        <p className="text-sm text-gray-500">{worker.role}</p>
                                    </div>
                                </div>
                                <button className="text-gray-400 hover:text-gray-600">
                                    <MoreVertical size={20} />
                                </button>
                            </div>

                            <div className="space-y-2 mb-4">
                                <div className="flex items-center gap-2 text-sm">
                                    <Phone size={14} className="text-gray-400" />
                                    <span className="text-gray-600">{worker.phone}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Mail size={14} className="text-gray-400" />
                                    <span className="text-gray-600">{worker.email}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Calendar size={14} className="text-gray-400" />
                                    <span className="text-gray-600">{worker.experience}</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1 mb-3">
                                {worker.skills.map(skill => (
                                    <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(worker.status)}`}>
                                    {worker.status.replace('_', ' ')}
                                </span>
                                <span className="text-sm font-bold text-gray-900">${worker.hourlyRate}/hr</span>
                            </div>

                            {worker.project && (
                                <p className="text-xs text-gray-500 mt-2">Assigned to: {worker.project}</p>
                            )}
                        </motion.div>
                    ))}
                </div>
            )}

            {activeTab === 'equipment' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filterResources(equipment).map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="glass p-6 rounded-lg hover:shadow-lg transition-shadow"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                        <Wrench className="text-green-600" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                                        <p className="text-sm text-gray-500">{item.type}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2 mb-4">
                                <div className="flex items-center gap-2 text-sm">
                                    <MapPin size={14} className="text-gray-400" />
                                    <span className="text-gray-600">{item.location}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Calendar size={14} className="text-gray-400" />
                                    <span className="text-gray-600">Last: {item.lastMaintenance}</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(item.status)}`}>
                                    {item.status.replace('_', ' ')}
                                </span>
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(item.condition)}`}>
                                    {item.condition}
                                </span>
                            </div>

                            {item.project && (
                                <p className="text-xs text-gray-500 mt-2">Used in: {item.project}</p>
                            )}
                        </motion.div>
                    ))}
                </div>
            )}

            {activeTab === 'vehicles' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filterResources(vehicles).map((vehicle, index) => (
                        <motion.div
                            key={vehicle.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="glass p-6 rounded-lg hover:shadow-lg transition-shadow"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                                        <Truck className="text-purple-600" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">{vehicle.name}</h3>
                                        <p className="text-sm text-gray-500">{vehicle.type}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2 mb-4">
                                {vehicle.driver && (
                                    <div className="flex items-center gap-2 text-sm">
                                        <Users size={14} className="text-gray-400" />
                                        <span className="text-gray-600">{vehicle.driver}</span>
                                    </div>
                                )}
                                <div className="flex items-center gap-2 text-sm">
                                    <Calendar size={14} className="text-gray-400" />
                                    <span className="text-gray-600">Last: {vehicle.lastService}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Calendar size={14} className="text-gray-400" />
                                    <span className="text-gray-600">Next: {vehicle.nextService}</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(vehicle.status)}`}>
                                    {vehicle.status}
                                </span>
                            </div>

                            {vehicle.project && (
                                <p className="text-xs text-gray-500 mt-2">Assigned to: {vehicle.project}</p>
                            )}
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Resources;