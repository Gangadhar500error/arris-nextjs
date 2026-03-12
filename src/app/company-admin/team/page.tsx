'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import StatsCard from '@/components/ui/StatsCard';
import PageHeader from '@/components/ui/PageHeader';
import { 
    LuUsers, 
    LuHardHat, 
    LuUserCheck,
    LuUserX,
    LuTrendingUp,
    LuPlus,
    LuMail,
    LuPhone,
    LuMapPin,
    LuSearch,
    LuFilter,
    LuCalendar,
    LuBriefcase
} from 'react-icons/lu';

export default function TeamManagement() {
    // Mock data
    const stats = [
        {
            title: 'Total Team',
            value: '48',
            icon: LuUsers,
            trend: '5 new this month',
            color: 'text-blue-600'
        },
        {
            title: 'Active Now',
            value: '42',
            icon: LuUserCheck,
            trend: 'On site today',
            color: 'text-green-600'
        },
        {
            title: 'On Leave',
            value: '6',
            icon: LuUserX,
            trend: '2 approved',
            color: 'text-amber-600'
        },
        {
            title: 'Departments',
            value: '6',
            icon: LuHardHat,
            trend: 'All active',
            color: 'text-purple-600'
        }
    ];

    const teamMembers = [
        {
            id: 1,
            name: 'Rajesh Kumar',
            email: 'rajesh.k@company.com',
            phone: '+91 98765 43210',
            role: 'Project Manager',
            department: 'Management',
            status: 'Active',
            avatar: 'RK',
            joinDate: '2022-03-15',
            projects: 3,
            location: 'Mumbai Office',
            performance: 'Excellent'
        },
        {
            id: 2,
            name: 'Priya Sharma',
            email: 'priya.s@company.com',
            phone: '+91 98765 43211',
            role: 'Site Engineer',
            department: 'Engineering',
            status: 'Active',
            avatar: 'PS',
            joinDate: '2023-01-20',
            projects: 2,
            location: 'Skyline Tower Site',
            performance: 'Good'
        },
        {
            id: 3,
            name: 'Amit Patel',
            email: 'amit.p@company.com',
            phone: '+91 98765 43212',
            role: 'Safety Officer',
            department: 'Safety',
            status: 'On Leave',
            avatar: 'AP',
            joinDate: '2022-08-10',
            projects: 4,
            location: 'Riverside Complex',
            performance: 'Excellent'
        },
        {
            id: 4,
            name: 'Sneha Reddy',
            email: 'sneha.r@company.com',
            phone: '+91 98765 43213',
            role: 'Architect',
            department: 'Design',
            status: 'Active',
            avatar: 'SR',
            joinDate: '2023-05-01',
            projects: 1,
            location: 'Mumbai Office',
            performance: 'Good'
        },
        {
            id: 5,
            name: 'Vikram Singh',
            email: 'vikram.s@company.com',
            phone: '+91 98765 43214',
            role: 'Construction Worker',
            department: 'Labor',
            status: 'Active',
            avatar: 'VS',
            joinDate: '2021-11-15',
            projects: 5,
            location: 'Tech Park Site',
            performance: 'Good'
        },
        {
            id: 6,
            name: 'Nisha Gupta',
            email: 'nisha.g@company.com',
            phone: '+91 98765 43215',
            role: 'HR Manager',
            department: 'HR',
            status: 'Active',
            avatar: 'NG',
            joinDate: '2022-01-10',
            projects: 0,
            location: 'Mumbai Office',
            performance: 'Excellent'
        }
    ];

    const getPerformanceColor = (performance: string) => {
        switch (performance) {
            case 'Excellent': return 'bg-green-100 text-green-700';
            case 'Good': return 'bg-blue-100 text-blue-700';
            case 'Average': return 'bg-amber-100 text-amber-700';
            case 'Poor': return 'bg-red-100 text-red-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    return (
        <div>
            <PageHeader
                title="Team Management"
                subtitle="Manage your construction team and workforce"
                actions={
                    <div className="flex gap-2">
                        <Button variant="outline">
                            <LuFilter className="mr-2" /> Filter
                        </Button>
                        <Button>
                            <LuPlus className="mr-2" /> Add Team Member
                        </Button>
                    </div>
                }
            />

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {stats.map((stat, index) => (
                    <StatsCard
                        key={index}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        trend={stat.trend}
                    />
                ))}
            </div>

            {/* Team Members Table */}
            <Card className="p-0 overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50/50">
                    <div className="relative w-full md:max-w-xs">
                        <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search team members..."
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all text-sm"
                        />
                    </div>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                            Export List
                        </Button>
                        <Button variant="ghost" size="sm">
                            Schedule
                        </Button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'member',
                                header: 'TEAM MEMBER',
                                render: (row) => (
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold text-sm">
                                            {row.avatar}
                                        </div>
                                        <div>
                                            <div className="font-semibold text-slate-800">{row.name}</div>
                                            <div className="text-sm text-slate-500">{row.role}</div>
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'contact',
                                header: 'CONTACT',
                                render: (row) => (
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <LuMail size={14} />
                                            <span className="truncate max-w-[150px]">{row.email}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <LuPhone size={14} />
                                            <span>{row.phone}</span>
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'department',
                                header: 'DEPARTMENT',
                                render: (row) => (
                                    <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
                                        {row.department}
                                    </span>
                                )
                            },
                            {
                                key: 'status',
                                header: 'STATUS',
                                render: (row) => (
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                        row.status === 'Active' ? 'bg-green-100 text-green-700' :
                                        'bg-amber-100 text-amber-700'
                                    }`}>
                                        {row.status}
                                    </span>
                                )
                            },
                            {
                                key: 'location',
                                header: 'LOCATION',
                                render: (row) => (
                                    <div className="flex items-center gap-2 text-sm text-slate-600">
                                        <LuMapPin size={14} />
                                        <span>{row.location}</span>
                                    </div>
                                )
                            },
                            {
                                key: 'projects',
                                header: 'PROJECTS',
                                render: (row) => (
                                    <div className="text-center">
                                        <span className="font-semibold text-slate-800">{row.projects}</span>
                                        <div className="text-xs text-slate-500">active</div>
                                    </div>
                                )
                            },
                            {
                                key: 'performance',
                                header: 'PERFORMANCE',
                                render: (row) => (
                                    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getPerformanceColor(row.performance)}`}>
                                        {row.performance}
                                    </span>
                                )
                            },
                            {
                                key: 'joinDate',
                                header: 'JOIN DATE',
                                render: (row) => (
                                    <div className="text-sm text-slate-600">
                                        <div className="flex items-center gap-1">
                                            <LuCalendar size={14} />
                                            <span>{row.joinDate}</span>
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'actions',
                                header: 'ACTIONS',
                                render: (row) => (
                                    <div className="flex gap-1">
                                        <Button variant="ghost" size="sm">
                                            View
                                        </Button>
                                        <Button variant="ghost" size="sm">
                                            Edit
                                        </Button>
                                    </div>
                                )
                            }
                        ]}
                        data={teamMembers}
                    />
                </div>
            </Card>
        </div>
    );
}
