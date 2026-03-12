'use client';

import React from 'react';
import { ClientSidebar } from '@/components/layout/ClientSidebar';
import { ClientNavbar } from '@/components/layout/ClientNavbar';
import { cn } from "@/lib/utils";

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);

    return (
        <div className="min-h-screen bg-slate-50">
            <ClientSidebar 
                isCollapsed={sidebarCollapsed} 
                onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
            />
            <div className={cn(
                "transition-all duration-300",
                sidebarCollapsed ? "lg:ml-20" : "lg:ml-72"
            )}>
                <ClientNavbar onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)} />
                <main className="pt-24 px-6 sm:px-10 pb-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
