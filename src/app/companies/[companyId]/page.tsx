'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import {
    LuBuilding2,
    LuFolderKanban,
    LuUsers,
    LuTruck,
    LuPackage,
    LuFileText,
    LuChartBar,
    LuChevronLeft,
    LuPlus,
    LuEye,
    LuPencil,
    LuHistory,
    LuShieldCheck,
    LuExternalLink
} from 'react-icons/lu';
import Link from 'next/link';
import {
    getCompanyById,
    getProjectsByCompanyId,
    getClientsByCompanyId,
    getVendorsByCompanyId,
    getMaterialsByCompanyId,
    getUsersByCompanyId,
    getDocuments,
    getActivities
} from '@/data/mockData';
import { Table } from '@/components/ui/Table';

const tabs = [
    { id: 'overview', label: 'Overview', icon: LuChartBar },
    { id: 'projects', label: 'Projects', icon: LuFolderKanban },
    { id: 'clients', label: 'Clients', icon: LuUsers },
    { id: 'vendors', label: 'Vendors', icon: LuTruck },
    { id: 'materials', label: 'Materials', icon: LuPackage },
    { id: 'users', label: 'Users', icon: LuUsers },
    { id: 'documents', label: 'Documents', icon: LuFileText },
    { id: 'activity', label: 'Activity', icon: LuHistory },
];

export default function CompanyDetailsPage() {
    const params = useParams();
    const searchParams = useSearchParams();
    const companyId = parseInt(params.companyId as string);
    const initialTab = searchParams.get('tab') || 'overview';

    const [activeTab, setActiveTab] = useState(initialTab);

    useEffect(() => {
        if (searchParams.get('tab')) {
            setActiveTab(searchParams.get('tab') as string);
        }
    }, [searchParams]);

    const company = getCompanyById(companyId);
    const relatedProjects = getProjectsByCompanyId(companyId);
    const relatedClients = getClientsByCompanyId(companyId);
    const relatedVendors = getVendorsByCompanyId(companyId);
    const relatedMaterials = getMaterialsByCompanyId(companyId);
    const relatedUsers = getUsersByCompanyId(companyId);
    const sharedDocuments = getDocuments();
    const companyActivities = getActivities();

    if (!company) {
        return (
            <DashboardLayout>
                <div className="p-8 text-center bg-white rounded-3xl shadow-sm border border-slate-100">
                    <h2 className="text-2xl font-black text-slate-800">Company Not Found</h2>
                    <Link href="/companies" className="text-primary font-bold mt-4 inline-block hover:underline">Back to Companies</Link>
                </div>
            </DashboardLayout>
        );
    }

    const summaryStats = [
        { label: 'Total Projects', value: relatedProjects.length, icon: LuFolderKanban, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Total Clients', value: relatedClients.length, icon: LuUsers, color: 'text-purple-600', bg: 'bg-purple-50' },
        { label: 'Total Vendors', value: relatedVendors.length, icon: LuTruck, color: 'text-amber-600', bg: 'bg-amber-50' },
        { label: 'Total Materials', value: relatedMaterials.length, icon: LuPackage, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: 'Total Users', value: relatedUsers.length, icon: LuUsers, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        { label: 'Annual Revenue', value: company.revenue, icon: LuChartBar, color: 'text-orange-600', bg: 'bg-orange-50' },
    ];

    const ActionButtons = ({ viewUrl, editUrl }: { viewUrl?: string, editUrl?: string }) => (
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
                    href="/companies"
                    className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary transition-colors group w-fit"
                >
                    <LuChevronLeft className="group-hover:-translate-x-1 transition-transform" />
                    Back to Companies
                </Link>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest
                            ${company.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'}
                        `}>{company.status}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Joined {company.joinedDate}</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-800 font-black text-xl shadow-inner">
                            {company.name.charAt(0)}
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-none">{company.name}</h1>
                            <p className="text-slate-500 mt-2 font-medium italic">Managed by <span className="text-slate-800 font-bold">{company.owner}</span></p>
                        </div>
                    </div>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="rounded-xl border-slate-200 hover:bg-slate-50 font-bold"><LuPlus size={18} className="mr-2" /> Add Data</Button>
                    <Button className="rounded-xl shadow-lg shadow-primary/20 font-bold">Edit Company Profile</Button>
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {summaryStats.map((stat, idx) => (
                            <Card key={idx} className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-white hover:ring-primary transition-all group rounded-[2rem]">
                                <div className="flex items-center gap-5">
                                    <div className={cn("w-16 h-16 rounded-[1.25rem] flex items-center justify-center text-3xl group-hover:scale-110 transition-transform shadow-sm", stat.bg, stat.color)}>
                                        <stat.icon size={30} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">{stat.label}</p>
                                        <h3 className="text-3xl font-black text-slate-800 tracking-tight">{stat.value}</h3>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}

                {activeTab === 'projects' && (
                    <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                        <div className="p-6 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                            <h3 className="text-lg font-black text-slate-800 tracking-tight">Project Portfolio</h3>
                            <Button size="sm" className="rounded-xl font-bold"><LuPlus className="mr-2" /> New Project</Button>
                        </div>
                        <Table
                            columns={[
                                {
                                    key: 'name',
                                    header: 'Project Name',
                                    render: (row) => (
                                        <Link href={`/projects/${row.id}`} className="flex items-center gap-3 group">
                                            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">P</div>
                                            <span className="font-bold text-slate-800 group-hover:text-primary transition-colors">{row.name}</span>
                                        </Link>
                                    )
                                },
                                { key: 'location', header: 'Location', render: (row) => <span className="text-xs font-bold text-slate-500">{row.location}</span> },
                                {
                                    key: 'status',
                                    header: 'Execution',
                                    render: (row) => (
                                        <span className={cn(
                                            "px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tight",
                                            row.status === 'In Progress' ? "bg-blue-100 text-blue-700" : "bg-emerald-100 text-emerald-700"
                                        )}>{row.status}</span>
                                    )
                                },
                                {
                                    key: 'progress',
                                    header: 'Progress',
                                    render: (row) => (
                                        <div className="w-full max-w-[100px]">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-[10px] font-black text-slate-800">{row.progress}%</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${row.progress}%` }} />
                                            </div>
                                        </div>
                                    )
                                },
                                { key: 'actions', header: '', render: (row) => <ActionButtons viewUrl={`/projects/${row.id}`} /> }
                            ]}
                            data={relatedProjects}
                        />
                    </Card>
                )}

                {activeTab === 'clients' && (
                    <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                        <div className="p-6 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                            <h3 className="text-lg font-black text-slate-800 tracking-tight">Active Clients</h3>
                            <Button size="sm" className="rounded-xl font-bold"><LuPlus className="mr-2" /> Add Client</Button>
                        </div>
                        <Table
                            columns={[
                                {
                                    key: 'name',
                                    header: 'Client Name',
                                    render: (row) => (
                                        <Link href={`/clients/${row.id}`} className="flex items-center gap-3 group">
                                            <div className="w-8 h-8 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-xs uppercase">{row.name.charAt(0)}</div>
                                            <span className="font-bold text-slate-800 group-hover:text-primary transition-colors">{row.name}</span>
                                        </Link>
                                    )
                                },
                                { key: 'location', header: 'Region', render: (row) => <span className="text-xs font-bold text-slate-500">{row.location}</span> },
                                { key: 'email', header: 'Contact', render: (row) => <span className="text-xs font-bold text-slate-800 tabular-nums lowercase">{row.email}</span> },
                                { key: 'actions', header: '', render: (row) => <ActionButtons viewUrl={`/clients/${row.id}`} /> }
                            ]}
                            data={relatedClients}
                        />
                    </Card>
                )}

                {activeTab === 'vendors' && (
                    <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                        <div className="p-6 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                            <h3 className="text-lg font-black text-slate-800 tracking-tight">Supply Partners</h3>
                            <Button size="sm" className="rounded-xl font-bold"><LuPlus className="mr-2" /> Invite Vendor</Button>
                        </div>
                        <Table
                            columns={[
                                {
                                    key: 'name',
                                    header: 'Vendor Name',
                                    render: (row) => (
                                        <Link href={`/vendors/${row.id}`} className="flex items-center gap-3 group">
                                            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-xs"><LuTruck size={14} /></div>
                                            <span className="font-bold text-slate-800 group-hover:text-primary transition-colors">{row.name}</span>
                                        </Link>
                                    )
                                },
                                { key: 'phone', header: 'Help Desk', render: (row) => <span className="text-xs font-bold text-slate-500 tabular-nums">{row.phone}</span> },
                                {
                                    key: 'status',
                                    header: 'Verification',
                                    render: (row) => (
                                        <div className="flex items-center gap-1.5 text-blue-600">
                                            <LuShieldCheck size={14} />
                                            <span className="text-[10px] font-black uppercase tracking-tight">{row.status}</span>
                                        </div>
                                    )
                                },
                                { key: 'actions', header: '', render: (row) => <ActionButtons viewUrl={`/vendors/${row.id}`} /> }
                            ]}
                            data={relatedVendors}
                        />
                    </Card>
                )}

                {activeTab === 'materials' && (
                    <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                        <div className="p-6 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                            <h3 className="text-lg font-black text-slate-800 tracking-tight">Material Allocation</h3>
                            <Button size="sm" className="rounded-xl font-bold"><LuPlus className="mr-2" /> Log Entry</Button>
                        </div>
                        <Table
                            columns={[
                                {
                                    key: 'name',
                                    header: 'Material Item',
                                    render: (row) => (
                                        <Link href={`/materials/${row.id}`} className="block group">
                                            <span className="font-bold text-slate-800 group-hover:text-primary transition-colors block">{row.name}</span>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{row.sku}</span>
                                        </Link>
                                    )
                                },
                                { key: 'category', header: 'Categorization', render: (row) => <span className="text-[10px] font-black uppercase text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md tracking-tight">{row.category}</span> },
                                {
                                    key: 'stock',
                                    header: 'Inventory',
                                    render: (row) => (
                                        <div className="flex items-center gap-2">
                                            <span className="font-black text-slate-800 tabular-nums">{row.stock}</span>
                                            {row.status === 'Low Stock' && <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)] animate-pulse" />}
                                        </div>
                                    )
                                },
                                { key: 'actions', header: '', render: (row) => <ActionButtons viewUrl={`/materials/${row.id}`} /> }
                            ]}
                            data={relatedMaterials}
                        />
                    </Card>
                )}

                {activeTab === 'users' && (
                    <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                        <div className="p-6 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                            <h3 className="text-lg font-black text-slate-800 tracking-tight">Account Management</h3>
                            <Button size="sm" className="rounded-xl font-bold"><LuPlus className="mr-2" /> Add User</Button>
                        </div>
                        <Table
                            columns={[
                                {
                                    key: 'name',
                                    header: 'Identity',
                                    render: (row) => (
                                        <Link href={`/users/${row.id}`} className="flex items-center gap-3 group">
                                            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-xs ring-4 ring-slate-50 group-hover:ring-primary/20 transition-all">{row.name.charAt(0)}</div>
                                            <div>
                                                <span className="font-bold text-slate-800 group-hover:text-primary transition-colors block leading-tight">{row.name}</span>
                                                <span className="text-[10px] font-bold text-slate-400 lowercase">{row.email}</span>
                                            </div>
                                        </Link>
                                    )
                                },
                                { key: 'role', header: 'Permissions', render: (row) => <span className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md tracking-widest">{row.role}</span> },
                                {
                                    key: 'status',
                                    header: 'Activity',
                                    render: (row) => (
                                        <div className="flex items-center gap-1.5">
                                            <span className={cn("w-1.5 h-1.5 rounded-full", row.status === 'Active' ? "bg-emerald-500" : "bg-slate-300")} />
                                            <span className="text-xs font-bold text-slate-600">{row.status}</span>
                                        </div>
                                    )
                                },
                                { key: 'actions', header: '', render: (row) => <ActionButtons viewUrl={`/users/${row.id}`} /> }
                            ]}
                            data={relatedUsers}
                        />
                    </Card>
                )}

                {activeTab === 'documents' && (
                    <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                        <div className="p-6 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                            <h3 className="text-lg font-black text-slate-800 tracking-tight">Technical Repository</h3>
                            <Button size="sm" className="rounded-xl font-bold"><LuPlus className="mr-2" /> Upload Doc</Button>
                        </div>
                        <Table
                            columns={[
                                {
                                    key: 'name',
                                    header: 'Asset Name',
                                    render: (row) => (
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-orange-50 text-primary flex items-center justify-center"><LuFileText size={16} /></div>
                                            <span className="font-bold text-slate-800">{row.name}</span>
                                        </div>
                                    )
                                },
                                { key: 'type', header: 'File Type', render: (row) => <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{row.type} • {row.size}</span> },
                                { key: 'date', header: 'Revision Date', render: (row) => <span className="text-xs font-bold text-slate-500 tabular-nums">{row.date}</span> },
                                {
                                    key: 'status',
                                    header: 'Release',
                                    render: (row) => (
                                        <span className={cn(
                                            "px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tight",
                                            row.status === 'Final' ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"
                                        )}>{row.status}</span>
                                    )
                                },
                                { key: 'actions', header: '', render: (row) => <ActionButtons /> }
                            ]}
                            data={sharedDocuments}
                        />
                    </Card>
                )}

                {activeTab === 'activity' && (
                    <Card className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                        <h3 className="text-lg font-black text-slate-800 tracking-tight mb-8">Executive Activity Stream</h3>
                        <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
                            {companyActivities.map((activity, idx) => (
                                <div key={idx} className="relative pl-10">
                                    <div className={cn(
                                        "absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center ring-4 ring-white shadow-sm z-10",
                                        activity.type === 'Milestone' ? "bg-blue-600 text-white" :
                                            activity.type === 'Alert' ? "bg-rose-500 text-white" :
                                                activity.type === 'Update' ? "bg-amber-500 text-white" : "bg-slate-200 text-slate-600"
                                    )}>
                                        <LuHistory size={12} />
                                    </div>
                                    <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-50 group hover:border-slate-200 hover:bg-white transition-all shadow-sm shadow-transparent hover:shadow-slate-100/50">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <h4 className="text-sm font-black text-slate-800 tracking-tight group-hover:text-primary transition-colors">{activity.title}</h4>
                                                <p className="text-xs font-medium text-slate-500 mt-1 leading-relaxed">{activity.description}</p>
                                            </div>
                                            <span className="text-[10px] font-black text-slate-400 uppercase tabular-nums tracking-widest">{activity.timestamp}</span>
                                        </div>
                                        <div className="mt-3 flex items-center gap-2">
                                            <div className="w-5 h-5 rounded-md bg-slate-900 flex items-center justify-center text-[8px] text-white font-bold">{activity.user.charAt(0)}</div>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{activity.user}</span>
                                            <span className="text-[10px] text-slate-200">•</span>
                                            <LuExternalLink size={10} className="text-slate-300 group-hover:text-primary transition-colors cursor-pointer" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                )}
            </div>
        </DashboardLayout>
    );
}
