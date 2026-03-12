'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import PageHeader from '@/components/ui/PageHeader';
import { 
    LuCalendar,
    LuUser,
    LuHardHat,
    LuPlus,
    LuFilter,
    LuSearch,
    LuCamera,
    LuFileText,
    LuTriangle,
    LuCheck,
    LuEye,
    LuMapPin,
    LuClock,
    LuPackage,
    LuTrendingUp
} from 'react-icons/lu';

export default function DailySiteReports() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedReport, setSelectedReport] = useState<any>(null);

    const siteReports = [
        {
            id: 1,
            date: '2024-12-10',
            engineer: 'Rajesh Kumar',
            project: 'Skyline Tower Phase 2',
            location: 'Downtown, Mumbai',
            weather: 'Clear',
            temperature: '28°C',
            workCompleted: [
                'Foundation excavation completed (85%)',
                'Steel reinforcement started (20%)',
                'Safety inspection passed',
                'Material inventory updated'
            ],
            materialsUsed: [
                { name: 'Cement', quantity: '120 bags', unit: '50kg' },
                { name: 'Steel', quantity: '2.5', unit: 'tons' },
                { name: 'Gravel', quantity: '15', unit: 'cubic meters' }
            ],
            issues: [
                { type: 'minor', description: 'Minor delay in cement delivery', resolved: true },
                { type: 'safety', description: 'Safety harness inspection required', resolved: false }
            ],
            photos: 8,
            teamPresent: 12,
            workHours: 8,
            status: 'submitted'
        },
        {
            id: 2,
            date: '2024-12-09',
            engineer: 'Priya Sharma',
            project: 'Riverside Complex',
            location: 'Marine Drive, Mumbai',
            weather: 'Partly Cloudy',
            temperature: '26°C',
            workCompleted: [
                'Site clearing completed',
                'Foundation marking done',
                'Temporary fencing installed',
                'Equipment setup completed'
            ],
            materialsUsed: [
                { name: 'Steel Pipes', quantity: '50', unit: 'pieces' },
                { name: 'Concrete', quantity: '5', unit: 'cubic meters' }
            ],
            issues: [
                { type: 'major', description: 'Water logging in foundation area', resolved: true }
            ],
            photos: 6,
            teamPresent: 8,
            workHours: 7,
            status: 'approved'
        },
        {
            id: 3,
            date: '2024-12-08',
            engineer: 'Amit Patel',
            project: 'Tech Park Expansion',
            location: 'Bandra-Kurla Complex',
            weather: 'Rainy',
            temperature: '24°C',
            workCompleted: [
                'Interior electrical work continued',
                'Plumbing installation on floor 4',
                'Fire safety system testing',
                'Quality inspection completed'
            ],
            materialsUsed: [
                { name: 'Electrical Wires', quantity: '200', unit: 'meters' },
                { name: 'PVC Pipes', quantity: '30', unit: 'pieces' }
            ],
            issues: [
                { type: 'weather', description: 'Rain delay for exterior work', resolved: true }
            ],
            photos: 10,
            teamPresent: 15,
            workHours: 6,
            status: 'submitted'
        }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved': return 'bg-green-100 text-green-700';
            case 'submitted': return 'bg-blue-100 text-blue-700';
            case 'pending': return 'bg-amber-100 text-amber-700';
            case 'rejected': return 'bg-red-100 text-red-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const getIssueColor = (type: string) => {
        switch (type) {
            case 'major': return 'bg-red-100 text-red-700';
            case 'minor': return 'bg-amber-100 text-amber-700';
            case 'safety': return 'bg-orange-100 text-orange-700';
            case 'weather': return 'bg-blue-100 text-blue-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const filteredReports = siteReports.filter(report =>
        report.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.engineer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <PageHeader
                title="Daily Site Reports"
                subtitle="Engineer daily progress reports and site updates"
                actions={
                    <div className="flex gap-2">
                        <Button variant="outline">
                            <LuFilter className="mr-2" /> Filter
                        </Button>
                        <Button>
                            <LuPlus className="mr-2" /> Create Report
                        </Button>
                    </div>
                }
            />

            {/* Search and Stats */}
            <div className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative flex-1 max-w-md">
                    <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search reports..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all text-sm"
                    />
                </div>
                
                <div className="flex gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-slate-600">Submitted: {siteReports.filter(r => r.status === 'submitted').length}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-slate-600">Approved: {siteReports.filter(r => r.status === 'approved').length}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <LuCamera size={16} className="text-slate-400" />
                        <span className="text-slate-600">Total Photos: {siteReports.reduce((sum, r) => sum + r.photos, 0)}</span>
                    </div>
                </div>
            </div>

            {/* Reports Table */}
            <Card className="p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'report',
                                header: 'REPORT DETAILS',
                                render: (row) => (
                                    <div className="max-w-xs">
                                        <div className="flex items-center gap-2 mb-2">
                                            <LuCalendar size={16} className="text-slate-400" />
                                            <span className="font-semibold text-slate-800">{row.date}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600 mb-1">
                                            <LuUser size={14} />
                                            <span>{row.engineer}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                            <LuHardHat size={12} />
                                            <span>{row.project}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-slate-400">
                                            <LuMapPin size={12} />
                                            <span>{row.location}</span>
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'conditions',
                                header: 'SITE CONDITIONS',
                                render: (row) => (
                                    <div className="text-sm">
                                        <div className="flex items-center gap-2 text-slate-600 mb-1">
                                            <span className="font-medium">Weather:</span>
                                            <span>{row.weather}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <span className="font-medium">Temp:</span>
                                            <span>{row.temperature}</span>
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'work',
                                header: 'WORK COMPLETED',
                                render: (row) => (
                                    <div className="max-w-xs">
                                        <div className="space-y-1">
                                            {row.workCompleted.slice(0, 2).map((work: string, index: number) => (
                                                <div key={index} className="flex items-start gap-2">
                                                    <LuCheck size={12} className="text-green-600 mt-0.5" />
                                                    <span className="text-xs text-slate-600">{work}</span>
                                                </div>
                                            ))}
                                            {row.workCompleted.length > 2 && (
                                                <span className="text-xs text-slate-400">+{row.workCompleted.length - 2} more...</span>
                                            )}
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'materials',
                                header: 'MATERIALS USED',
                                render: (row) => (
                                    <div className="max-w-xs">
                                        <div className="space-y-1">
                                            {row.materialsUsed.slice(0, 2).map((material: any, index: number) => (
                                                <div key={index} className="flex items-center justify-between">
                                                    <span className="text-xs text-slate-600">{material.name}</span>
                                                    <span className="text-xs font-medium text-slate-800">
                                                        {material.quantity} {material.unit}
                                                    </span>
                                                </div>
                                            ))}
                                            {row.materialsUsed.length > 2 && (
                                                <span className="text-xs text-slate-400">+{row.materialsUsed.length - 2} more...</span>
                                            )}
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'issues',
                                header: 'ISSUES',
                                render: (row) => (
                                    <div className="max-w-xs">
                                        {row.issues.length > 0 ? (
                                            <div className="space-y-1">
                                                {row.issues.slice(0, 2).map((issue: any, index: number) => (
                                                    <div key={index} className="flex items-start gap-2">
                                                        <LuTriangle size={12} className="text-amber-600 mt-0.5" />
                                                        <div className="flex-1">
                                                            <span className={`px-1 py-0.5 rounded text-xs ${getIssueColor(issue.type)}`}>
                                                                {issue.type}
                                                            </span>
                                                            <p className="text-xs text-slate-600 mt-1">{issue.description}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-2">
                                                <LuCheck size={14} className="text-green-600" />
                                                <span className="text-xs text-green-600">No issues</span>
                                            </div>
                                        )}
                                    </div>
                                )
                            },
                            {
                                key: 'metrics',
                                header: 'METRICS',
                                render: (row) => (
                                    <div className="text-sm space-y-1">
                                        <div className="flex items-center gap-2">
                                            <LuCamera size={14} className="text-slate-400" />
                                            <span className="text-slate-600">{row.photos} photos</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <LuUser size={14} className="text-slate-400" />
                                            <span className="text-slate-600">{row.teamPresent} team</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <LuClock size={14} className="text-slate-400" />
                                            <span className="text-slate-600">{row.workHours}h</span>
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'status',
                                header: 'STATUS',
                                render: (row) => (
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(row.status)}`}>
                                        {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
                                    </span>
                                )
                            },
                            {
                                key: 'actions',
                                header: 'ACTIONS',
                                render: (row) => (
                                    <div className="flex gap-1">
                                        <Button variant="ghost" size="sm" onClick={() => setSelectedReport(row)}>
                                            <LuEye className="mr-1" /> View
                                        </Button>
                                    </div>
                                )
                            }
                        ]}
                        data={filteredReports}
                    />
                </div>
            </Card>

            {/* Report Details Modal */}
            {selectedReport && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
                        <div className="p-6 border-b border-slate-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">Daily Site Report</h2>
                                    <p className="text-slate-500">{selectedReport.date} • {selectedReport.project}</p>
                                </div>
                                <Button variant="ghost" onClick={() => setSelectedReport(null)}>
                                    ×
                                </Button>
                            </div>
                        </div>
                        
                        <div className="p-6 overflow-y-auto max-h-[70vh]">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Left Column */}
                                <div className="space-y-6">
                                    <div>
                                        <h4 className="font-semibold text-slate-800 mb-3">Report Information</h4>
                                        <div className="space-y-2">
                                            <div className="flex justify-between">
                                                <span className="text-slate-600">Engineer:</span>
                                                <span className="font-medium">{selectedReport.engineer}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-slate-600">Location:</span>
                                                <span className="font-medium">{selectedReport.location}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-slate-600">Weather:</span>
                                                <span className="font-medium">{selectedReport.weather}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-slate-600">Temperature:</span>
                                                <span className="font-medium">{selectedReport.temperature}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-slate-800 mb-3">Work Completed</h4>
                                        <div className="space-y-2">
                                            {selectedReport.workCompleted.map((work: string, index: number) => (
                                                <div key={index} className="flex items-start gap-2">
                                                    <LuCheck size={16} className="text-green-600 mt-0.5" />
                                                    <span className="text-slate-600">{work}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-slate-800 mb-3">Materials Used</h4>
                                        <div className="space-y-2">
                                            {selectedReport.materialsUsed.map((material: any, index: number) => (
                                                <div key={index} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                                                    <span className="text-slate-700">{material.name}</span>
                                                    <span className="font-medium text-slate-800">
                                                        {material.quantity} {material.unit}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className="space-y-6">
                                    <div>
                                        <h4 className="font-semibold text-slate-800 mb-3">Issues & Challenges</h4>
                                        <div className="space-y-3">
                                            {selectedReport.issues.map((issue: any, index: number) => (
                                                <div key={index} className="p-3 bg-slate-50 rounded-lg">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className={`px-2 py-1 rounded text-xs font-medium ${getIssueColor(issue.type)}`}>
                                                            {issue.type}
                                                        </span>
                                                        <span className={`text-xs ${issue.resolved ? 'text-green-600' : 'text-amber-600'}`}>
                                                            {issue.resolved ? 'Resolved' : 'Pending'}
                                                        </span>
                                                    </div>
                                                    <p className="text-sm text-slate-600">{issue.description}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-slate-800 mb-3">Site Metrics</h4>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-3 bg-slate-50 rounded-lg text-center">
                                                <LuCamera size={20} className="text-slate-400 mx-auto mb-1" />
                                                <p className="text-lg font-bold text-slate-800">{selectedReport.photos}</p>
                                                <p className="text-xs text-slate-500">Photos</p>
                                            </div>
                                            <div className="p-3 bg-slate-50 rounded-lg text-center">
                                                <LuUser size={20} className="text-slate-400 mx-auto mb-1" />
                                                <p className="text-lg font-bold text-slate-800">{selectedReport.teamPresent}</p>
                                                <p className="text-xs text-slate-500">Team Members</p>
                                            </div>
                                            <div className="p-3 bg-slate-50 rounded-lg text-center">
                                                <LuClock size={20} className="text-slate-400 mx-auto mb-1" />
                                                <p className="text-lg font-bold text-slate-800">{selectedReport.workHours}h</p>
                                                <p className="text-xs text-slate-500">Work Hours</p>
                                            </div>
                                            <div className="p-3 bg-slate-50 rounded-lg text-center">
                                                <LuPackage size={20} className="text-slate-400 mx-auto mb-1" />
                                                <p className="text-lg font-bold text-slate-800">{selectedReport.materialsUsed.length}</p>
                                                <p className="text-xs text-slate-500">Materials</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
