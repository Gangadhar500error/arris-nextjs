import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    title?: string;
    subtitle?: string;
    footer?: React.ReactNode;
}

export const Card = ({ title, subtitle, footer, children, className, ...props }: CardProps) => {
    return (
        <div className={cn('bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden', className)} {...props}>
            {(title || subtitle) && (
                <div className="px-6 py-4 border-b border-slate-100">
                    {title && <h3 className="text-lg font-semibold text-slate-800">{title}</h3>}
                    {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
                </div>
            )}
            <div className="p-6">{children}</div>
            {footer && <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100">{footer}</div>}
        </div>
    );
};
