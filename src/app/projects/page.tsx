'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { LuPlus, LuSearch, LuEllipsisVertical, LuMapPin } from 'react-icons/lu';
import PageHeader from '@/components/ui/PageHeader';
import { projects, getCompanyById, getClientById } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function ProjectsPage() {
    return (
        <DashboardLayout>
            <PageHeader
                title="Projects Management"
                subtitle="Overview of all ongoing and upcoming construction projects."
                actions={
                    <Button>
                        <LuPlus className="mr-2" /> Create Project
                    </Button>
                }
            />

            <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-200 mt-6">
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50/50">
                    <div className="relative w-full md:max-w-xs">
                        <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search projects..."
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'name',
                                header: 'Project Name',
                                render: (row) => (
                                    <Link href={`/projects/${row.id}`} className="group block">
                                        <span className="font-bold text-slate-800 group-hover:text-primary transition-colors block leading-tight">{row.name}</span>
                                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight flex items-center gap-1 mt-1">
                                            <LuMapPin size={10} /> {row.location}
                                        </span>
                                    </Link>
                                )
                            },
                            {
                                key: 'company',
                                header: 'Company',
                                render: (row) => {
                                    const company = getCompanyById(row.companyId);
                                    return company ? (
                                        <Link href={`/companies/${company.id}`} className="text-slate-600 font-medium hover:text-primary transition-colors underline decoration-slate-200 underline-offset-4 decoration-2">
                                            {company.name}
                                        </Link>
                                    ) : 'N/A';
                                }
                            },
                            {
                                key: 'client',
                                header: 'Client',
                                render: (row) => {
                                    const client = getClientById(row.clientId);
                                    return client ? (
                                        <Link href={`/clients/${client.id}`} className="text-slate-500 font-medium hover:text-slate-900 transition-colors">
                                            {client.name}
                                        </Link>
                                    ) : 'N/A';
                                }
                            },
                            {
                                key: 'status',
                                header: 'Status',
                                render: (row) => (
                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                                        ${row.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : ''}
                                        ${row.status === 'Planning' ? 'bg-amber-100 text-amber-700' : ''}
                                        ${row.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : ''}
                                        ${row.status === 'On Hold' ? 'bg-slate-100 text-slate-700' : ''}
                                    `}>{row.status}</span>
                                )
                            },
                            {
                                key: 'progress',
                                header: 'Progress',
                                render: (row) => (
                                    <div className="w-full max-w-[120px]">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-[10px] font-bold text-slate-500">{row.progress}%</span>
                                        </div>
                                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className={cn(
                                                    "h-full transition-all duration-500",
                                                    row.progress === 100 ? "bg-emerald-500" : "bg-primary"
                                                )}
                                                style={{ width: `${row.progress}%` }}
                                            />
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'actions',
                                header: 'Actions',
                                render: () => (
                                    <div className="flex justify-end pr-2">
                                        <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg transition-all">
                                            <LuEllipsisVertical size={20} />
                                        </button>
                                    </div>
                                )
                            }
                        ]}
                        data={projects}
                    />
                </div>
            </Card>
        </DashboardLayout>
    );
}
