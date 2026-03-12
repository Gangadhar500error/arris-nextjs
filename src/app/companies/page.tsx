'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { LuPlus, LuSearch, LuExternalLink, LuEllipsisVertical } from 'react-icons/lu';
import PageHeader from '@/components/ui/PageHeader';
import {
    companies,
    getProjectsByCompanyId,
    getClientsByCompanyId,
    getVendorsByCompanyId,
    getUsersByCompanyId
} from '@/data/mockData';

export default function CompaniesPage() {
    return (
        <DashboardLayout>
            <PageHeader
                title="Companies Management"
                subtitle="Manage construction firms and their subscription status."
                actions={
                    <Button>
                        <LuPlus className="mr-2" /> Add Company
                    </Button>
                }
            />

            <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-200 mt-6">
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50/50">
                    <div className="relative w-full md:max-w-xs">
                        <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search companies..."
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'name',
                                header: 'Company Name',
                                render: (row) => (
                                    <Link href={`/companies/${row.id}`} className="flex items-center gap-3 group">
                                        <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center font-bold text-primary border border-orange-200 group-hover:bg-primary group-hover:text-white transition-all">
                                            {row.name.charAt(0)}
                                        </div>
                                        <span className="font-bold text-slate-800 group-hover:text-primary transition-colors">{row.name}</span>
                                    </Link>
                                )
                            },
                            { key: 'owner', header: 'Owner' },
                            {
                                key: 'projects',
                                header: 'Projects',
                                render: (row) => {
                                    const projectsCount = getProjectsByCompanyId(row.id).length;
                                    return (
                                        <Link href={`/companies/${row.id}?tab=projects`} className="group flex items-center gap-2 hover:text-primary transition-colors">
                                            <span className="bg-slate-100 px-2.5 py-1 rounded-lg text-xs font-bold group-hover:bg-orange-50 transition-colors">{projectsCount}</span>
                                            <LuExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </Link>
                                    );
                                }
                            },
                            {
                                key: 'clients',
                                header: 'Clients',
                                render: (row) => {
                                    const clientsCount = getClientsByCompanyId(row.id).length;
                                    return (
                                        <Link href={`/companies/${row.id}?tab=clients`} className="group flex items-center gap-2 hover:text-primary transition-colors">
                                            <span className="bg-slate-100 px-2.5 py-1 rounded-lg text-xs font-bold group-hover:bg-orange-50 transition-colors">{clientsCount}</span>
                                            <LuExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </Link>
                                    );
                                }
                            },
                            {
                                key: 'vendors',
                                header: 'Vendors',
                                render: (row) => {
                                    const vendorsCount = getVendorsByCompanyId(row.id).length;
                                    return (
                                        <Link href={`/companies/${row.id}?tab=vendors`} className="group flex items-center gap-2 hover:text-primary transition-colors">
                                            <span className="bg-slate-100 px-2.5 py-1 rounded-lg text-xs font-bold group-hover:bg-orange-50 transition-colors">{vendorsCount}</span>
                                            <LuExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </Link>
                                    );
                                }
                            },
                            {
                                key: 'users',
                                header: 'Users',
                                render: (row) => {
                                    const usersCount = getUsersByCompanyId(row.id).length;
                                    return (
                                        <Link href={`/companies/${row.id}?tab=users`} className="group flex items-center gap-2 hover:text-primary transition-colors">
                                            <span className="bg-slate-100 px-2.5 py-1 rounded-lg text-xs font-bold group-hover:bg-orange-50 transition-colors">{usersCount}</span>
                                            <LuExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </Link>
                                    );
                                }
                            },
                            {
                                key: 'status',
                                header: 'Status',
                                render: (row) => (
                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                                        ${row.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : ''}
                                        ${row.status === 'Pending' ? 'bg-amber-100 text-amber-700' : ''}
                                        ${row.status === 'Suspended' ? 'bg-red-100 text-red-700' : ''}
                                    `}>{row.status}</span>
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
                        data={companies}
                    />
                </div>
            </Card>
        </DashboardLayout>
    );
}
