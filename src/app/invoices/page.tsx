'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import {
    LuFileText,
    LuPlus,
    LuDownload,
    LuSearch,
    LuBuilding2,
    LuFolderKanban,
    LuEye,
    LuPencil,
    LuTrash2,
    LuCircleCheck,
    LuClock,
    LuCircleAlert
} from 'react-icons/lu';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import { getInvoices, getCompanyById, getProjectById } from '@/data/mockData';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';
import StatsCard from '@/components/ui/StatsCard';

export default function InvoicesPage() {
    const invoices = getInvoices();

    return (
        <DashboardLayout>
            <PageHeader
                title="Billing Ledger"
                subtitle="Tracking all material, labor, and equipment invoices across active projects."
                actions={
                    <div className="flex gap-3">
                        <Button variant="outline" className="rounded-xl font-semibold px-4 h-10 border-slate-200 text-sm">
                            <LuDownload className="mr-2" size={16} /> Bulk Export
                        </Button>
                        <Button className="rounded-xl font-semibold px-4 h-10 shadow-sm text-sm">
                            <LuPlus className="mr-2" size={16} /> Generate Invoice
                        </Button>
                    </div>
                }
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <StatsCard title="Total Paid" value="₹240,500" icon={LuCircleCheck} trend="Completed settlements" trendUp />
                <StatsCard title="Pending Approval" value="₹85,200" icon={LuClock} trend="Awaiting verification" />
                <StatsCard title="Overdue Payments" value="₹12,400" icon={LuCircleAlert} trend="Past due date" />
            </div>

            <Card className="p-0 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="relative max-w-sm w-full">
                        <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Filter invoices..."
                            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mr-2">Showing {invoices.length} entries</p>
                    </div>
                </div>

                <div className="-mx-6 -mb-6">
                    <Table
                        className="border-none"
                        columns={[
                            {
                                key: 'id',
                                header: 'Invoice #',
                                render: (row) => <span className="font-bold text-slate-700 tabular-nums">INV-{row.id.toString().padStart(4, '0')}</span>
                            },
                            {
                                key: 'project',
                                header: 'Relational Project',
                                render: (row) => {
                                    const project = getProjectById(row.projectId);
                                    const company = getCompanyById(row.companyId);
                                    return (
                                        <div className="flex flex-col">
                                            <Link href={`/projects/${project?.id}`} className="font-bold text-slate-800 hover:text-primary transition-colors leading-tight">
                                                {project?.name}
                                            </Link>
                                            <span className="text-[10px] font-bold text-slate-400 border-l border-slate-200 pl-2 mt-0.5 ml-0.5">
                                                {company?.name}
                                            </span>
                                        </div>
                                    );
                                }
                            },
                            {
                                key: 'category',
                                header: 'Type',
                                render: (row) => (
                                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-wider border border-slate-200">
                                        {row.category}
                                    </span>
                                )
                            },
                            {
                                key: 'amount',
                                header: 'Due Amount',
                                render: (row) => <span className="text-sm font-bold text-slate-800 tabular-nums">{row.amount}</span>
                            },
                            {
                                key: 'status',
                                header: 'State',
                                render: (row) => (
                                    <span className={cn(
                                        "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                                        row.status === 'Paid' ? "bg-emerald-100 text-emerald-700" :
                                            row.status === 'Overdue' ? "bg-rose-100 text-rose-700" : "bg-blue-100 text-blue-700"
                                    )}>
                                        {row.status}
                                    </span>
                                )
                            },
                            {
                                key: 'date',
                                header: 'Issued Date',
                                render: (row) => <span className="text-xs font-medium text-slate-500 tabular-nums">{row.date}</span>
                            },
                            {
                                key: 'actions',
                                header: '',
                                render: (row) => (
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 rounded-lg bg-slate-50 text-slate-400 hover:text-slate-900 border border-slate-100 transition-all shadow-xs">
                                            <LuEye size={14} />
                                        </button>
                                        <button className="p-2 rounded-lg bg-slate-50 text-slate-400 hover:text-primary border border-slate-100 transition-all shadow-xs">
                                            <LuPencil size={14} />
                                        </button>
                                    </div>
                                )
                            }
                        ]}
                        data={invoices}
                    />
                </div>
            </Card>
        </DashboardLayout>
    );
}
