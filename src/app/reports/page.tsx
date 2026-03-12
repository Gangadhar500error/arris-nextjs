'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import StatsCard from '@/components/ui/StatsCard';
import PageHeader from '@/components/ui/PageHeader';
import { LuFile, LuDownload, LuSearch, LuCalendar, LuFilter, LuChartBar } from 'react-icons/lu';
import { getReports } from '@/data/mockData';

export default function ReportsPage() {
    const reports = getReports();

    return (
        <DashboardLayout>
            <PageHeader
                title="System Reports"
                subtitle="Generate and download compliance, financial, and progress reports."
                actions={
                    <Button>
                        <LuChartBar className="mr-2" /> Generate New Report
                    </Button>
                }
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 mt-6">
                <StatsCard title="Reports Generated" value="342" icon={LuFile} trend="This month" trendUp />
                <StatsCard title="Scheduled Reports" value="5" icon={LuCalendar} trend="Next 7 days" />
                <StatsCard title="Total Downloads" value="1,204" icon={LuDownload} trend="Company wide" trendUp />
            </div>

            <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-200">
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50/50">
                    <div className="relative w-full md:max-w-xs">
                        <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Find a report..."
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                        />
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" className="rounded-xl h-10 border-slate-200">
                            <LuFilter className="mr-2" size={18} /> Filter
                        </Button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'title',
                                header: 'Report Title',
                                render: (row) => (
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold border
                                            ${row.format === 'PDF' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}
                                        `}>
                                            {row.format}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-bold text-slate-800">{row.title}</span>
                                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{row.type}</span>
                                        </div>
                                    </div>
                                )
                            },
                            { key: 'size', header: 'Size' },
                            { key: 'generatedAt', header: 'Generated On' },
                            {
                                key: 'status',
                                header: 'Status',
                                render: (row) => (
                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                                        ${row.status === 'Ready' ? 'bg-emerald-100 text-emerald-700' : ''}
                                        ${row.status === 'Processing' ? 'bg-blue-100 text-blue-700' : ''}
                                        ${row.status === 'Failed' ? 'bg-rose-100 text-rose-700' : ''}
                                    `}>{row.status}</span>
                                )
                            },
                            {
                                key: 'actions',
                                header: 'Actions',
                                render: (row) => (
                                    <div className="flex gap-2">
                                        <button
                                            className={`p-2 rounded-lg transition-colors group ${row.status === 'Ready' ? 'text-primary hover:bg-orange-50' : 'text-slate-300 cursor-not-allowed'}`}
                                            disabled={row.status !== 'Ready'}
                                        >
                                            <LuDownload size={18} className={row.status === 'Ready' ? 'group-hover:-translate-y-0.5 transition-transform' : ''} />
                                        </button>
                                    </div>
                                )
                            }
                        ]}
                        data={reports}
                    />
                </div>
            </Card>
        </DashboardLayout>
    );
}
