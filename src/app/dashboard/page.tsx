'use client';

import React from 'react';
import {
    LuBuilding2,
    LuUsers,
    LuFolderKanban,
    LuDollarSign,
    LuClock
} from "react-icons/lu";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    AreaChart,
    Area
} from "recharts";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import StatsCard from "@/components/ui/StatsCard";
import DataTable from "@/components/ui/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import PageHeader from "@/components/ui/PageHeader";
import Link from "next/link";

const projectGrowth = [
    { month: "Jan", projects: 12 }, { month: "Feb", projects: 19 }, { month: "Mar", projects: 28 },
    { month: "Apr", projects: 35 }, { month: "May", projects: 42 }, { month: "Jun", projects: 55 },
];

const revenueData = [
    { month: "Jan", revenue: 45000 }, { month: "Feb", revenue: 52000 }, { month: "Mar", revenue: 61000 },
    { month: "Apr", revenue: 58000 }, { month: "May", revenue: 72000 }, { month: "Jun", revenue: 85000 },
];

const userRegistrations = [
    { month: "Jan", users: 120 }, { month: "Feb", users: 185 }, { month: "Mar", users: 240 },
    { month: "Apr", users: 310 }, { month: "May", users: 380 }, { month: "Jun", users: 460 },
];

const recentCompanies = [
    { name: "Atlas Construction", owner: "John Smith", projects: 12, users: 45, status: "Active" },
    { name: "BuildRight Corp", owner: "Sarah Lee", projects: 8, users: 32, status: "Active" },
    { name: "Metro Builders", owner: "Mike Chen", projects: 5, users: 18, status: "Pending" },
    { name: "Pioneer Homes", owner: "Emily Park", projects: 3, users: 12, status: "Active" },
];

const recentProjects = [
    { name: "Downtown Tower", company: "Atlas Construction", status: "In Progress", progress: 72 },
    { name: "Harbor Bridge", company: "BuildRight Corp", status: "In Progress", progress: 45 },
    { name: "Sunset Mall", company: "Metro Builders", status: "Pending", progress: 10 },
    { name: "Green Valley Homes", company: "Pioneer Homes", status: "Active", progress: 88 },
];

const recentActivities = [
    { action: "New company registered", detail: "Atlas Construction", time: "2 min ago" },
    { action: "Project milestone reached", detail: "Downtown Tower - Phase 3", time: "15 min ago" },
    { action: "Invoice paid", detail: "₹12,500 from BuildRight Corp", time: "1 hour ago" },
    { action: "New user signed up", detail: "engineer@metro.com", time: "2 hours ago" },
    { action: "Support ticket opened", detail: "Payment gateway issue", time: "3 hours ago" },
];

export default function DashboardPage() {
    return (
        <DashboardLayout>
            <PageHeader title="Dashboard" subtitle="Welcome back, Super Admin" />

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
                <StatsCard title="Total Companies" value="156" icon={LuBuilding2} trend="12% from last month" trendUp linkTo="/companies" />
                <StatsCard title="Total Users" value="2,847" icon={LuUsers} trend="8% from last month" trendUp linkTo="/users" />
                <StatsCard title="Active Projects" value="342" icon={LuFolderKanban} trend="15% from last month" trendUp linkTo="/projects" />
                <StatsCard title="Total Revenue" value="₹1.2M" icon={LuDollarSign} trend="22% from last month" trendUp linkTo="/revenue" />
                <StatsCard title="Pending Approvals" value="23" icon={LuClock} trend="5 new today" linkTo="/tickets" />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                    <h3 className="font-semibold text-slate-800 mb-4">Project Growth</h3>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={projectGrowth}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                            <Bar dataKey="projects" fill="#f97316" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                    <h3 className="font-semibold text-slate-800 mb-4">Revenue Trends</h3>
                    <ResponsiveContainer width="100%" height={220}>
                        <AreaChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                            <Area type="monotone" dataKey="revenue" fill="rgba(249, 115, 22, 0.1)" stroke="#f97316" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                    <h3 className="font-semibold text-slate-800 mb-4">User Registrations</h3>
                    <ResponsiveContainer width="100%" height={220}>
                        <LineChart data={userRegistrations}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                            <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4, fill: '#3b82f6' }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 items-stretch">
                <div className="flex flex-col h-full">
                    <h3 className="font-semibold text-slate-800 mb-3 ml-1">Recent Companies</h3>
                    <DataTable
                        className="flex-1"
                        columns={[
                            { key: "name", label: "Company", render: (r) => <span className="font-medium text-slate-800">{r.name as string}</span> },
                            { key: "owner", label: "Owner" },
                            {
                                key: "projects", label: "Projects",
                                render: (r) => <Link href={`/companies/${(r.name as string).toLowerCase().replace(/ /g, "-")}/projects`} className="text-primary hover:underline font-semibold">{r.projects as number}</Link>
                            },
                            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status as string} /> },
                        ]}
                        data={recentCompanies}
                    />
                </div>
                <div className="flex flex-col h-full">
                    <h3 className="font-semibold text-slate-800 mb-3 ml-1">Recent Projects</h3>
                    <DataTable
                        className="flex-1"
                        columns={[
                            {
                                key: "name", label: "Project",
                                render: (r) => <Link href={`/projects/${(r.name as string).toLowerCase().replace(/ /g, "-")}`} className="font-medium text-primary hover:underline">{r.name as string}</Link>
                            },
                            { key: "company", label: "Company" },
                            { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status as string} /> },
                            {
                                key: "progress", label: "Progress",
                                render: (r) => (
                                    <div className="flex items-center gap-2">
                                        <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${r.progress}%` }} />
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-500">{r.progress as number}%</span>
                                    </div>
                                ),
                            },
                        ]}
                        data={recentProjects}
                    />
                </div>
            </div>

            {/* Activity */}
            <div>
                <h3 className="font-semibold text-slate-800 mb-3 ml-1">Recent Activity</h3>
                <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 shadow-sm overflow-hidden">
                    {recentActivities.map((a, i) => (
                        <div key={i} className="flex items-center justify-between px-5 py-4 hover:bg-slate-50 transition-colors group">
                            <div className="flex items-center gap-4">
                                <div className="w-2 h-2 rounded-full bg-orange-400 group-hover:scale-125 transition-transform" />
                                <div>
                                    <p className="text-sm font-semibold text-slate-800">{a.action}</p>
                                    <p className="text-xs text-slate-500 mt-0.5">{a.detail}</p>
                                </div>
                            </div>
                            <span className="text-xs font-medium text-slate-400 whitespace-nowrap bg-slate-50 px-2 py-1 rounded-md">{a.time}</span>
                        </div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
};
