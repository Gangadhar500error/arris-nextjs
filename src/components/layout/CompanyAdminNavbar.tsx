import React, { useState } from 'react';
import { LuSearch, LuUser, LuMenu, LuArrowLeft, LuHardHat, LuBell, LuChevronDown, LuSettings, LuLogOut, LuLayoutDashboard } from 'react-icons/lu';
import { Button } from '../ui/Button';
import RoleDropdown from '../ui/RoleDropdown';

export const CompanyAdminNavbar = ({ onMenuClick }: { onMenuClick: () => void }) => {
    const [showNotifications, setShowNotifications] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);

    const handleRoleChange = (role: string) => {
        // Redirect to the appropriate dashboard
        if (role === 'client') {
            window.location.href = '/client/dashboard';
        } else if (role === 'company-admin') {
            window.location.href = '/company-admin/dashboard';
        } else {
            window.location.href = '/dashboard';
        }
    };

    const handleBackToSuperAdmin = () => {
        window.location.href = '/dashboard';
    };

    const notifications = [
        { id: 1, title: 'New project assigned', message: 'Skyline Tower Phase 2 has been assigned to you', time: '5 min ago', type: 'project' },
        { id: 2, title: 'Team member update', message: 'Rajesh Kumar completed foundation work', time: '1 hour ago', type: 'team' },
        { id: 3, title: 'Material delivery', message: 'Cement delivery scheduled for tomorrow', time: '2 hours ago', type: 'materials' },
        { id: 4, title: 'Client meeting', message: 'Meeting with Urban Developers at 3 PM', time: '3 hours ago', type: 'client' }
    ];

    return (
        <header className="fixed top-0 right-0 left-0 lg:left-72 h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 z-30 px-6 sm:px-10 flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={onMenuClick}
                    className="p-2 lg:hidden hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
                >
                    <LuMenu size={24} />
                </button>

                {/* Back to Super Admin Button */}
                <Button
                    variant="ghost"
                    onClick={handleBackToSuperAdmin}
                    className="hidden sm:flex items-center gap-2 text-slate-600 hover:text-slate-800"
                >
                    <LuArrowLeft size={16} />
                    Back to Super Admin
                </Button>

                <div className="relative max-w-md w-full hidden sm:block">
                    <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search Atlas resources..."
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all text-sm"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-6">
                <RoleDropdown onRoleChange={handleRoleChange} />

                {/* Notification Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => {
                            setShowNotifications(!showNotifications);
                            setShowUserMenu(false);
                        }}
                        className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600"
                    >
                        <LuBell size={20} />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>

                    {showNotifications && (
                        <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-lg border border-slate-200 z-50">
                            <div className="p-4 border-b border-slate-200">
                                <h3 className="font-semibold text-slate-800">Atlas Notifications</h3>
                                <p className="text-xs text-slate-500 mt-1">Stay updated with your construction activities</p>
                            </div>
                            <div className="max-h-96 overflow-y-auto">
                                {notifications.map((notification) => (
                                    <div key={notification.id} className="p-4 hover:bg-slate-50 border-b border-slate-100 last:border-b-0">
                                        <div className="flex items-start gap-3">
                                            <div className={`w-2 h-2 rounded-full mt-2 ${
                                                notification.type === 'project' ? 'bg-blue-500' :
                                                notification.type === 'team' ? 'bg-green-500' :
                                                notification.type === 'materials' ? 'bg-amber-500' :
                                                'bg-purple-500'
                                            }`}></div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-slate-800">{notification.title}</p>
                                                <p className="text-xs text-slate-600 mt-1">{notification.message}</p>
                                                <p className="text-xs text-slate-400 mt-2">{notification.time}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="p-3 border-t border-slate-200">
                                <button className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium">
                                    View All Notifications
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* User Menu Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => {
                            setShowUserMenu(!showUserMenu);
                            setShowNotifications(false);
                        }}
                        className="flex items-center gap-3 pl-4 border-l border-slate-200 hover:bg-slate-50 rounded-lg transition-colors pr-2 py-1"
                    >
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-semibold text-slate-800 leading-none">Atlas Admin</p>
                            <p className="text-xs text-slate-500 mt-1">admin@atlasconstruction.com</p>
                        </div>
                        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 border border-blue-200 hover:border-blue-600 transition-colors cursor-pointer overflow-hidden">
                            <LuHardHat size={20} />
                        </div>
                        <LuChevronDown size={14} className={`text-slate-400 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                    </button>

                    {showUserMenu && (
                        <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-lg border border-slate-200 z-50">
                            <div className="p-3 border-b border-slate-200">
                                <p className="text-sm font-semibold text-slate-800">Atlas Admin</p>
                                <p className="text-xs text-slate-500">admin@atlasconstruction.com</p>
                            </div>
                            <div className="py-2">
                                <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 text-left">
                                    <LuLayoutDashboard size={16} />
                                    Atlas Dashboard
                                </button>
                                <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 text-left">
                                    <LuUser size={16} />
                                    Profile Settings
                                </button>
                                <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 text-left">
                                    <LuSettings size={16} />
                                    Account Settings
                                </button>
                                <button 
                                    onClick={handleBackToSuperAdmin}
                                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 text-left border-t border-slate-100"
                                >
                                    <LuArrowLeft size={16} />
                                    Back to Super Admin
                                </button>
                                <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left">
                                    <LuLogOut size={16} />
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};
