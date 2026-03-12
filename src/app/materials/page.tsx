'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { LuPlus, LuSearch, LuEllipsisVertical, LuPackage, LuShieldAlert, LuFactory, LuExternalLink, LuLayers } from 'react-icons/lu';
import PageHeader from '@/components/ui/PageHeader';
import { materials, getCompanyById, getVendorById } from '@/data/mockData';

export default function MaterialsPage() {
    return (
        <DashboardLayout>
            <PageHeader
                title="Inventory & Materials"
                subtitle="Track stock levels and supplier distributions across projects."
                actions={
                    <Button>
                        <LuPlus className="mr-2" /> Record Entry
                    </Button>
                }
            />

            <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-200 mt-6 bg-white">
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50/30">
                    <div className="relative w-full md:max-w-xs">
                        <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search materials..."
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'name',
                                header: 'Material Name',
                                render: (row) => (
                                    <Link href={`/materials/${row.id}`} className="group block">
                                        <span className="font-bold text-slate-800 group-hover:text-primary transition-colors block leading-tight">{row.name}</span>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight flex items-center gap-1">
                                                <LuLayers size={10} /> {row.category}
                                            </span>
                                            <span className="text-[10px] text-slate-300 font-black">•</span>
                                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{row.sku}</span>
                                        </div>
                                    </Link>
                                )
                            },
                            {
                                key: 'stock',
                                header: 'Current Stock',
                                render: (row) => (
                                    <div className="flex items-center gap-2">
                                        <span className="font-black text-slate-800 tabular-nums">{row.stock}</span>
                                        {row.status === 'Low Stock' && <LuShieldAlert className="text-amber-500" size={14} />}
                                    </div>
                                )
                            },
                            {
                                key: 'supplier',
                                header: 'Supplier',
                                render: (row) => {
                                    const vendor = getVendorById(row.vendorId);
                                    return vendor ? (
                                        <Link href={`/vendors/${vendor.id}`} className="flex items-center gap-2 group hover:text-primary transition-colors">
                                            <span className="text-slate-600 font-bold">{vendor.name}</span>
                                            <LuExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </Link>
                                    ) : 'N/A';
                                }
                            },
                            {
                                key: 'company',
                                header: 'Allocated Company',
                                render: (row) => {
                                    const company = getCompanyById(row.companyId);
                                    return company ? (
                                        <Link href={`/companies/${company.id}`} className="font-bold text-slate-500 hover:text-primary transition-colors underline decoration-slate-200 underline-offset-4">
                                            {company.name}
                                        </Link>
                                    ) : 'N/A';
                                }
                            },
                            {
                                key: 'status',
                                header: 'Status',
                                render: (row) => (
                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
                                        ${row.status === 'In Stock' ? 'bg-emerald-100 text-emerald-700' : ''}
                                        ${row.status === 'Low Stock' ? 'bg-amber-100 text-amber-700' : ''}
                                        ${row.status === 'Out of Stock' ? 'bg-red-100 text-red-700' : ''}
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
                        data={materials}
                    />
                </div>
            </Card>
        </DashboardLayout>
    );
}
