'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from "@/lib/utils";
import {
    LuLayoutDashboard,
    LuHardHat,
    LuPlus,
    LuFileText,
    LuCheck,
    LuTrendingUp,
    LuUsers,
    LuBuilding2,
    LuPackage,
    LuShoppingCart,
    LuTruck,
    LuDollarSign,
    LuReceipt,
    LuCreditCard,
    LuFolder,
    LuChartBar,
    LuBell,
    LuMessageSquare,
    LuSettings,
    LuShield,
    LuUser
} from 'react-icons/lu';

interface CompanyAdminSidebarProps {
    isCollapsed: boolean;
    onToggle: () => void;
}

export const CompanyAdminSidebar = ({ isCollapsed, onToggle }: CompanyAdminSidebarProps) => {
    const pathname = usePathname();

    const menuItems = [
        {
            title: 'Atlas Dashboard',
            icon: LuLayoutDashboard,
            href: '/company-admin/dashboard',
            color: 'text-blue-600'
        }
    ];

    const projectItems = [
        {
            title: 'Projects',
            icon: LuHardHat,
            href: '/company-admin/projects',
            color: 'text-orange-600'
        },
        {
            title: 'Create Project',
            icon: LuPlus,
            href: '/company-admin/projects/create',
            color: 'text-green-600'
        },
        // {
        //     title: 'Project Details',
        //     icon: LuFileText,
        //     href: '/company-admin/projects/details',
        //     color: 'text-purple-600'
        // },
        {
            title: 'Tasks Management',
            icon: LuCheck,
            href: '/company-admin/tasks',
            color: 'text-indigo-600'
        },
        {
            title: 'Site Progress',
            icon: LuTrendingUp,
            href: '/company-admin/site-progress',
            color: 'text-cyan-600'
        }
    ];

    const managementItems = [
        {
            title: 'Team Management',
            icon: LuUsers,
            href: '/company-admin/team',
            color: 'text-blue-600'
        },
        {
            title: 'Clients Management',
            icon: LuBuilding2,
            href: '/company-admin/clients/list',
            color: 'text-emerald-600'
        }
    ];

    const materialItems = [
        {
            title: 'Materials Inventory',
            icon: LuPackage,
            href: '/company-admin/materials',
            color: 'text-amber-600'
        },
        {
            title: 'Material Requests',
            icon: LuShoppingCart,
            href: '/company-admin/materials/requests',
            color: 'text-orange-600'
        },
        {
            title: 'Vendors',
            icon: LuTruck,
            href: '/company-admin/vendors',
            color: 'text-slate-600'
        }
    ];

    const financialItems = [
        {
            title: 'Budgets',
            icon: LuDollarSign,
            href: '/company-admin/budgets',
            color: 'text-green-600'
        },
        {
            title: 'Expenses',
            icon: LuReceipt,
            href: '/company-admin/expenses',
            color: 'text-red-600'
        },
        {
            title: 'Invoices',
            icon: LuFileText,
            href: '/company-admin/invoices',
            color: 'text-purple-600'
        },
        {
            title: 'Payments',
            icon: LuCreditCard,
            href: '/company-admin/payments',
            color: 'text-blue-600'
        }
    ];

    const documentItems = [
        {
            title: 'Documents',
            icon: LuFolder,
            href: '/company-admin/documents',
            color: 'text-slate-600'
        },
        {
            title: 'Reports',
            icon: LuChartBar,
            href: '/company-admin/reports',
            color: 'text-indigo-600'
        }
    ];

    const communicationItems = [
        {
            title: 'Notifications',
            icon: LuBell,
            href: '/company-admin/notifications',
            color: 'text-amber-600'
        },
        {
            title: 'Messages',
            icon: LuMessageSquare,
            href: '/company-admin/messages',
            color: 'text-cyan-600'
        }
    ];

    const settingsItems = [
        {
            title: 'Company Settings',
            icon: LuSettings,
            href: '/company-admin/settings/company',
            color: 'text-slate-600'
        },
        {
            title: 'Security',
            icon: LuShield,
            href: '/company-admin/settings/security',
            color: 'text-red-600'
        },
        {
            title: 'Profile',
            icon: LuUser,
            href: '/company-admin/settings/profile',
            color: 'text-blue-600'
        }
    ];

    const renderMenuSection = (title: string, items: any[]) => (
        <div className="px-3 mb-6">
            {!isCollapsed && (
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    {title}
                </h3>
            )}
            
            <div className="space-y-1">
                {items.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group",
                                isActive
                                    ? "bg-blue-50 text-blue-600 font-medium"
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
                                <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full"></div>
                            )}
                        </Link>
                    );
                })}
            </div>
        </div>
    );

    return (
        <aside className={cn(
            "fixed top-0 left-0 z-40 h-screen bg-white border-r border-slate-200 transition-all duration-300 overflow-y-auto",
            isCollapsed ? "w-20" : "w-72"
        )}>
            {/* Logo */}
            <div className="flex items-center gap-3 px-4 h-16 border-b border-slate-200 shrink-0">
                <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center shrink-0 shadow-lg">
                    <LuBuilding2 className="w-5 h-5 text-white" />
                </div>
                {!isCollapsed && (
                    <span className="font-bold text-lg text-slate-800 truncate tracking-tight">
                        Atlas Portal
                    </span>
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4">
                {renderMenuSection('Main', menuItems)}
                {renderMenuSection('Projects', projectItems)}
                {renderMenuSection('Management', managementItems)}
                {renderMenuSection('Materials', materialItems)}
                {renderMenuSection('Financial', financialItems)}
                {renderMenuSection('Documents', documentItems)}
                {renderMenuSection('Communication', communicationItems)}
                {renderMenuSection('Settings', settingsItems)}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-slate-200 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <LuHardHat className="w-4 h-4 text-blue-600" />
                    </div>
                    {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-slate-800 truncate">Atlas</p>
                            <p className="text-xs text-slate-500 truncate">Construction Co.</p>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );
};
