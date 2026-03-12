import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface TableProps {
    columns: {
        key: string;
        header: string;
        render?: (item: any) => React.ReactNode;
    }[];
    data: any[];
    className?: string;
}

export const Table = ({ columns, data, className }: TableProps) => {
    return (
        <div className={cn('w-full overflow-x-auto rounded-lg border border-slate-200', className)}>
            <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-slate-50 text-slate-700 font-medium border-b border-slate-200">
                    <tr>
                        {columns.map((column) => (
                            <th key={column.key} className="px-6 py-4 whitespace-nowrap">
                                {column.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                    {data.length > 0 ? (
                        data.map((item, index) => (
                            <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                                {columns.map((column) => (
                                    <td key={column.key} className="px-6 py-4 text-slate-600">
                                        {column.render ? column.render(item) : item[column.key]}
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length} className="px-6 py-10 text-center text-slate-400">
                                No data available
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};
