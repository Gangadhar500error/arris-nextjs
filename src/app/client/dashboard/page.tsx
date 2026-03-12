'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import StatsCard from '@/components/ui/StatsCard';
import PageHeader from '@/components/ui/PageHeader';
import { 
    LuHardHat, 
    LuFileText, 
    LuDollarSign,
    LuCalendar,
    LuMessageSquare,
    LuTrendingUp,
    LuClock,
    LuTriangle
} from 'react-icons/lu';

export default function ClientDashboard() {
    // Mock data for client
    const stats = [
        {
            title: 'Active Projects',
            value: '3',
            icon: LuHardHat,
            trend: '2 on schedule',
            color: 'text-green-600'
        },
        {
            title: 'Total Investment',
            value: '₹2.8Cr',
            icon: LuDollarSign,
            trend: 'Paid: ₹2.1Cr',
            color: 'text-blue-600'
        },
        {
            title: 'Documents',
            value: '24',
            icon: LuFileText,
            trend: '5 pending review',
            color: 'text-purple-600'
        },
        {
            title: 'Completion Rate',
            value: '68%',
            icon: LuTrendingUp,
            trend: 'Above average',
            color: 'text-emerald-600',
            trendUp: true
        }
    ];

    const recentProjects = [
        {
            id: 1,
            name: 'Skyline Tower Phase 2',
            progress: 75,
            status: 'On Track',
            nextMilestone: 'Flooring Work',
            deadline: '2024-12-15',
            manager: 'Rajesh Kumar'
        },
        {
            id: 2,
            name: 'Riverside Complex',
            progress: 45,
            status: 'On Track',
            nextMilestone: 'Structural Work',
            deadline: '2025-03-20',
            manager: 'Priya Sharma'
        },
        {
            id: 3,
            name: 'Tech Park Expansion',
            progress: 90,
            status: 'Ahead of Schedule',
            nextMilestone: 'Final Inspection',
            deadline: '2024-10-30',
            manager: 'Amit Patel'
        }
    ];

    const upcomingEvents = [
        {
            title: 'Site Visit - Skyline Tower',
            date: 'Dec 12, 2024',
            time: '10:00 AM',
            type: 'visit'
        },
        {
            title: 'Progress Review Meeting',
            date: 'Dec 15, 2024',
            time: '2:00 PM',
            type: 'meeting'
        },
        {
            title: 'Payment Due - Riverside',
            date: 'Dec 20, 2024',
            time: 'All Day',
            type: 'payment'
        }
    ];

    const recentMessages = [
        {
            from: 'Rajesh Kumar',
            subject: 'Weekly Progress Update',
            time: '2 hours ago',
            unread: true
        },
        {
            from: 'Priya Sharma',
            subject: 'Material Selection Required',
            time: '5 hours ago',
            unread: true
        },
        {
            from: 'Amit Patel',
            subject: 'Schedule Change Notice',
            time: '1 day ago',
            unread: false
        }
    ];

    return (
        <div>
            <PageHeader
                title="Client Dashboard"
                subtitle="Track your construction projects and communicate with the team"
                actions={
                    <Button>
                        <LuMessageSquare className="mr-2" /> Send Message
                    </Button>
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
                        trendUp={stat.trendUp}
                    />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Projects */}
                <Card className="lg:col-span-2 p-0 overflow-hidden">
                    <div className="p-6 border-b border-slate-100">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-800">My Projects</h3>
                            <Button variant="ghost" size="sm">
                                View All Projects
                            </Button>
                        </div>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {recentProjects.map((project) => (
                            <div key={project.id} className="p-6 hover:bg-slate-50 transition-colors">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h4 className="font-semibold text-slate-800 mb-1">{project.name}</h4>
                                        <p className="text-sm text-slate-500">Manager: {project.manager}</p>
                                    </div>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                        project.status === 'Ahead of Schedule' ? 'bg-green-100 text-green-700' :
                                        project.status === 'On Track' ? 'bg-blue-100 text-blue-700' :
                                        'bg-amber-100 text-amber-700'
                                    }`}>
                                        {project.status}
                                    </span>
                                </div>
                                <div className="space-y-3">
                                    <div>
                                        <div className="flex items-center justify-between text-sm mb-1">
                                            <span className="text-slate-600">Progress</span>
                                            <span className="font-medium text-slate-800">{project.progress}%</span>
                                        </div>
                                        <div className="w-full bg-slate-200 rounded-full h-2">
                                            <div 
                                                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                                                style={{ width: `${project.progress}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-slate-500">Next: {project.nextMilestone}</span>
                                        <span className="text-slate-600">Deadline: {project.deadline}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Side Column */}
                <div className="space-y-6">
                    {/* Upcoming Events */}
                    <Card className="p-0 overflow-hidden">
                        <div className="p-6 border-b border-slate-100">
                            <div className="flex items-center gap-2">
                                <LuCalendar className="text-blue-600" size={20} />
                                <h3 className="text-lg font-semibold text-slate-800">Upcoming Events</h3>
                            </div>
                        </div>
                        <div className="p-6 space-y-4">
                            {upcomingEvents.map((event, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <div className={`w-2 h-2 rounded-full mt-2 ${
                                        event.type === 'payment' ? 'bg-red-500' :
                                        event.type === 'meeting' ? 'bg-blue-500' : 'bg-green-500'
                                    }`}></div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-slate-800 mb-1">{event.title}</p>
                                        <p className="text-xs text-slate-500">{event.date} at {event.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Recent Messages */}
                    <Card className="p-0 overflow-hidden">
                        <div className="p-6 border-b border-slate-100">
                            <div className="flex items-center gap-2">
                                <LuMessageSquare className="text-purple-600" size={20} />
                                <h3 className="text-lg font-semibold text-slate-800">Recent Messages</h3>
                            </div>
                        </div>
                        <div className="p-6 space-y-4">
                            {recentMessages.map((message, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <div className={`w-2 h-2 rounded-full mt-2 ${
                                        message.unread ? 'bg-purple-500' : 'bg-slate-300'
                                    }`}></div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-slate-800 mb-1">{message.subject}</p>
                                        <p className="text-xs text-slate-500">From {message.from} • {message.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
