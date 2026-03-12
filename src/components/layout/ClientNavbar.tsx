'use client';

import React, { useState } from 'react';
import { LuSearch, LuUser, LuMenu, LuBell, LuArrowLeft } from 'react-icons/lu';
import { Button } from '../ui/Button';
import RoleDropdown from '../ui/RoleDropdown';

export const ClientNavbar = ({ onMenuClick }: { onMenuClick: () => void }) => {
    const [currentRole, setCurrentRole] = useState<'super-admin' | 'company-admin' | 'client'>('client');

    const handleRoleChange = (role: string) => {
        setCurrentRole(role as 'super-admin' | 'company-admin' | 'client');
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
                        placeholder="Search projects..."
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 transition-all text-sm"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-6">
                <RoleDropdown onRoleChange={handleRoleChange} />

                <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-slate-800 leading-none">Client User</p>
                        <p className="text-xs text-slate-500 mt-1">client@company.com</p>
                    </div>
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600 border border-green-200 hover:border-green-600 transition-colors cursor-pointer overflow-hidden">
                        <LuUser size={20} />
                    </div>
                </div>
            </div>
        </header>
    );
};
