'use client';

import React from 'react';
import { LuSearch, LuBell, LuUser, LuLogOut, LuMenu } from 'react-icons/lu';
import { Button } from '../ui/Button';
import RoleDropdown from '../ui/RoleDropdown';

export const Navbar = ({ onMenuClick }: { onMenuClick: () => void }) => {
    const handleRoleChange = (role: string) => {
        if (role === 'client') {
            window.location.href = '/client/dashboard';
        } else if (role === 'company-admin') {
            window.location.href = '/company-admin/dashboard';
        } else {
            window.location.href = '/dashboard';
        }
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

                <div className="relative max-w-md w-full hidden sm:block">
                    <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search everything..."
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-6">
                <RoleDropdown onRoleChange={handleRoleChange} />

                <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-slate-800 leading-none">Super Admin</p>
                        <p className="text-xs text-slate-500 mt-1">naresh@arris.com</p>
                    </div>
                    <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 border border-slate-200 hover:border-primary transition-colors cursor-pointer overflow-hidden">
                        <LuUser size={20} />
                    </div>
                </div>
            </div>
        </header>
    );
};
