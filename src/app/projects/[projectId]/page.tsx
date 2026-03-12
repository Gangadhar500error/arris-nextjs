'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import {
    LuBuilding2,
    LuUserCheck,
    LuPackage,
    LuUsers,
    LuFileText,
    LuShield,
    LuClock,
    LuChartBar,
    LuChevronLeft,
    LuMapPin,
    LuCalendar,
    LuPlus,
    LuEye,
    LuPencil,
    LuTriangleAlert,
    LuCircleCheck,
    LuTimer,
    LuHistory
} from 'react-icons/lu';
import Link from 'next/link';
import {
    getProjectById,
    getCompanyById,
    getTasksByProjectId,
    getMaterialsByCompanyId,
    getUsersByCompanyId,
    getDocuments,
    getActivities
} from '@/data/mockData';
import { Table } from '@/components/ui/Table';

const tabs = [
    { id: 'overview', label: 'Overview', icon: LuChartBar },
    { id: 'tasks', label: 'Tasks', icon: LuUserCheck },
    { id: 'materials', label: 'Materials', icon: LuPackage },
    { id: 'team', label: 'Team', icon: LuUsers },
    { id: 'documents', label: 'Documents', icon: LuFileText },
    { id: 'issues', label: 'Issues', icon: LuShield },
    { id: 'timeline', label: 'Timeline', icon: LuClock },
    { id: 'reports', label: 'Reports', icon: LuFileText },
];

const tabLabels = {
    overview: 'Project Overview',
    tasks: 'Task Management',
    materials: 'Project Materials',
    team: 'Resources & Team',
    documents: 'Technical Documents',
    issues: 'Incident Reporting',
    timeline: 'Development Timeline',
    reports: 'Execution Reports'
};

export default function ProjectDetailsPage() {
    const params = useParams();
    const projectId = parseInt(params.projectId as string);
    const [activeTab, setActiveTab] = useState('overview');

    const project = getProjectById(projectId);
    const company = project ? getCompanyById(project.companyId) : null;
    const projectTasks = getTasksByProjectId(projectId);
    const projectMaterials = project ? getMaterialsByCompanyId(project.companyId) : [];
    const projectTeam = project ? getUsersByCompanyId(project.companyId) : [];
    const projectDocs = getDocuments();
    const projectActivities = getActivities();

    if (!project) {
        return (
            <DashboardLayout>
                <div className="p-8 text-center bg-white rounded-3xl shadow-sm border border-slate-100">
                    <h2 className="text-2xl font-black text-slate-800">Project Not Found</h2>
                    <Link href="/projects" className="text-primary font-bold mt-4 inline-block hover:underline">Back to Projects</Link>
                </div>
            </DashboardLayout>
        );
    }

    const stats = [
        { label: 'Completion Rate', value: `${project.progress}%`, icon: LuUserCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Estimated Budget', value: project.budget, icon: LuChartBar, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: 'Start Date', value: project.startDate, icon: LuCalendar, color: 'text-purple-600', bg: 'bg-purple-50' },
        { label: 'Project Status', value: project.status, icon: LuShield, color: 'text-amber-600', bg: 'bg-amber-50' },
    ];

    const ActionButtons = ({ viewUrl, editUrl }: { viewUrl?: string, editUrl?: string }) => (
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
                    href="/projects"
                    className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary transition-colors group w-fit"
                >
                    <LuChevronLeft className="group-hover:-translate-x-1 transition-transform" />
                    Back to Projects
                </Link>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-blue-100 text-blue-700">
                            {project.status}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="text-sm font-bold text-slate-500 flex items-center gap-1">
                            <LuMapPin size={14} /> {project.location}
                        </span>
                    </div>
                    <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-none mb-2">{project.name}</h1>
                    {company && (
                        <p className="text-slate-500 mt-1 font-medium flex items-center gap-2">
                            <LuBuilding2 size={16} /> Lead Contractor:
                            <Link href={`/companies/${company.id}`} className="text-slate-800 font-bold underline decoration-primary/30 decoration-2">
                                {company.name}
                            </Link>
                        </p>
                    )}
                </div>
                <div className="flex flex-wrap gap-3">
                    <Button variant="outline" className="rounded-xl border-slate-200 hover:bg-slate-50 font-bold">Export Report</Button>
                    <Button className="rounded-xl shadow-lg shadow-primary/20 font-bold">Configure Project</Button>
                </div>
            </div>

            <Card className="mb-8 p-8 bg-slate-900 border-none relative overflow-hidden group rounded-[2.5rem]">
                <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-12">
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-white font-black text-xl tracking-wide uppercase text-[10px] opacity-60">Phase Completion</h3>
                            <span className="text-white text-3xl font-black tabular-nums">{project.progress}%</span>
                        </div>
                        <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden p-1 shadow-inner">
                            <div
                                className="h-full bg-gradient-to-r from-orange-400 to-primary rounded-full shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-all duration-1000"
                                style={{ width: `${project.progress}%` }}
                            />
                        </div>
                        <p className="text-white/40 text-[10px] font-bold uppercase mt-4 tracking-widest">Target Deadline: {project.endDate}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-x-12 gap-y-6 pt-6 md:pt-0 md:border-l md:border-white/10 md:pl-12">
                        <div>
                            <p className="text-[10px] uppercase font-bold text-white/40 tracking-widest mb-1">Contract Value</p>
                            <p className="text-xl font-black text-white tabular-nums tracking-tight">{project.budget}</p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase font-bold text-white/40 tracking-widest mb-1">Commencement</p>
                            <p className="text-xl font-black text-white tabular-nums tracking-tight">{project.startDate}</p>
                        </div>
                    </div>
                </div>
            </Card>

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
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((stat, idx) => (
                            <Card key={idx} className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-white hover:ring-primary transition-all group rounded-[2rem]">
                                <div className="flex items-center gap-5">
                                    <div className={cn("w-16 h-16 rounded-[1.25rem] flex items-center justify-center text-3xl group-hover:scale-110 transition-transform shadow-sm", stat.bg, stat.color)}>
                                        <stat.icon size={30} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">{stat.label}</p>
                                        <h3 className="text-2xl font-black text-slate-800 tracking-tight">{stat.value}</h3>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}

                {activeTab === 'tasks' && (
                    <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                        <div className="p-6 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                            <h3 className="text-lg font-black text-slate-800 tracking-tight">Active Work Items</h3>
                            <Button size="sm" className="rounded-xl font-bold"><LuPlus className="mr-2" /> New Task</Button>
                        </div>
                        <Table
                            columns={[
                                {
                                    key: 'name',
                                    header: 'Task Description',
                                    render: (row) => (
                                        <div className="group">
                                            <span className="font-bold text-slate-800 block leading-tight">{row.name}</span>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Assigned to: {row.assignee}</span>
                                        </div>
                                    )
                                },
                                {
                                    key: 'status',
                                    header: 'Current Status',
                                    render: (row) => (
                                        <div className="flex items-center gap-2">
                                            {row.status === 'Completed' ? <LuCircleCheck className="text-emerald-500" size={14} /> : <LuTimer className="text-blue-500" size={14} />}
                                            <span className={cn(
                                                "text-[10px] font-black uppercase tracking-widest",
                                                row.status === 'Completed' ? "text-emerald-600" : "text-blue-600"
                                            )}>{row.status}</span>
                                        </div>
                                    )
                                },
                                { key: 'dueDate', header: 'Target Date', render: (row) => <span className="text-xs font-bold text-slate-500 tabular-nums">{row.dueDate}</span> },
                                { key: 'actions', header: '', render: (row) => <ActionButtons /> }
                            ]}
                            data={projectTasks}
                        />
                    </Card>
                )}

                {activeTab === 'materials' && (
                    <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                        <div className="p-6 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                            <h3 className="text-lg font-black text-slate-800 tracking-tight">Site Logistics</h3>
                            <Button size="sm" className="rounded-xl font-bold"><LuPlus className="mr-2" /> Request Material</Button>
                        </div>
                        <Table
                            columns={[
                                {
                                    key: 'name',
                                    header: 'Material Allocation',
                                    render: (row) => (
                                        <div className="group">
                                            <span className="font-bold text-slate-800 group-hover:text-primary transition-colors block leading-tight">{row.name}</span>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{row.sku}</span>
                                        </div>
                                    )
                                },
                                { key: 'stock', header: 'On-Site Inventory', render: (row) => <span className="text-sm font-black text-slate-800 tabular-nums">{row.stock}</span> },
                                {
                                    key: 'status',
                                    header: 'Supply Health',
                                    render: (row) => (
                                        <span className={cn(
                                            "px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tight",
                                            row.status === 'In Stock' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                                        )}>{row.status}</span>
                                    )
                                },
                                { key: 'actions', header: '', render: (row) => <ActionButtons viewUrl={`/materials/${row.id}`} /> }
                            ]}
                            data={projectMaterials}
                        />
                    </Card>
                )}

                {activeTab === 'team' && (
                    <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                        <div className="p-6 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                            <h3 className="text-lg font-black text-slate-800 tracking-tight">Personnel & Resources</h3>
                            <Button size="sm" className="rounded-xl font-bold"><LuPlus className="mr-2" /> Assign Staff</Button>
                        </div>
                        <Table
                            columns={[
                                {
                                    key: 'name',
                                    header: 'Team Member',
                                    render: (row) => (
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-xs">{row.name.charAt(0)}</div>
                                            <div>
                                                <span className="font-bold text-slate-800 block leading-tight">{row.name}</span>
                                                <span className="text-[10px] font-bold text-slate-400 lowercase">{row.email}</span>
                                            </div>
                                        </div>
                                    )
                                },
                                { key: 'role', header: 'Professional Role', render: (row) => <span className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md tracking-widest">{row.role}</span> },
                                { key: 'joined', header: 'Assignment Date', render: (row) => <span className="text-xs font-bold text-slate-500 tabular-nums">{row.joined}</span> },
                                { key: 'actions', header: '', render: (row) => <ActionButtons viewUrl={`/users/${row.id}`} /> }
                            ]}
                            data={projectTeam}
                        />
                    </Card>
                )}

                {activeTab === 'documents' && (
                    <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                        <div className="p-6 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                            <h3 className="text-lg font-black text-slate-800 tracking-tight">Technical Assets</h3>
                            <Button size="sm" className="rounded-xl font-bold"><LuPlus className="mr-2" /> Upload Spec</Button>
                        </div>
                        <Table
                            columns={[
                                {
                                    key: 'name',
                                    header: 'Document Name',
                                    render: (row) => (
                                        <div className="flex items-center gap-3 font-bold text-slate-800"><LuFileText className="text-primary" size={16} /> {row.name}</div>
                                    )
                                },
                                { key: 'type', header: 'Format', render: (row) => <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{row.type} • {row.size}</span> },
                                { key: 'date', header: 'Modified', render: (row) => <span className="text-xs font-bold text-slate-500 tabular-nums">{row.date}</span> },
                                { key: 'actions', header: '', render: (row) => <ActionButtons /> }
                            ]}
                            data={projectDocs}
                        />
                    </Card>
                )}

                {['issues', 'timeline', 'reports'].includes(activeTab) && (
                    <Card className="p-24 text-center border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2.5rem]">
                        <div className="max-w-md mx-auto">
                            <div className="w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center mx-auto mb-6 transform rotate-3">
                                {tabs.find(t => t.id === activeTab)?.icon && React.createElement(tabs.find(t => t.id === activeTab)!.icon, { size: 28, className: "text-slate-300" })}
                            </div>
                            <h3 className="text-xl font-black text-slate-800 tracking-tight capitalize">{activeTab} Stream</h3>
                            <p className="text-slate-500 mt-2 font-medium">Detailed synchronization of {activeTab} for "{project.name}" is active.</p>
                            <Button variant="outline" className="mt-8 rounded-xl opacity-50 cursor-not-allowed">Generate Live Feed</Button>
                        </div>
                    </Card>
                )}
            </div>
        </DashboardLayout>
    );
}
