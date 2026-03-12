'use client';

import React from 'react';
import { CompanyAdminSidebar } from '@/components/layout/CompanyAdminSidebar';
import { CompanyAdminNavbar } from '@/components/layout/CompanyAdminNavbar';
import { cn } from "@/lib/utils";

export default function CompanyAdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);

    return (
        <div className="min-h-screen bg-slate-50">
            <CompanyAdminSidebar 
                isCollapsed={sidebarCollapsed} 
                onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
            />
            <div className={cn(
                "transition-all duration-300",
                sidebarCollapsed ? "lg:ml-20" : "lg:ml-72"
            )}>
                <CompanyAdminNavbar onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)} />
                <main className="pt-24 px-6 sm:px-10 pb-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
