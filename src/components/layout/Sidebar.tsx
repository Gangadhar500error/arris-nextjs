'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LuLayoutDashboard,
    LuUsers,
    LuShield,
    LuBuilding2,
    LuFolderKanban,
    LuUserCheck,
    LuTruck,
    LuPackage,
    LuDollarSign,
    LuCreditCard,
    LuFileText,
    LuReceipt,
    LuFolderOpen,
    LuChartBar,
    LuBell,
    LuTicketCheck,
    LuSettings,
    LuLock,
    LuPlug,
    LuCircleUser,
    LuLogOut,
    LuChevronLeft,
    LuHardHat
} from 'react-icons/lu';
import { cn } from '@/lib/utils';

const menuSections = [
    {
        label: "Main",
        items: [
            { title: "Dashboard", icon: LuLayoutDashboard, path: "/dashboard" },
            { title: "Users", icon: LuUsers, path: "/users" },
            { title: "Roles & Permissions", icon: LuShield, path: "/roles" },
        ],
    },
    {
        label: "Management",
        items: [
            { title: "Companies", icon: LuBuilding2, path: "/companies" },
            { title: "Projects", icon: LuFolderKanban, path: "/projects" },
            { title: "Clients", icon: LuUserCheck, path: "/clients" },
            { title: "Vendors", icon: LuTruck, path: "/vendors" },
            { title: "Materials", icon: LuPackage, path: "/materials" },
        ],
    },
    {
        label: "Finance",
        items: [
            { title: "Revenue", icon: LuDollarSign, path: "/revenue" },
            { title: "Subscriptions", icon: LuCreditCard, path: "/subscriptions" },
            { title: "Invoices", icon: LuFileText, path: "/invoices" },
            { title: "Transactions", icon: LuReceipt, path: "/transactions" },
        ],
    },
    {
        label: "System",
        items: [
            { title: "Documents", icon: LuFolderOpen, path: "/documents" },
            { title: "Reports", icon: LuChartBar, path: "/reports" },
            { title: "Notifications", icon: LuBell, path: "/notifications" },
            { title: "Support Tickets", icon: LuTicketCheck, path: "/tickets" },
            { title: "Settings", icon: LuSettings, path: "/settings" },
            { title: "Security", icon: LuLock, path: "/security" },
            { title: "Integrations", icon: LuPlug, path: "/integrations" },
        ],
    },
];

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    isCollapsed: boolean;
    onToggle: () => void;
}

export const Sidebar = ({ isOpen, onClose, isCollapsed, onToggle }: SidebarProps) => {
    const pathname = usePathname();

    return (
        <>
            {/* Mobile Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={cn(
                    "fixed left-0 top-0 z-50 h-screen bg-sidebar text-sidebar-foreground transition-all duration-300 flex flex-col border-r border-sidebar-border shadow-sm",
                    isCollapsed ? "w-[68px]" : "w-[260px]",
                    isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                )}
            >
                {/* Logo */}
                <div className="flex items-center gap-3 px-4 h-24 border-b border-sidebar-border shrink-0">
                    <div className="w-40 h-20 flex items-center justify-center mx-auto">
                       <img src="/arris-new.png" alt="ARRIS" className="w-full h-full" />
                    </div>
                    
                    <button
                        onClick={onToggle}
                        className={cn(
                            "ml-auto p-1.5 rounded-md hover:bg-sidebar-accent transition-colors hidden lg:flex",
                            isCollapsed && "ml-0"
                        )}
                    >
                        <LuChevronLeft
                            className={cn(
                                "w-4 h-4 transition-transform text-sidebar-foreground",
                                isCollapsed && "rotate-180"
                            )}
                        />
                    </button>
                    <button
                        onClick={onClose}
                        className="lg:hidden p-1.5 rounded-md hover:bg-sidebar-accent transition-colors"
                    >
                        <LuChevronLeft className="w-4 h-4" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-6">
                    {menuSections.map((section) => (
                        <div key={section.label}>
                            {!isCollapsed && (
                                <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/50">
                                    {section.label}
                                </p>
                            )}
                            <ul className="space-y-0.5">
                                {section.items.map((item) => {
                                    const active = pathname.startsWith(item.path);
                                    return (
                                        <li key={item.path}>
                                            <Link
                                                href={item.path}
                                                onClick={() => {
                                                    if (window.innerWidth < 1024) onClose();
                                                }}
                                                className={cn(
                                                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all group",
                                                    active
                                                        ? "bg-primary text-white font-medium shadow-md shadow-orange-100"
                                                        : "hover:bg-sidebar-accent text-sidebar-foreground hover:text-sidebar-accent-foreground"
                                                )}
                                            >
                                                <item.icon className={cn(
                                                    "w-5 h-5 shrink-0",
                                                    active ? "text-white" : "group-hover:text-primary transition-colors"
                                                )} />
                                                {!isCollapsed && <span className="truncate">{item.title}</span>}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </nav>

                {/* Footer */}
                <div className="border-t border-sidebar-border p-2 shrink-0 space-y-0.5">
                    <Link
                        href="/profile"
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-sidebar-accent transition-colors group"
                    >
                        <LuCircleUser className="w-5 h-5 shrink-0 group-hover:text-primary transition-colors" />
                        {!isCollapsed && <span>Profile</span>}
                    </Link>
                    <Link
                        href="/login"
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-sidebar-accent text-red-500 transition-colors group"
                    >
                        <LuLogOut className="w-5 h-5 shrink-0 group-hover:text-red-600 transition-colors" />
                        {!isCollapsed && <span>Logout</span>}
                    </Link>
                </div>
            </aside>
        </>
    );
};
