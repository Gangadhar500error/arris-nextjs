'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { LuPlus, LuSearch, LuEllipsisVertical } from 'react-icons/lu';
import PageHeader from '@/components/ui/PageHeader';
import { users, getCompanyById } from '@/data/mockData';

export default function UsersPage() {
    return (
        <DashboardLayout>
            <PageHeader
                title="Users Management"
                subtitle="Manage administrator and engineer accounts across the platform."
                actions={
                    <Button>
                        <LuPlus className="mr-2" /> Invite User
                    </Button>
                }
            />

            <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-200 mt-6 bg-white">
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="relative w-full md:max-w-xs">
                        <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search users..."
                            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'name',
                                header: 'User',
                                render: (row) => (
                                    <Link href={`/users/${row.id}`} className="flex items-center gap-3 group">
                                        <div className="w-10 h-10 rounded-xl bg-slate-900 border-2 border-primary/20 text-white flex items-center justify-center font-bold text-xs ring-2 ring-transparent group-hover:ring-primary/30 transition-all">
                                            {row.name.split(' ').map((n: string) => n[0]).join('')}
                                        </div>
                                        <div>
                                            <span className="font-bold text-slate-800 group-hover:text-primary transition-colors block leading-none mb-1">{row.name}</span>
                                            <span className="text-[10px] text-slate-400 font-bold tabular-nums">{row.email}</span>
                                        </div>
                                    </Link>
                                )
                            },
                            { key: 'role', header: 'Access Role', render: (row) => <span className="font-bold text-slate-600 text-xs">{row.role}</span> },
                            {
                                key: 'company',
                                header: 'Company',
                                render: (row) => {
                                    const company = getCompanyById(row.companyId);
                                    return company ? (
                                        <Link href={`/companies/${company.id}`} className="text-slate-500 font-bold hover:text-primary transition-colors underline decoration-slate-100 underline-offset-4">
                                            {company.name}
                                        </Link>
                                    ) : 'Platform Admin';
                                }
                            },
                            {
                                key: 'status',
                                header: 'Status',
                                render: (row) => (
                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
                                        ${row.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}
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
                        data={users}
                    />
                </div>
            </Card>
        </DashboardLayout>
    );
}
