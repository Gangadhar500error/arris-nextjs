'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import {
    LuTruck,
    LuPackage,
    LuCreditCard,
    LuActivity,
    LuChevronLeft,
    LuMail,
    LuPhone,
    LuExternalLink,
    LuShieldCheck,
    LuPlus,
    LuEye,
    LuPencil,
    LuHistory,
    LuCircleCheck
} from 'react-icons/lu';
import Link from 'next/link';
import {
    getVendorById,
    getCompanyById,
    getMaterialsByCompanyId,
    getActivities
} from '@/data/mockData';
import { Table } from '@/components/ui/Table';

const tabs = [
    { id: 'overview', label: 'Overview', icon: LuActivity },
    { id: 'materials', label: 'Materials', icon: LuPackage },
    { id: 'orders', label: 'Orders', icon: LuTruck },
    { id: 'payments', label: 'Payments', icon: LuCreditCard },
    { id: 'activity', label: 'Activity', icon: LuHistory },
];

export default function VendorDetailsPage() {
    const params = useParams();
    const vendorId = parseInt(params.vendorId as string);
    const [activeTab, setActiveTab] = useState('overview');

    const vendor = getVendorById(vendorId);
    const company = vendor ? getCompanyById(vendor.companyId) : null;
    const vendorMaterials = vendor ? getMaterialsByCompanyId(vendor.companyId).filter(m => m.vendorId === vendor.id) : [];
    const vendorActivities = getActivities();

    if (!vendor) {
        return (
            <DashboardLayout>
                <div className="p-8 text-center bg-white rounded-3xl shadow-sm border border-slate-100">
                    <h2 className="text-2xl font-black text-slate-800">Vendor Not Found</h2>
                    <Link href="/vendors" className="text-primary font-bold mt-4 inline-block hover:underline">Back to Vendors</Link>
                </div>
            </DashboardLayout>
        );
    }

    const ActionButtons = ({ viewUrl }: { viewUrl?: string }) => (
        <div className="flex items-center gap-2 justify-end">
            {viewUrl && (
                <Link href={viewUrl}>
                    <button className="p-1.5 rounded-lg bg-slate-50 text-slate-400 hover:bg-slate-900 hover:text-white transition-all shadow-sm ring-1 ring-slate-100">
                        <LuEye size={14} />
                    </button>
                </Link>
            )}
            <button className="p-1.5 rounded-lg bg-slate-50 text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm ring-1 ring-slate-100">
                <LuPencil size={14} />
            </button>
        </div>
    );

    return (
        <DashboardLayout>
            <div className="mb-6">
                <Link
                    href="/vendors"
                    className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary transition-colors group w-fit"
                >
                    <LuChevronLeft className="group-hover:-translate-x-1 transition-transform" />
                    Back to Vendors
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
                {/* Profile Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                    <Card className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem] text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-full blur-3xl -translate-y-12 translate-x-12" />
                        <div className="w-20 h-20 rounded-[1.5rem] bg-slate-900 mx-auto mb-6 flex items-center justify-center text-primary text-3xl font-black shadow-xl ring-4 ring-slate-50 transform -rotate-2">
                            {vendor.name.charAt(0)}
                        </div>
                        <div className="text-center relative z-10">
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight leading-none mb-2">{vendor.name}</h2>
                            <div className="flex items-center justify-center gap-1.5 mt-1 text-blue-600">
                                <LuShieldCheck size={14} />
                                <span className="text-[10px] font-black uppercase tracking-widest leading-none mt-0.5">{vendor.status} Supply Partner</span>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-slate-50 space-y-4 text-left">
                            <div className="flex flex-col gap-1">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Business Contact</p>
                                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                                    <LuMail className="text-slate-400 shrink-0" size={16} />
                                    <span className="text-xs font-bold text-slate-700 truncate">{vendor.email}</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Support Line</p>
                                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                                    <LuPhone className="text-slate-400 shrink-0" size={16} />
                                    <span className="text-xs font-bold text-slate-700 tabular-nums">{vendor.phone}</span>
                                </div>
                            </div>
                        </div>

                        <Button className="w-full mt-8 rounded-2xl font-black uppercase tracking-widest py-6 shadow-lg shadow-blue-100" variant="outline">Schedule Review</Button>
                    </Card>

                    <Card className="p-6 border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-2xl">
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Primary Affiliation</h3>
                        {company && (
                            <Link href={`/companies/${company.id}`} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-white hover:ring-1 hover:ring-slate-100 transition-all group">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-black text-xs">{company.name.charAt(0)}</div>
                                    <span className="text-sm font-bold text-slate-800 group-hover:text-primary transition-colors">{company.name}</span>
                                </div>
                                <LuExternalLink size={14} className="text-slate-300 group-hover:text-primary transition-all" />
                            </Link>
                        )}
                    </Card>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm w-fit max-w-full overflow-x-auto">
                        <div className="flex items-center gap-1 min-w-max">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={cn(
                                        "flex items-center gap-2 px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl",
                                        activeTab === tab.id
                                            ? "bg-slate-900 text-white shadow-lg"
                                            : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                                    )}
                                >
                                    <tab.icon size={14} />
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        {activeTab === 'overview' && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <Card className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem] group hover:ring-primary transition-all">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Supply Velocity</h4>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-5xl font-black text-slate-800 tabular-nums tracking-tighter group-hover:text-primary transition-colors">1.2k</span>
                                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Units / Cycle</span>
                                    </div>
                                    <div className="mt-4 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary w-3/4 rounded-full" />
                                    </div>
                                </Card>
                                <Card className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-blue-600 rounded-[2rem] text-white overflow-hidden relative group">
                                    <LuShieldCheck className="absolute top-4 right-4 text-white/5 group-hover:text-white/10 transition-all" size={80} />
                                    <h4 className="text-[10px] font-black text-blue-100 uppercase tracking-widest mb-4 relative z-10">Quality Rating</h4>
                                    <div className="flex items-baseline gap-2 relative z-10">
                                        <span className="text-5xl font-black text-white tabular-nums tracking-tighter">9.8</span>
                                        <span className="text-xs font-black text-blue-200 uppercase tracking-widest">/ 10 Score</span>
                                    </div>
                                    <p className="mt-4 text-[10px] font-black text-blue-100 uppercase tracking-widest relative z-10">Tier 1 Logistics Verified</p>
                                </Card>
                            </div>
                        )}

                        {activeTab === 'materials' && (
                            <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                                <div className="p-6 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                                    <h3 className="text-lg font-black text-slate-800 tracking-tight">Supplied Asset Portfolio</h3>
                                    <Button size="sm" className="rounded-xl font-black uppercase text-[10px] tracking-widest px-4"><LuPlus className="mr-2" size={14} /> Catalog Add</Button>
                                </div>
                                <Table
                                    columns={[
                                        {
                                            key: 'name',
                                            header: 'Asset Identity',
                                            render: (row) => (
                                                <Link href={`/materials/${row.id}`} className="block group">
                                                    <span className="font-bold text-slate-800 group-hover:text-primary transition-colors block">{row.name}</span>
                                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{row.sku}</span>
                                                </Link>
                                            )
                                        },
                                        { key: 'category', header: 'Type', render: (row) => <span className="text-[10px] font-black uppercase text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md tracking-tight">{row.category}</span> },
                                        { key: 'stock', header: 'Current Availability', render: (row) => <span className="text-sm font-black text-slate-800 tabular-nums">{row.stock}</span> },
                                        { key: 'actions', header: '', render: (row) => <ActionButtons viewUrl={`/materials/${row.id}`} /> }
                                    ]}
                                    data={vendorMaterials}
                                />
                            </Card>
                        )}

                        {activeTab === 'orders' && (
                            <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                                <div className="p-6 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                                    <h3 className="text-lg font-black text-slate-800 tracking-tight">Purchase Order History</h3>
                                    <Button size="sm" className="rounded-xl font-black uppercase text-[10px] tracking-widest px-4"><LuPlus className="mr-2" size={14} /> Raise PO</Button>
                                </div>
                                <Table
                                    columns={[
                                        { key: 'id', header: 'PO IDENTIFIER', render: (row) => <span className="text-xs font-black text-slate-400 tabular-nums">#PO-2024-{row}</span> },
                                        { key: 'item', header: 'Allocated Item', render: () => <span className="text-sm font-bold text-slate-800">Reinforced Structural Steel</span> },
                                        { key: 'qty', header: 'Volume', render: () => <span className="text-sm font-black text-slate-800 tabular-nums">5.0 Tons</span> },
                                        {
                                            key: 'status',
                                            header: 'Logistics State',
                                            render: () => (
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                                                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">In Transit</span>
                                                </div>
                                            )
                                        },
                                        { key: 'actions', header: '', render: () => <ActionButtons /> }
                                    ]}
                                    data={[1, 2]}
                                />
                            </Card>
                        )}

                        {activeTab === 'payments' && (
                            <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                                <div className="p-6 border-b border-slate-50 bg-slate-50/30">
                                    <h3 className="text-lg font-black text-slate-800 tracking-tight">Settlement Records</h3>
                                </div>
                                <Table
                                    columns={[
                                        { key: 'id', header: 'TXN REF', render: (row) => <span className="text-xs font-black text-slate-400 tabular-nums">#SET-998{row}</span> },
                                        { key: 'amount', header: 'Disbursement', render: () => <span className="text-sm font-black text-slate-800 tabular-nums">₹14,250.00</span> },
                                        { key: 'date', header: 'Effective Date', render: () => <span className="text-xs font-bold text-slate-500">Mar 08, 2024</span> },
                                        {
                                            key: 'status',
                                            header: 'Transfer State',
                                            render: () => (
                                                <div className="flex items-center gap-2 text-emerald-600">
                                                    <LuCircleCheck size={14} />
                                                    <span className="text-[10px] font-black uppercase tracking-widest">Cleared</span>
                                                </div>
                                            )
                                        },
                                        { key: 'actions', header: '', render: () => <ActionButtons /> }
                                    ]}
                                    data={[1, 2, 3]}
                                />
                            </Card>
                        )}

                        {activeTab === 'activity' && (
                            <Card className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                                <h3 className="text-lg font-black text-slate-800 tracking-tight mb-8">Supply Chain Event Log</h3>
                                <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100/50">
                                    {vendorActivities.slice(0, 4).map((activity, idx) => (
                                        <div key={idx} className="relative pl-10">
                                            <div className={cn(
                                                "absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center ring-4 ring-white shadow-sm z-10",
                                                activity.type === 'Update' ? "bg-amber-500 text-white" : "bg-slate-900 text-white"
                                            )}>
                                                <LuHistory size={12} />
                                            </div>
                                            <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-50 group hover:border-slate-200 hover:bg-white transition-all shadow-sm shadow-transparent hover:shadow-slate-100/30">
                                                <div className="flex items-start justify-between">
                                                    <div>
                                                        <h4 className="text-sm font-black text-slate-800 tracking-tight group-hover:text-primary transition-colors">{activity.title}</h4>
                                                        <p className="text-xs font-medium text-slate-500 mt-1 leading-relaxed">{activity.description}</p>
                                                    </div>
                                                    <span className="text-[10px] font-black text-slate-400 uppercase tabular-nums tracking-widest">{activity.timestamp}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
