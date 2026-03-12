'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from "@/lib/utils";
import {
    LuLayoutDashboard,
    LuFileText,
    LuCalendar,
    LuMessageSquare,
    LuUsers,
    LuSettings,
    LuHardHat,
    LuDollarSign,
    LuBuilding
} from 'react-icons/lu';

interface ClientSidebarProps {
    isCollapsed: boolean;
    onToggle: () => void;
}

export const ClientSidebar = ({ isCollapsed, onToggle }: ClientSidebarProps) => {
    const pathname = usePathname();

    const menuItems = [
        {
            title: 'Dashboard',
            icon: LuLayoutDashboard,
            href: '/client/dashboard',
            color: 'text-green-600'
        },
        {
            title: 'My Projects',
            icon: LuHardHat,
            href: '/client/projects',
            color: 'text-blue-600'
        },
        {
            title: 'Documents',
            icon: LuFileText,
            href: '/client/documents',
            color: 'text-purple-600'
        },
        {
            title: 'Payments',
            icon: LuDollarSign,
            href: '/client/payments',
            color: 'text-emerald-600'
        },
        {
            title: 'Schedule',
            icon: LuCalendar,
            href: '/client/schedule',
            color: 'text-indigo-600'
        },
        {
            title: 'Messages',
            icon: LuMessageSquare,
            href: '/client/messages',
            color: 'text-cyan-600'
        },
        {
            title: 'Team',
            icon: LuUsers,
            href: '/client/team',
            color: 'text-orange-600'
        }
    ];

    const bottomMenuItems = [
        {
            title: 'Settings',
            icon: LuSettings,
            href: '/client/settings',
            color: 'text-slate-500'
        }
    ];

    return (
        <aside className={cn(
            "fixed top-0 left-0 z-40 h-screen bg-white border-r border-slate-200 transition-all duration-300",
            isCollapsed ? "w-20" : "w-72"
        )}>
            {/* Logo */}
            <div className="flex items-center gap-3 px-4 h-16 border-b border-slate-200 shrink-0">
                <div className="w-9 h-9 rounded-lg bg-green-600 flex items-center justify-center shrink-0 shadow-lg">
                    <LuBuilding className="w-5 h-5 text-white" />
                </div>
                {!isCollapsed && (
                    <span className="font-bold text-lg text-slate-800 truncate tracking-tight">
                        Client Portal
                    </span>
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4">
                <div className="px-3 mb-6">
                    {!isCollapsed && (
                        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                            Menu
                        </h3>
                    )}
                    
                    <div className="space-y-1">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href;
                            
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group",
                                        isActive
                                            ? "bg-green-50 text-green-600 font-medium"
                                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"
                                    )}
                                    title={isCollapsed ? item.title : undefined}
                                >
                                    <Icon size={20} className={cn(
                                        "shrink-0",
                                        isActive ? item.color : "text-slate-400 group-hover:text-slate-600"
                                    )} />
                                    
                                    {!isCollapsed && (
                                        <span className="truncate">{item.title}</span>
                                    )}
                                    
                                    {isActive && !isCollapsed && (
                                        <div className="ml-auto w-2 h-2 bg-green-600 rounded-full"></div>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </div>

                <div className="px-3">
                    {!isCollapsed && (
                        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                            System
                        </h3>
                    )}
                    
                    <div className="space-y-1">
                        {bottomMenuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href;
                            
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group",
                                        isActive
                                            ? "bg-slate-100 text-slate-800 font-medium"
                                            : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                                    )}
                                    title={isCollapsed ? item.title : undefined}
                                >
                                    <Icon size={20} className={cn(
                                        "shrink-0",
                                        isActive ? item.color : "text-slate-400 group-hover:text-slate-500"
                                    )} />
                                    
                                    {!isCollapsed && (
                                        <span className="truncate">{item.title}</span>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-slate-200">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <LuBuilding className="w-4 h-4 text-green-600" />
                    </div>
                    {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-slate-800 truncate">Client User</p>
                            <p className="text-xs text-slate-500 truncate">Construction Co.</p>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );
};
