'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import {
    LuTruck,
    LuHistory,
    LuShoppingCart,
    LuChartBar,
    LuChevronLeft,
    LuShieldAlert,
    LuFactory,
    LuExternalLink,
    LuBuilding2,
    LuFileText,
    LuPlus,
    LuEye,
    LuPencil,
    LuTimer,
    LuActivity
} from 'react-icons/lu';
import Link from 'next/link';
import {
    getMaterialById,
    getVendorById,
    getCompanyById,
    getDocuments,
    getActivities
} from '@/data/mockData';
import { Table } from '@/components/ui/Table';

const tabs = [
    { id: 'overview', label: 'Overview', icon: LuChartBar },
    { id: 'suppliers', label: 'Suppliers', icon: LuTruck },
    { id: 'usage', label: 'Usage', icon: LuHistory },
    { id: 'orders', label: 'Orders', icon: LuShoppingCart },
    { id: 'reports', label: 'Reports', icon: LuFileText },
];

export default function MaterialDetailsPage() {
    const params = useParams();
    const materialId = parseInt(params.materialId as string);
    const [activeTab, setActiveTab] = useState('overview');

    const material = getMaterialById(materialId);
    const vendor = material ? getVendorById(material.vendorId) : null;
    const company = material ? getCompanyById(material.companyId) : null;
    const materialDocs = getDocuments().filter(d => d.type === 'PDF'); // Mocked selection
    const materialActivities = getActivities();

    if (!material) {
        return (
            <DashboardLayout>
                <div className="p-8 text-center bg-white rounded-3xl shadow-sm border border-slate-100">
                    <h2 className="text-2xl font-black text-slate-800">Material Not Found</h2>
                    <Link href="/materials" className="text-primary font-bold mt-4 inline-block hover:underline">Back to Materials</Link>
                </div>
            </DashboardLayout>
        );
    }

    const ActionButtons = () => (
        <div className="flex items-center gap-2 justify-end">
            <button className="p-1.5 rounded-lg bg-slate-50 text-slate-400 hover:bg-slate-900 hover:text-white transition-all shadow-sm ring-1 ring-slate-100">
                <LuEye size={14} />
            </button>
            <button className="p-1.5 rounded-lg bg-slate-50 text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm ring-1 ring-slate-100">
                <LuPencil size={14} />
            </button>
        </div>
    );

    return (
        <DashboardLayout>
            <div className="mb-6">
                <Link
                    href="/materials"
                    className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary transition-colors group w-fit"
                >
                    <LuChevronLeft className="group-hover:-translate-x-1 transition-transform" />
                    Back to Materials
                </Link>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
                            ${material.status === 'In Stock' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}
                        `}>{material.status}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{material.sku}</span>
                    </div>
                    <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-none mb-4">{material.name}</h1>
                    <div className="flex flex-wrap items-center gap-6">
                        {vendor && (
                            <Link href={`/vendors/${vendor.id}`} className="group flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-orange-50 text-primary flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all"><LuFactory size={18} /></div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Primary Supplier</p>
                                    <p className="text-sm font-bold text-slate-800 group-hover:text-primary transition-colors">{vendor.name}</p>
                                </div>
                            </Link>
                        )}
                        <div className="h-8 w-px bg-slate-100 hidden sm:block" />
                        {company && (
                            <Link href={`/companies/${company.id}`} className="group flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all"><LuBuilding2 size={18} /></div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Allocated Unit</p>
                                    <p className="text-sm font-bold text-slate-800 group-hover:text-primary transition-colors">{company.name}</p>
                                </div>
                            </Link>
                        )}
                    </div>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="rounded-xl font-black uppercase tracking-widest text-[10px] py-6 px-6 border-slate-200">Sync Inventory</Button>
                    <Button className="rounded-xl font-black uppercase tracking-widest text-[10px] py-6 px-6 shadow-lg shadow-primary/20">Procure Stock</Button>
                </div>
            </div>

            <div className="mt-8 mb-8 overflow-x-auto bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm w-fit max-w-full">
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

            <div className="space-y-8 pb-12">
                {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem] group hover:ring-primary transition-all">
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-6">Current Stock Level</h3>
                            <div className="flex items-baseline gap-2">
                                <span className="text-5xl font-black text-slate-800 tracking-tighter tabular-nums group-hover:text-primary transition-colors">{material.stock.split(' ')[0]}</span>
                                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{material.stock.split(' ')[1]}</span>
                            </div>
                            <div className="mt-8 h-2 w-full bg-slate-50 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 w-4/5 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                            </div>
                        </Card>
                        <Card className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-6">Critical Threshold</h3>
                            <div className="flex items-baseline gap-2 text-slate-800">
                                <span className="text-5xl font-black tracking-tighter tabular-nums">15%</span>
                                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Reserve</span>
                            </div>
                            <div className="mt-8 flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-xl w-fit">
                                <LuShieldAlert className="text-amber-500" size={14} />
                                <span className="text-[10px] font-black text-amber-700 uppercase tracking-widest">Stability Warning</span>
                            </div>
                        </Card>
                        <Card className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-slate-900 rounded-[2rem] text-white relative overflow-hidden group">
                            <LuChartBar className="absolute top-4 right-4 text-white/5 group-hover:text-white/10 transition-all" size={80} />
                            <h3 className="text-[10px] font-black text-white/40 uppercase tracking-widest leading-none mb-6 relative z-10">Unit Acquisition Cost</h3>
                            <div className="flex items-baseline gap-1 relative z-10">
                                <span className="text-3xl font-black tracking-tighter opacity-40">₹</span>
                                <span className="text-5xl font-black tracking-tighter tabular-nums">1,240</span>
                                <span className="text-xs font-black text-primary uppercase tracking-widest ml-1">Flat Rate</span>
                            </div>
                            <p className="mt-6 text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-2 relative z-10 cursor-pointer hover:underline underline-offset-4">
                                Pricing Analysis <LuExternalLink size={10} />
                            </p>
                        </Card>
                    </div>
                )}

                {activeTab === 'suppliers' && (
                    <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                        <div className="p-6 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                            <h3 className="text-lg font-black text-slate-800 tracking-tight">Approved Supplier Network</h3>
                            <Button size="sm" className="rounded-xl font-bold uppercase text-[10px] tracking-widest px-4"><LuPlus className="mr-2" size={14} /> Add Source</Button>
                        </div>
                        <Table
                            columns={[
                                {
                                    key: 'name',
                                    header: 'Supplier Organization',
                                    render: (row) => (
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-black text-[10px]">{row.name.charAt(0)}</div>
                                            <span className="font-bold text-slate-800">{row.name}</span>
                                        </div>
                                    )
                                },
                                { key: 'status', header: 'Status', render: (row) => <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md tracking-tight uppercase leading-none">{row.status} Partner</span> },
                                { key: 'phone', header: 'Contact', render: (row) => <span className="text-xs font-bold text-slate-500 tabular-nums">{row.phone}</span> },
                                { key: 'actions', header: '', render: () => <ActionButtons /> }
                            ]}
                            data={vendor ? [vendor] : []}
                        />
                    </Card>
                )}

                {activeTab === 'usage' && (
                    <Card className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                        <h3 className="text-lg font-black text-slate-800 tracking-tight mb-8">Site Usage & Consumption Log</h3>
                        <div className="space-y-6">
                            {[1, 2, 3].map((_, idx) => (
                                <div key={idx} className="flex gap-4 p-5 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100 group">
                                    <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0 group-hover:bg-primary transition-all">
                                        <LuHistory size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                            <h4 className="text-sm font-black text-slate-800 tracking-tight">Withdrawal for Project Alpha</h4>
                                            <span className="text-[10px] font-black text-slate-400 uppercase tabular-nums">{idx + 1}d ago</span>
                                        </div>
                                        <p className="text-xs font-medium text-slate-500 leading-relaxed mb-3">Requisition #REQ-4420-B for structural reinforcement phase.</p>
                                        <div className="flex items-center gap-3">
                                            <div className="text-[10px] font-black text-primary bg-primary/10 px-2 py-0.5 rounded-md">- 450.00 Quantity</div>
                                            <span className="text-[10px] font-black text-slate-300">•</span>
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Auth: Robert Chen</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                )}

                {activeTab === 'reports' && (
                    <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                        <div className="p-6 border-b border-slate-50 bg-slate-50/30">
                            <h3 className="text-lg font-black text-slate-800 tracking-tight">Quality Assurance & Compliance</h3>
                        </div>
                        <Table
                            columns={[
                                {
                                    key: 'name',
                                    header: 'Report Identity',
                                    render: (row) => (
                                        <div className="flex items-center gap-3 font-bold text-slate-800 group"><LuFileText className="text-primary group-hover:scale-110 transition-transform" size={16} /> {row.name}</div>
                                    )
                                },
                                { key: 'status', header: 'Finalization', render: (row) => <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md tracking-tight uppercase leading-none">{row.status}</span> },
                                { key: 'date', header: 'Auth Date', render: (row) => <span className="text-xs font-bold text-slate-500 tabular-nums">{row.date}</span> },
                                { key: 'actions', header: '', render: () => <ActionButtons /> }
                            ]}
                            data={materialDocs}
                        />
                    </Card>
                )}

                {activeTab === 'orders' && (
                    <div className="p-20 text-center border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2.5rem]">
                        <div className="max-w-xs mx-auto">
                            <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center mx-auto mb-6 text-slate-300">
                                <LuShoppingCart size={32} />
                            </div>
                            <h3 className="text-xl font-black text-slate-800 tracking-tight">Material Procurement</h3>
                            <p className="text-slate-500 mt-2 font-medium">Automatic replenishment triggers for {material.name} are active.</p>
                            <Button className="mt-8 rounded-xl opacity-50 cursor-not-allowed uppercase tracking-widest font-black text-[10px]">Generate Order</Button>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
