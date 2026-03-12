'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from "@/lib/utils";
import { IconType } from "react-icons";

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: IconType;
    trend?: string;
    trendUp?: boolean;
    linkTo?: string;
    className?: string;
}

const StatsCard = ({ title, value, icon: Icon, trend, trendUp, linkTo, className }: StatsCardProps) => {
    const content = (
        <div className={cn("stat-card group h-full", linkTo && "cursor-pointer", className)}>
            <div className="flex items-start justify-between h-full">
                <div className="flex flex-col h-full justify-between">
                    <div>
                        <p className="text-sm text-slate-500 font-medium">{title}</p>
                        <p className="text-3xl font-bold mt-1 text-slate-800">{value}</p>
                    </div>
                    {trend && (
                        <p className={cn("text-xs mt-2 font-bold flex items-center gap-1", trendUp ? "text-success" : "text-destructive")}>
                            {trendUp ? "↑" : "↓"} {trend}
                        </p>
                    )}
                </div>
                <div className="p-3 rounded-xl bg-orange-50 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 border border-orange-100 shadow-sm flex-shrink-0">
                    <Icon className="w-6 h-6" />
                </div>
            </div>
        </div>
    );

    if (linkTo) return <Link href={linkTo} className="block h-full">{content}</Link>;
    return content;
};

export default StatsCard;
