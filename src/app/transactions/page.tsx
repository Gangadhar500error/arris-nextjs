'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import {
    LuReceipt,
    LuPlus,
    LuArrowUpRight,
    LuArrowDownRight,
    LuDownload,
    LuSearch,
    LuCreditCard,
    LuBanknote,
    LuZap,
    LuFilter,
    LuEllipsisVertical
} from 'react-icons/lu';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import { getTransactions } from '@/data/mockData';
import { cn } from '@/lib/utils';
import PageHeader from '@/components/ui/PageHeader';
import StatsCard from '@/components/ui/StatsCard';

export default function TransactionsPage() {
    const transactions = getTransactions();

    return (
        <DashboardLayout>
            <PageHeader
                title="Master Ledger"
                subtitle="Real-time reconciliation of all project-related financial settlements."
                actions={
                    <div className="flex gap-3">
                        <Button variant="outline" className="rounded-xl font-semibold px-4 h-10 border-slate-200 text-sm">
                            <LuDownload className="mr-2" size={16} /> Export Audit
                        </Button>
                        <Button className="rounded-xl font-semibold px-4 h-10 shadow-sm text-sm">
                            <LuPlus className="mr-2" size={16} /> Log Entry
                        </Button>
                    </div>
                }
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                <StatsCard title="Net Cash Inflow" value="+₹4.2M" icon={LuArrowUpRight} trend="65% of Q2 Forecast" trendUp />
                <StatsCard title="Disbursements" value="-₹1.8M" icon={LuArrowDownRight} trend="Verified settlements" />
                <StatsCard title="Velocity Score" value="98.2" icon={LuZap} trend="Optimal speed" trendUp />
            </div>

            <Card title="Audit History" subtitle="Full transaction sequence and reconciliation history">
                <div className="mb-6 flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1 max-w-sm">
                        <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search settlements..."
                            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                        />
                    </div>
                    <Button variant="outline" className="h-[38px] rounded-xl border-slate-200 text-xs font-bold uppercase tracking-widest px-4">
                        <LuFilter className="mr-2" size={14} /> Advance Filter
                    </Button>
                </div>

                <div className="-mx-6 -mb-6">
                    <Table
                        className="border-none"
                        columns={[
                            {
                                key: 'transaction',
                                header: 'Settlement Detail',
                                render: (row) => (
                                    <div className="flex items-center gap-4">
                                        <div className={cn(
                                            "w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border",
                                            row.type === 'Credit' ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-rose-50 text-rose-600 border-rose-100"
                                        )}>
                                            {row.type === 'Credit' ? <LuArrowUpRight size={18} /> : <LuArrowDownRight size={18} />}
                                        </div>
                                        <div>
                                            <span className="font-bold text-slate-800 block leading-tight">{row.description}</span>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">REF: #{row.id.toString().padStart(6, '0')}</span>
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'method',
                                header: 'Gateway',
                                render: (row) => (
                                    <div className="flex items-center gap-2">
                                        {row.method === 'Wire' ? <LuBanknote size={14} className="text-slate-400" /> : <LuCreditCard size={14} className="text-slate-400" />}
                                        <span className="text-xs font-semibold text-slate-600">{row.method}</span>
                                    </div>
                                )
                            },
                            {
                                key: 'amount',
                                header: 'Net Value',
                                render: (row) => (
                                    <span className={cn(
                                        "text-sm font-bold tabular-nums",
                                        row.type === 'Credit' ? "text-emerald-600" : "text-slate-800"
                                    )}>
                                        {row.type === 'Credit' ? '+' : '-'}{row.amount}
                                    </span>
                                )
                            },
                            {
                                key: 'status',
                                header: 'Status',
                                render: (row) => (
                                    <div className="flex items-center gap-1.5">
                                        <div className={cn(
                                            "w-1.5 h-1.5 rounded-full",
                                            row.status === 'Settled' ? "bg-emerald-500" :
                                                row.status === 'Processing' ? "bg-blue-500" : "bg-rose-500"
                                        )} />
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{row.status}</span>
                                    </div>
                                )
                            },
                            { key: 'date', header: 'Timestamp', render: (row) => <span className="text-xs font-medium text-slate-500 tabular-nums">{row.date}</span> },
                            {
                                key: 'actions',
                                header: '',
                                render: (row) => (
                                    <button className="p-2 rounded-lg bg-slate-50 text-slate-400 hover:text-slate-900 border border-slate-100 shadow-xs transition-colors">
                                        <LuEllipsisVertical size={16} />
                                    </button>
                                )
                            }
                        ]}
                        data={transactions}
                    />
                </div>

                <div className="p-6 bg-slate-50/50 flex items-center justify-between border-t border-slate-100 mt-6">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Entry ledger synchronized</p>
                    <div className="flex gap-2">
                        <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-600 hover:bg-white transition-colors">Prev</button>
                        <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-600 hover:bg-white transition-colors">Next</button>
                    </div>
                </div>
            </Card>
        </DashboardLayout>
    );
}
