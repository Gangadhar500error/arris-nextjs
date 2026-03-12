'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import PageHeader from '@/components/ui/PageHeader';
import { 
    LuFileText,
    LuPlus,
    LuCalendar,
    LuCamera,
    LuMapPin,
    LuHardHat,
    LuTrendingUp,
    LuCheck,
    LuTriangle,
    LuEye,
    LuClock
} from 'react-icons/lu';

export default function SiteProgress() {
    const recentReports = [
        {
            id: 1,
            date: '2024-12-10',
            engineer: 'Rajesh Kumar',
            project: 'Skyline Tower Phase 2',
            status: 'submitted',
            photos: 8,
            issues: 2
        },
        {
            id: 2,
            date: '2024-12-09',
            engineer: 'Priya Sharma',
            project: 'Riverside Complex',
            status: 'approved',
            photos: 6,
            issues: 1
        },
        {
            id: 3,
            date: '2024-12-08',
            engineer: 'Amit Patel',
            project: 'Tech Park Expansion',
            status: 'submitted',
            photos: 10,
            issues: 0
        }
    ];

    const stats = [
        {
            title: 'Total Reports',
            value: '24',
            icon: LuFileText,
            trend: '3 this week',
            color: 'text-blue-600'
        },
        {
            title: 'Photos Uploaded',
            value: '186',
            icon: LuCamera,
            trend: '+12 today',
            color: 'text-green-600'
        },
        {
            title: 'Active Sites',
            value: '4',
            icon: LuMapPin,
            trend: 'All monitored',
            color: 'text-purple-600'
        },
        {
            title: 'Issues Reported',
            value: '8',
            icon: LuTriangle,
            trend: '2 pending',
            color: 'text-amber-600'
        }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved': return 'bg-green-100 text-green-700';
            case 'submitted': return 'bg-blue-100 text-blue-700';
            case 'pending': return 'bg-amber-100 text-amber-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    return (
        <div>
            <PageHeader
                title="Atlas Site Progress Monitoring"
                subtitle="Track daily site reports and construction progress"
                actions={
                    <div className="flex gap-2">
                        <Button variant="outline">
                            <LuCalendar className="mr-2" /> View Timeline
                        </Button>
                        <Button>
                            <LuPlus className="mr-2" /> Create Report
                        </Button>
                    </div>
                }
            />

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {stats.map((stat, index) => (
                    <Card key={index} className="p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-lg bg-slate-50 ${stat.color}`}>
                                <stat.icon size={24} />
                            </div>
                            <span className="text-sm text-slate-500">{stat.trend}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-1">{stat.value}</h3>
                        <p className="text-sm text-slate-600">{stat.title}</p>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Reports */}
                <Card className="lg:col-span-2 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-slate-800">Recent Site Reports</h3>
                        <Button variant="ghost" size="sm">
                            View All Reports
                        </Button>
                    </div>
                    
                    <div className="space-y-4">
                        {recentReports.map((report) => (
                            <div key={report.id} className="p-4 bg-slate-50 rounded-lg">
                                <div className="flex items-center justify-between mb-3">
                                    <div>
                                        <h4 className="font-semibold text-slate-800">{report.project}</h4>
                                        <p className="text-sm text-slate-500">by {report.engineer}</p>
                                    </div>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                                        {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                                    </span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-slate-600">
                                    <div className="flex items-center gap-1">
                                        <LuCalendar size={14} />
                                        <span>{report.date}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <LuCamera size={14} />
                                        <span>{report.photos} photos</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <LuTriangle size={14} />
                                        <span>{report.photos} issues</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Quick Actions */}
                <Card className="p-6">
                    <h3 className="text-lg font-semibold text-slate-800 mb-6">Quick Actions</h3>
                    
                    <div className="space-y-3">
                        <Button className="w-full justify-start">
                            <LuPlus className="mr-2" /> Create New Report
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                            <LuEye className="mr-2" /> View All Reports
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                            <LuCamera className="mr-2" /> Site Photos
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                            <LuTriangle className="mr-2" /> Issues & Alerts
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                            <LuTrendingUp className="mr-2" /> Progress Analytics
                        </Button>
                    </div>
                </Card>
            </div>

            {/* Site Overview */}
            <Card className="p-6 mt-6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-slate-800">Active Sites Overview</h3>
                    <Button variant="ghost" size="sm">
                        View All Sites
                    </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { name: 'Skyline Tower Phase 2', progress: 65, status: 'On Track' },
                        { name: 'Riverside Complex', progress: 40, status: 'On Schedule' },
                        { name: 'Tech Park Expansion', progress: 85, status: 'Ahead' },
                        { name: 'Green Valley Residences', progress: 100, status: 'Completed' }
                    ].map((site, index) => (
                        <div key={index} className="p-4 bg-slate-50 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="font-medium text-slate-800 text-sm">{site.name}</h4>
                                <span className={`text-xs px-2 py-1 rounded-full ${
                                    site.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                    site.status === 'Ahead' ? 'bg-blue-100 text-blue-700' :
                                    'bg-amber-100 text-amber-700'
                                }`}>
                                    {site.status}
                                </span>
                            </div>
                            <div className="mb-2">
                                <div className="flex items-center justify-between text-sm mb-1">
                                    <span className="text-slate-600">Progress</span>
                                    <span className="font-medium text-slate-800">{site.progress}%</span>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-2">
                                    <div 
                                        className={`h-2 rounded-full ${
                                            site.progress === 100 ? 'bg-green-600' :
                                            site.progress >= 70 ? 'bg-blue-600' : 'bg-amber-600'
                                        }`}
                                        style={{ width: `${site.progress}%` }}
                                    ></div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <LuHardHat size={12} />
                                <span>Active monitoring</span>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}
