import React from 'react';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
    status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
    const getStatusStyles = (status: string) => {
        const s = status.toLowerCase();
        if (s.includes('active') || s.includes('progress') || s.includes('verified') || s.includes('completed')) {
            return 'bg-green-50 text-green-700 border-green-100';
        }
        if (s.includes('pending') || s.includes('planning') || s.includes('waiting')) {
            return 'bg-amber-50 text-amber-700 border-amber-100';
        }
        if (s.includes('inactive') || s.includes('suspended') || s.includes('delayed') || s.includes('cancelled')) {
            return 'bg-red-50 text-red-700 border-red-100';
        }
        return 'bg-slate-50 text-slate-700 border-slate-100';
    };

    return (
        <span className={cn(
            "px-2.5 py-0.5 rounded-full text-xs font-semibold border",
            getStatusStyles(status)
        )}>
            {status}
        </span>
    );
}
