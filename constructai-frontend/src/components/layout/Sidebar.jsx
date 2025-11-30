import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    FolderKanban,
    Receipt,
    ShoppingCart,
    FileText,
    Users,
    BarChart3,
    ChevronLeft
} from 'lucide-react';
import useStore from '../../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = () => {
    const { sidebarOpen, toggleSidebar } = useStore();

    const menuItems = [
        { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/projects', icon: FolderKanban, label: 'Projects' },
        { path: '/billing', icon: Receipt, label: 'Billing' },
        { path: '/procurement', icon: ShoppingCart, label: 'Procurement' },
        { path: '/rfi', icon: FileText, label: 'RFI' },
        { path: '/resources', icon: Users, label: 'Resources' },
        { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleSidebar}
                        className="fixed inset-0 bg-black/50 z-20 lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{ x: sidebarOpen ? 0 : -280 }}
                transition={{ type: 'spring', damping: 20 }}
                className="fixed left-0 top-0 h-full w-70 bg-construction-blue-900 text-white z-30 lg:relative lg:translate-x-0"
            >
                {/* Logo */}
                <div className="p-6 border-b border-construction-blue-500 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-construction-orange-500 rounded-lg flex items-center justify-center font-bold text-xl">
                            C
                        </div>
                        <div>
                            <h2 className="font-bold text-lg">ConstructAI</h2>
                            <p className="text-xs text-construction-blue-100">ERP System</p>
                        </div>
                    </div>
                    <button
                        onClick={toggleSidebar}
                        className="p-2 hover:bg-construction-blue-500 rounded-lg transition-colors lg:hidden"
                    >
                        <ChevronLeft size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="p-4">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
                                    isActive
                                        ? 'bg-construction-orange-500 text-white shadow-lg'
                                        : 'text-construction-blue-100 hover:bg-construction-blue-500 hover:text-white'
                                }`
                            }
                        >
                            <item.icon size={20} />
                            <span className="font-medium">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>
            </motion.aside>
        </>
    );
};

export default Sidebar;