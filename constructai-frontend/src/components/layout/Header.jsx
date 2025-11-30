import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import useStore from '../../store/useStore';

const Header = () => {
    const { toggleSidebar } = useStore();

    return (
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
            {/* Left */}
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleSidebar}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
                >
                    <Menu size={24} />
                </button>

                <h1 className="text-2xl font-bold text-blue-900">
                    ConstructAI ERP
                </h1>
            </div>

            {/* Center - Search */}
            <div className="hidden md:flex items-center flex-1 max-w-2xl mx-8">
                <div className="relative w-full">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search projects, invoices, RFIs..."
                        className="w-full pl-10 pr-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 transition-colors"
                    />
                </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
                <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Bell size={24} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                <div className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                        JD
                    </div>
                    <div className="hidden lg:block">
                        <p className="text-sm font-semibold">John Doe</p>
                        <p className="text-xs text-gray-500">Project Manager</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;