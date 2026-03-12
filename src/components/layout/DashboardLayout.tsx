'use client';

import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { clsx } from 'clsx';

export const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <div className="min-h-screen bg-[#f8fafc]">
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                isCollapsed={isCollapsed}
                onToggle={() => setIsCollapsed(!isCollapsed)}
            />

            <div className={clsx(
                "flex flex-col min-h-screen transition-all duration-300",
                isCollapsed ? "lg:ml-[68px]" : "lg:ml-[260px]"
            )}>
                <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

                <main className="flex-1 mt-16 p-6 lg:p-6 max-w-[1600px] mx-auto w-full">
                    {children}
                </main>
            </div>
        </div>
    );
};
