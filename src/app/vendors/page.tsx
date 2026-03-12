'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { LuPlus, LuSearch, LuEllipsisVertical, LuPackage, LuPhone, LuShield } from 'react-icons/lu';
import PageHeader from '@/components/ui/PageHeader';
import { vendors, getCompanyById, getMaterialsByCompanyId } from '@/data/mockData';

export default function VendorsPage() {
    return (
        <DashboardLayout>
            <PageHeader
                title="Vendor Directory"
                subtitle="Manage material suppliers and logistics partners."
                actions={
                    <Button>
                        <LuPlus className="mr-2" /> Add Vendor
                    </Button>
                }
            />

            <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-200 mt-6 bg-white">
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="relative w-full md:max-w-xs">
                        <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search vendors..."
                            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'name',
                                header: 'Vendor Name',
                                render: (row) => (
                                    <Link href={`/vendors/${row.id}`} className="flex items-center gap-3 group">
                                        <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center font-black group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                                            {row.name.charAt(0)}
                                        </div>
                                        <div>
                                            <span className="font-bold text-slate-800 group-hover:text-primary transition-colors block leading-none mb-1">{row.name}</span>
                                            <div className="flex items-center gap-1.5">
                                                <LuShield className="text-blue-500" size={12} />
                                                <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Verified Partner</span>
                                            </div>
                                        </div>
                                    </Link>
                                )
                            },
                            {
                                key: 'company',
                                header: 'Main Client',
                                render: (row) => {
                                    const company = getCompanyById(row.companyId);
                                    return company ? (
                                        <Link href={`/companies/${company.id}`} className="font-bold text-slate-600 hover:text-primary transition-colors">
                                            {company.name}
                                        </Link>
                                    ) : 'Multi-Tenant';
                                }
                            },
                            {
                                key: 'materials',
                                header: 'Supplied Items',
                                render: (row) => {
                                    // In real logic, filter materials by vendorId
                                    // Our mock helper can do this
                                    return <span className="text-slate-500 font-medium">Steel, Glass, Concrete</span>;
                                }
                            },
                            {
                                key: 'phone',
                                header: 'Contact',
                                render: (row) => <span className="text-slate-500 font-medium tabular-nums">{row.phone}</span>
                            },
                            {
                                key: 'status',
                                header: 'Status',
                                render: (row) => (
                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
                                        ${row.status === 'Verified' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}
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
                        data={vendors}
                    />
                </div>
            </Card>
        </DashboardLayout>
    );
}
