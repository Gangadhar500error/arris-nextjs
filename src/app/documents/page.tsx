'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import StatsCard from '@/components/ui/StatsCard';
import PageHeader from '@/components/ui/PageHeader';
import { LuFileText, LuPlus, LuDownload, LuSearch, LuHardDrive, LuFolderClock } from 'react-icons/lu';
import { getDocuments } from '@/data/mockData';

export default function DocumentsPage() {
    const documents = getDocuments();

    return (
        <DashboardLayout>
            <PageHeader
                title="Document Management"
                subtitle="Securely store and share project blueprints, contracts, and safety protocols."
                actions={
                    <Button>
                        <LuPlus className="mr-2" /> Upload Document
                    </Button>
                }
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 mt-6">
                <StatsCard title="Total Files" value="1,245" icon={LuFileText} trend="45 added this week" trendUp />
                <StatsCard title="Storage Used" value="45.2 GB" icon={LuHardDrive} trend="65% of capacity" />
                <StatsCard title="Pending Review" value="12" icon={LuFolderClock} trend="Action required" />
            </div>

            <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-200">
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50/50">
                    <div className="relative w-full md:max-w-xs">
                        <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search documents..."
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                        />
                    </div>
                    <div className="flex gap-2">
                        <select className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 focus:outline-none focus:border-primary cursor-pointer hover:bg-slate-50 transition-colors">
                            <option>All Types</option>
                            <option>PDFs</option>
                            <option>Blueprints</option>
                            <option>Contracts</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'name',
                                header: 'Document Name',
                                render: (row) => (
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-500 font-bold border border-indigo-100">
                                            {row.type}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-bold text-slate-800">{row.name}</span>
                                            <span className="text-[10px] text-slate-400 font-bold">{row.size}</span>
                                        </div>
                                    </div>
                                )
                            },
                            { key: 'date', header: 'Uploaded Date' },
                            {
                                key: 'status',
                                header: 'Status',
                                render: (row) => (
                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                                        ${row.status === 'Final' ? 'bg-emerald-100 text-emerald-700' : ''}
                                        ${row.status === 'Draft' ? 'bg-amber-100 text-amber-700' : ''}
                                        ${row.status === 'Archived' ? 'bg-slate-100 text-slate-500' : ''}
                                    `}>{row.status}</span>
                                )
                            },
                            {
                                key: 'actions',
                                header: 'Actions',
                                render: () => (
                                    <div className="flex gap-2">
                                        <button className="p-2 text-primary hover:bg-orange-50 rounded-lg transition-colors group">
                                            <LuDownload size={18} className="group-hover:-translate-y-0.5 transition-transform" />
                                        </button>
                                    </div>
                                )
                            }
                        ]}
                        data={documents}
                    />
                </div>
            </Card>
        </DashboardLayout>
    );
}
