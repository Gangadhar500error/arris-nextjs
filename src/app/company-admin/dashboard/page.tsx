'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import StatsCard from '@/components/ui/StatsCard';
import PageHeader from '@/components/ui/PageHeader';
import { 
    LuHardHat, 
    LuCheck, 
    LuPlay,
    LuUsers,
    LuDollarSign,
    LuReceipt,
    LuCreditCard,
    LuTrendingUp,
    LuCalendar,
    LuTriangle,
    LuPackage,
    LuEye,
    LuPlus
} from 'react-icons/lu';

export default function CompanyAdminDashboard() {
    // Mock data for company admin dashboard
    const stats = [
        {
            title: 'Active Projects',
            value: '12',
            icon: LuHardHat,
            trend: '3 starting this month',
            color: 'text-blue-600'
        },
        {
            title: 'Completed Projects',
            value: '28',
            icon: LuCheck,
            trend: '+4 this quarter',
            color: 'text-green-600',
            trendUp: true
        },
        {
            title: 'Ongoing Tasks',
            value: '45',
            icon: LuPlay,
            trend: '8 high priority',
            color: 'text-orange-600'
        },
        {
            title: 'Total Engineers',
            value: '18',
            icon: LuUsers,
            trend: '2 new hires',
            color: 'text-purple-600'
        },
        {
            title: 'Project Budget',
            value: '₹45.2Cr',
            icon: LuDollarSign,
            trend: '+8% this year',
            color: 'text-emerald-600',
            trendUp: true
        },
        {
            title: 'Expenses',
            value: '₹32.8Cr',
            icon: LuReceipt,
            trend: '+5% this month',
            color: 'text-red-600'
        },
        {
            title: 'Pending Payments',
            value: '₹8.5Cr',
            icon: LuCreditCard,
            trend: '3 invoices overdue',
            color: 'text-amber-600'
        }
    ];

    const recentProjects = [
        {
            id: 1,
            name: 'Skyline Tower Phase 2',
            client: 'Urban Developers',
            progress: 65,
            status: 'In Progress',
            deadline: '2024-12-15',
            budget: '₹8.5Cr',
            manager: 'Rajesh Kumar'
        },
        {
            id: 2,
            name: 'Riverside Complex',
            client: 'City Builders',
            progress: 40,
            status: 'In Progress',
            deadline: '2025-03-20',
            budget: '₹12.2Cr',
            manager: 'Priya Sharma'
        },
        {
            id: 3,
            name: 'Tech Park Expansion',
            client: 'Innovation Corp',
            progress: 85,
            status: 'In Progress',
            deadline: '2024-10-30',
            budget: '₹15.8Cr',
            manager: 'Amit Patel'
        },
        {
            id: 4,
            name: 'Green Valley Residences',
            client: 'Eco Homes Ltd',
            progress: 100,
            status: 'Completed',
            deadline: '2024-06-30',
            budget: '₹6.5Cr',
            manager: 'Sneha Reddy'
        }
    ];

    const monthlyExpenses = [
        { month: 'Jan', amount: 2.8 },
        { month: 'Feb', amount: 3.2 },
        { month: 'Mar', amount: 2.9 },
        { month: 'Apr', amount: 3.5 },
        { month: 'May', amount: 3.1 },
        { month: 'Jun', amount: 2.7 }
    ];

    const taskCompletion = [
        { category: 'Foundation', completed: 85, total: 100 },
        { category: 'Structural', completed: 60, total: 100 },
        { category: 'Electrical', completed: 40, total: 100 },
        { category: 'Plumbing', completed: 70, total: 100 },
        { category: 'Finishing', completed: 30, total: 100 }
    ];

    const upcomingDeadlines = [
        {
            project: 'Skyline Tower Phase 2',
            task: 'Foundation Completion',
            deadline: '2024-12-15',
            priority: 'High'
        },
        {
            project: 'Riverside Complex',
            task: 'Steel Structure Installation',
            deadline: '2024-12-20',
            priority: 'High'
        },
        {
            project: 'Tech Park Expansion',
            task: 'Final Inspection',
            deadline: '2024-12-30',
            priority: 'Medium'
        }
    ];

    return (
        <div>
            <PageHeader
                title="Atlas Dashboard"
                subtitle="Complete overview of your construction company operations"
                actions={
                    <div className="flex gap-2">
                        <Button variant="outline">
                            <LuEye className="mr-2" /> View Reports
                        </Button>
                        <Button>
                            <LuPlus className="mr-2" /> New Project
                        </Button>
                    </div>
                }
            />

            {/* Stats Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
                {stats.map((stat, index) => (
                    <StatsCard
                        key={index}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        trend={stat.trend}
                        trendUp={stat.trendUp}
                    />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {/* Project Progress Chart */}
                <Card className="lg:col-span-2 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-slate-800">Project Progress</h3>
                        <Button variant="ghost" size="sm">
                            View All Projects
                        </Button>
                    </div>
                    
                    <div className="space-y-4">
                        {recentProjects.map((project) => (
                            <div key={project.id} className="p-4 bg-slate-50 rounded-lg">
                                <div className="flex items-center justify-between mb-3">
                                    <div>
                                        <h4 className="font-semibold text-slate-800">{project.name}</h4>
                                        <p className="text-sm text-slate-500">{project.client}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            project.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                            'bg-blue-100 text-blue-700'
                                        }`}>
                                            {project.status}
                                        </span>
                                        <p className="text-sm text-slate-500 mt-1">{project.budget}</p>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex items-center justify-between text-sm mb-2">
                                        <span className="text-slate-600">Progress</span>
                                        <span className="font-medium text-slate-800">{project.progress}%</span>
                                    </div>
                                    <div className="w-full bg-slate-200 rounded-full h-3">
                                        <div 
                                            className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                                            style={{ width: `${project.progress}%` }}
                                        ></div>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-2">Deadline: {project.deadline}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Upcoming Deadlines */}
                <Card className="p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <LuCalendar className="text-red-600" size={20} />
                        <h3 className="text-lg font-semibold text-slate-800">Upcoming Deadlines</h3>
                    </div>
                    
                    <div className="space-y-4">
                        {upcomingDeadlines.map((deadline, index) => (
                            <div key={index} className="p-3 bg-slate-50 rounded-lg">
                                <div className="flex items-start justify-between mb-2">
                                    <div className="flex-1">
                                        <h4 className="font-medium text-slate-800 text-sm">{deadline.task}</h4>
                                        <p className="text-xs text-slate-500 mt-1">{deadline.project}</p>
                                    </div>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                        deadline.priority === 'High' ? 'bg-red-100 text-red-700' :
                                        'bg-amber-100 text-amber-700'
                                    }`}>
                                        {deadline.priority}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-slate-600">
                                    <LuCalendar size={12} />
                                    <span>{deadline.deadline}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Monthly Expenses Chart */}
                <Card className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <LuReceipt className="text-orange-600" size={20} />
                            <h3 className="text-lg font-semibold text-slate-800">Monthly Expenses</h3>
                        </div>
                        <Button variant="ghost" size="sm">
                            View Details
                        </Button>
                    </div>
                    
                    <div className="space-y-4">
                        {monthlyExpenses.map((expense, index) => (
                            <div key={index} className="flex items-center justify-between">
                                <span className="text-sm font-medium text-slate-700">{expense.month}</span>
                                <div className="flex items-center gap-3">
                                    <div className="w-32 bg-slate-200 rounded-full h-2">
                                        <div 
                                            className="bg-orange-600 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${(expense.amount / 3.5) * 100}%` }}
                                        ></div>
                                    </div>
                                    <span className="text-sm font-semibold text-slate-800 w-16 text-right">
                                        ₹{expense.amount}Cr
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    <div className="mt-6 pt-4 border-t border-slate-200">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-600">Total Average</span>
                            <span className="text-lg font-bold text-slate-800">₹3.03Cr/month</span>
                        </div>
                    </div>
                </Card>

                {/* Task Completion Chart */}
                <Card className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <LuCheck className="text-green-600" size={20} />
                            <h3 className="text-lg font-semibold text-slate-800">Task Completion</h3>
                        </div>
                        <Button variant="ghost" size="sm">
                            View Tasks
                        </Button>
                    </div>
                    
                    <div className="space-y-4">
                        {taskCompletion.map((task, index) => (
                            <div key={index} className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-slate-700">{task.category}</span>
                                    <span className="text-sm text-slate-600">{task.completed}%</span>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-2">
                                    <div 
                                        className={`h-2 rounded-full transition-all duration-300 ${
                                            task.completed >= 80 ? 'bg-green-600' :
                                            task.completed >= 60 ? 'bg-blue-600' :
                                            task.completed >= 40 ? 'bg-amber-600' : 'bg-red-600'
                                        }`}
                                        style={{ width: `${task.completed}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    <div className="mt-6 pt-4 border-t border-slate-200">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-600">Overall Completion</span>
                            <span className="text-lg font-bold text-green-600">58%</span>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
