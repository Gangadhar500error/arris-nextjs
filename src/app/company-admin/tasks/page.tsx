'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import StatsCard from '@/components/ui/StatsCard';
import PageHeader from '@/components/ui/PageHeader';
import { 
    LuCheck, 
    LuUsers, 
    LuCalendar,
    LuClock,
    LuTriangle,
    LuPlus,
    LuFilter,
    LuSearch,
    LuHardHat,
    LuX,
    LuPlay
} from 'react-icons/lu';

export default function TasksManagement() {
    // Mock data
    const stats = [
        {
            title: 'Total Tasks',
            value: '156',
            icon: LuCheck,
            trend: '24 this week',
            color: 'text-blue-600'
        },
        {
            title: 'Completed',
            value: '89',
            icon: LuCheck,
            trend: '57% completion rate',
            color: 'text-green-600'
        },
        {
            title: 'In Progress',
            value: '45',
            icon: LuPlay,
            trend: 'On track',
            color: 'text-orange-600'
        },
        {
            title: 'Overdue',
            value: '8',
            icon: LuTriangle,
            trend: 'Requires attention',
            color: 'text-red-600'
        }
    ];

    const tasks = [
        {
            id: 1,
            title: 'Foundation excavation for Skyline Tower',
            project: 'Skyline Tower Phase 2',
            assignee: 'Rajesh Kumar',
            priority: 'High',
            status: 'In Progress',
            dueDate: '2024-12-10',
            estimatedHours: 40,
            actualHours: 28,
            progress: 70
        },
        {
            id: 2,
            title: 'Steel structure installation',
            project: 'Riverside Complex',
            assignee: 'Priya Sharma',
            priority: 'High',
            status: 'In Progress',
            dueDate: '2024-12-15',
            estimatedHours: 60,
            actualHours: 35,
            progress: 58
        },
        {
            id: 3,
            title: 'Electrical wiring - Floor 3',
            project: 'Tech Park Expansion',
            assignee: 'Amit Patel',
            priority: 'Medium',
            status: 'Completed',
            dueDate: '2024-12-08',
            estimatedHours: 25,
            actualHours: 22,
            progress: 100
        },
        {
            id: 4,
            title: 'Plumbing installation',
            project: 'Green Valley Residences',
            assignee: 'Sneha Reddy',
            priority: 'Low',
            status: 'Pending',
            dueDate: '2024-12-20',
            estimatedHours: 30,
            actualHours: 0,
            progress: 0
        },
        {
            id: 5,
            title: 'Safety inspection - Site A',
            project: 'Commercial Plaza',
            assignee: 'Vikram Singh',
            priority: 'High',
            status: 'Overdue',
            dueDate: '2024-12-05',
            estimatedHours: 8,
            actualHours: 0,
            progress: 0
        }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Completed': return 'bg-green-100 text-green-700';
            case 'In Progress': return 'bg-blue-100 text-blue-700';
            case 'Pending': return 'bg-amber-100 text-amber-700';
            case 'Overdue': return 'bg-red-100 text-red-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'High': return 'bg-red-100 text-red-700';
            case 'Medium': return 'bg-amber-100 text-amber-700';
            case 'Low': return 'bg-green-100 text-green-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    return (
        <div>
            <PageHeader
                title="Atlas Tasks Management"
                subtitle="Track and manage all construction tasks across projects"
                actions={
                    <div className="flex gap-2">
                        <Button variant="outline">
                            <LuFilter className="mr-2" /> Filter
                        </Button>
                        <Button>
                            <LuPlus className="mr-2" /> New Task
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

            {/* Tasks Table */}
            <Card className="p-0 overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50/50">
                    <div className="relative w-full md:max-w-xs">
                        <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all text-sm"
                        />
                    </div>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                            Export
                        </Button>
                        <Button variant="ghost" size="sm">
                            Bulk Actions
                        </Button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'title',
                                header: 'TASK',
                                render: (row) => (
                                    <div className="max-w-xs">
                                        <div className="font-semibold text-slate-800 mb-1">{row.title}</div>
                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                            <LuHardHat size={12} />
                                            <span>{row.project}</span>
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'assignee',
                                header: 'ASSIGNEE',
                                render: (row) => (
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                            <LuUsers className="w-4 h-4 text-blue-600" />
                                        </div>
                                        <span className="font-medium text-slate-700">{row.assignee}</span>
                                    </div>
                                )
                            },
                            {
                                key: 'priority',
                                header: 'PRIORITY',
                                render: (row) => (
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(row.priority)}`}>
                                        {row.priority}
                                    </span>
                                )
                            },
                            {
                                key: 'status',
                                header: 'STATUS',
                                render: (row) => (
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(row.status)}`}>
                                        {row.status}
                                    </span>
                                )
                            },
                            {
                                key: 'progress',
                                header: 'PROGRESS',
                                render: (row) => (
                                    <div className="w-full max-w-xs">
                                        <div className="flex items-center justify-between text-sm mb-1">
                                            <span className="text-slate-600">Progress</span>
                                            <span className="font-medium text-slate-800">{row.progress}%</span>
                                        </div>
                                        <div className="w-full bg-slate-200 rounded-full h-2">
                                            <div 
                                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                                style={{ width: `${row.progress}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'time',
                                header: 'TIME TRACKING',
                                render: (row) => (
                                    <div className="text-sm">
                                        <div className="flex items-center gap-1 text-slate-600">
                                            <LuClock size={12} />
                                            <span>{row.actualHours}/{row.estimatedHours}h</span>
                                        </div>
                                        <div className="text-xs text-slate-500">Due: {row.dueDate}</div>
                                    </div>
                                )
                            },
                            {
                                key: 'actions',
                                header: 'ACTIONS',
                                render: (row) => (
                                    <div className="flex gap-1">
                                        <Button variant="ghost" size="sm">
                                            Edit
                                        </Button>
                                        {row.status !== 'Completed' && (
                                            <Button variant="ghost" size="sm">
                                                <LuCheck size={14} />
                                            </Button>
                                        )}
                                    </div>
                                )
                            }
                        ]}
                        data={tasks}
                    />
                </div>
            </Card>
        </div>
    );
}
