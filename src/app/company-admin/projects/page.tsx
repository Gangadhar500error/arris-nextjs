'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import StatsCard from '@/components/ui/StatsCard';
import PageHeader from '@/components/ui/PageHeader';
import { 
    LuHardHat, 
    LuUsers, 
    LuTrendingUp,
    LuDollarSign,
    LuPlus,
    LuEye,
    LuFilter,
    LuSearch,
    LuBuilding2,
    LuCalendar,
    LuPackage,
    LuFileText,
    LuCreditCard,
    LuMapPin,
    LuCheck,
    LuClock,
    LuTriangle,
    LuPencil,
    LuChartBar,
    LuTarget,
    LuMessageSquare
} from 'react-icons/lu';

export default function AtlasProjects() {
    const [selectedProject, setSelectedProject] = useState<any>(null);
    const [activeTab, setActiveTab] = useState('overview');

    // Mock data
    const stats = [
        {
            title: 'Total Projects',
            value: '18',
            icon: LuHardHat,
            trend: '3 this quarter',
            color: 'text-orange-600'
        },
        {
            title: 'In Progress',
            value: '12',
            icon: LuTrendingUp,
            trend: 'On track',
            color: 'text-blue-600'
        },
        {
            title: 'Team Members',
            value: '48',
            icon: LuUsers,
            trend: 'Across all projects',
            color: 'text-purple-600'
        },
        {
            title: 'Total Value',
            value: '₹45.2Cr',
            icon: LuDollarSign,
            trend: '+8% this year',
            color: 'text-green-600',
            trendUp: true
        }
    ];

    const projects = [
        {
            id: 1,
            name: 'Skyline Tower Phase 2',
            client: 'Urban Developers',
            location: 'Downtown, Mumbai',
            progress: 65,
            status: 'In Progress',
            startDate: '2024-01-15',
            endDate: '2024-12-15',
            budget: '₹8.5Cr',
            priority: 'High',
            teamSize: 12,
            manager: 'Rajesh Kumar',
            tasks: { total: 45, completed: 29 },
            issues: 3,
            milestones: { total: 8, completed: 5 }
        },
        {
            id: 2,
            name: 'Riverside Complex',
            client: 'City Builders',
            location: 'Marine Drive, Mumbai',
            progress: 40,
            status: 'In Progress',
            startDate: '2024-03-01',
            endDate: '2025-03-20',
            budget: '₹12.2Cr',
            priority: 'Medium',
            teamSize: 8,
            manager: 'Priya Sharma',
            tasks: { total: 38, completed: 15 },
            issues: 1,
            milestones: { total: 10, completed: 4 }
        },
        {
            id: 3,
            name: 'Tech Park Expansion',
            client: 'Innovation Corp',
            location: 'Bandra-Kurla Complex',
            progress: 85,
            status: 'In Progress',
            startDate: '2023-09-01',
            endDate: '2024-10-30',
            budget: '₹15.8Cr',
            priority: 'High',
            teamSize: 15,
            manager: 'Amit Patel',
            tasks: { total: 52, completed: 44 },
            issues: 0,
            milestones: { total: 12, completed: 10 }
        },
        {
            id: 4,
            name: 'Green Valley Residences',
            client: 'Eco Homes Ltd',
            location: 'Powai, Mumbai',
            progress: 100,
            status: 'Completed',
            startDate: '2023-01-10',
            endDate: '2024-06-30',
            budget: '₹6.5Cr',
            priority: 'Low',
            teamSize: 6,
            manager: 'Sneha Reddy',
            tasks: { total: 30, completed: 30 },
            issues: 0,
            milestones: { total: 6, completed: 6 }
        }
    ];

    const projectDetails = {
        overview: {
            description: 'A modern commercial tower with state-of-the-art facilities including office spaces, retail areas, and parking. The project spans 25 floors with a total built-up area of 500,000 sq ft.',
            specifications: {
                totalArea: '500,000 sq ft',
                floors: '25 + 2 Basements',
                parking: '300 vehicles',
                completion: 'December 2024'
            },
            keyFeatures: [
                'Smart building automation',
                'Energy efficient systems',
                'Advanced security features',
                'Green building certification'
            ]
        },
        tasks: [
            { id: 1, title: 'Foundation Work', status: 'Completed', assignee: 'Team A', dueDate: '2024-03-15' },
            { id: 2, title: 'Steel Structure', status: 'In Progress', assignee: 'Team B', dueDate: '2024-08-30' },
            { id: 3, title: 'Electrical Work', status: 'Pending', assignee: 'Team C', dueDate: '2024-10-15' }
        ],
        materials: [
            { name: 'Cement', quantity: '4500 bags', status: 'In Stock', supplier: 'UltraTech' },
            { name: 'Steel', quantity: '85 tons', status: 'Low Stock', supplier: 'TATA Steel' },
            { name: 'Bricks', quantity: '12000 pcs', status: 'In Stock', supplier: 'Local Bricks' }
        ],
        team: [
            { name: 'Rajesh Kumar', role: 'Project Manager', experience: '10 years' },
            { name: 'Priya Sharma', role: 'Site Engineer', experience: '6 years' },
            { name: 'Amit Patel', role: 'Safety Officer', experience: '8 years' }
        ],
        documents: [
            { name: 'Project Plan', type: 'PDF', size: '2.5 MB', uploadDate: '2024-01-10' },
            { name: 'Architectural Drawings', type: 'DWG', size: '15.3 MB', uploadDate: '2024-01-12' },
            { name: 'Safety Manual', type: 'PDF', size: '1.8 MB', uploadDate: '2024-01-15' }
        ],
        finances: {
            totalBudget: '₹8.5Cr',
            spent: '₹5.5Cr',
            remaining: '₹3.0Cr',
            expenses: [
                { category: 'Materials', amount: '₹3.2Cr', percentage: 58 },
                { category: 'Labor', amount: '₹1.8Cr', percentage: 33 },
                { category: 'Equipment', amount: '₹0.5Cr', percentage: 9 }
            ]
        },
        siteUpdates: [
            { date: '2024-12-10', update: 'Foundation work completed successfully', type: 'milestone' },
            { date: '2024-12-08', update: 'Steel structure installation started', type: 'progress' },
            { date: '2024-12-05', update: 'Safety inspection passed', type: 'compliance' }
        ]
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Completed': return 'bg-green-100 text-green-700';
            case 'In Progress': return 'bg-blue-100 text-blue-700';
            case 'Pending': return 'bg-amber-100 text-amber-700';
            case 'Delayed': return 'bg-red-100 text-red-700';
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

    const renderProjectDetails = () => {
        if (!selectedProject) return null;

        const tabs = [
            { id: 'overview', label: 'Overview', icon: LuHardHat },
            { id: 'tasks', label: 'Tasks', icon: LuCheck },
            { id: 'materials', label: 'Materials', icon: LuPackage },
            { id: 'team', label: 'Team', icon: LuUsers },
            { id: 'documents', label: 'Documents', icon: LuFileText },
            { id: 'finances', label: 'Finances', icon: LuCreditCard },
            { id: 'site-updates', label: 'Site Updates', icon: LuMessageSquare }
        ];

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
                    <div className="p-6 border-b border-slate-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-800">{selectedProject.name}</h2>
                                <p className="text-slate-500">{selectedProject.client} • {selectedProject.location}</p>
                            </div>
                            <Button variant="ghost" onClick={() => setSelectedProject(null)}>
                                ×
                            </Button>
                        </div>
                    </div>

                    <div className="border-b border-slate-200">
                        <div className="flex gap-1 p-4 overflow-x-auto">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                                            activeTab === tab.id
                                                ? 'bg-blue-100 text-blue-700'
                                                : 'text-slate-600 hover:bg-slate-100'
                                        }`}
                                    >
                                        <Icon size={16} />
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="p-6 overflow-y-auto max-h-[60vh]">
                        {activeTab === 'overview' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-800 mb-3">Project Description</h3>
                                    <p className="text-slate-600">{projectDetails.overview.description}</p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-800 mb-3">Specifications</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        {Object.entries(projectDetails.overview.specifications).map(([key, value]) => (
                                            <div key={key} className="flex justify-between p-3 bg-slate-50 rounded-lg">
                                                <span className="text-slate-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                                <span className="font-medium text-slate-800">{value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-800 mb-3">Key Features</h3>
                                    <ul className="space-y-2">
                                        {projectDetails.overview.keyFeatures.map((feature, index) => (
                                            <li key={index} className="flex items-center gap-2">
                                                <LuCheck className="text-green-600" size={16} />
                                                <span className="text-slate-600">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}

                        {activeTab === 'tasks' && (
                            <div className="space-y-4">
                                {projectDetails.tasks.map((task) => (
                                    <div key={task.id} className="p-4 bg-slate-50 rounded-lg">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="font-medium text-slate-800">{task.title}</h4>
                                                <p className="text-sm text-slate-500">Assignee: {task.assignee}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                                                    {task.status}
                                                </span>
                                                <p className="text-xs text-slate-500 mt-1">Due: {task.dueDate}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'materials' && (
                            <div className="space-y-4">
                                {projectDetails.materials.map((material, index) => (
                                    <div key={index} className="p-4 bg-slate-50 rounded-lg">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="font-medium text-slate-800">{material.name}</h4>
                                                <p className="text-sm text-slate-500">Supplier: {material.supplier}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className="font-medium text-slate-800">{material.quantity}</span>
                                                <p className={`text-xs ${material.status === 'Low Stock' ? 'text-red-600' : 'text-green-600'}`}>
                                                    {material.status}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'team' && (
                            <div className="space-y-4">
                                {projectDetails.team.map((member, index) => (
                                    <div key={index} className="p-4 bg-slate-50 rounded-lg">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="font-medium text-slate-800">{member.name}</h4>
                                                <p className="text-sm text-slate-500">{member.role}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-sm text-slate-600">Experience: {member.experience}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'documents' && (
                            <div className="space-y-4">
                                {projectDetails.documents.map((doc, index) => (
                                    <div key={index} className="p-4 bg-slate-50 rounded-lg">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="font-medium text-slate-800">{doc.name}</h4>
                                                <p className="text-sm text-slate-500">Uploaded: {doc.uploadDate}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-sm text-slate-600">{doc.type} • {doc.size}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'finances' && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="p-4 bg-slate-50 rounded-lg text-center">
                                        <p className="text-sm text-slate-600">Total Budget</p>
                                        <p className="text-xl font-bold text-slate-800">{projectDetails.finances.totalBudget}</p>
                                    </div>
                                    <div className="p-4 bg-slate-50 rounded-lg text-center">
                                        <p className="text-sm text-slate-600">Spent</p>
                                        <p className="text-xl font-bold text-orange-600">{projectDetails.finances.spent}</p>
                                    </div>
                                    <div className="p-4 bg-slate-50 rounded-lg text-center">
                                        <p className="text-sm text-slate-600">Remaining</p>
                                        <p className="text-xl font-bold text-green-600">{projectDetails.finances.remaining}</p>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-medium text-slate-800 mb-3">Expense Breakdown</h4>
                                    {projectDetails.finances.expenses.map((expense, index) => (
                                        <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg mb-2">
                                            <span className="text-slate-700">{expense.category}</span>
                                            <div className="flex items-center gap-3">
                                                <div className="w-24 bg-slate-200 rounded-full h-2">
                                                    <div 
                                                        className="bg-blue-600 h-2 rounded-full"
                                                        style={{ width: `${expense.percentage}%` }}
                                                    ></div>
                                                </div>
                                                <span className="font-medium text-slate-800 w-16 text-right">{expense.amount}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'site-updates' && (
                            <div className="space-y-4">
                                {projectDetails.siteUpdates.map((update, index) => (
                                    <div key={index} className="p-4 bg-slate-50 rounded-lg">
                                        <div className="flex items-start gap-3">
                                            <div className={`w-2 h-2 rounded-full mt-2 ${
                                                update.type === 'milestone' ? 'bg-green-500' :
                                                update.type === 'progress' ? 'bg-blue-500' : 'bg-amber-500'
                                            }`}></div>
                                            <div className="flex-1">
                                                <p className="text-slate-800">{update.update}</p>
                                                <p className="text-sm text-slate-500 mt-1">{update.date}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div>
            <PageHeader
                title="Atlas Project Management"
                subtitle="Comprehensive project tracking and management system"
                actions={
                    <div className="flex gap-2">
                        <Button variant="outline">
                            <LuFilter className="mr-2" /> Filter
                        </Button>
                        <Button>
                            <LuPlus className="mr-2" /> Create Project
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
                        trendUp={stat.trendUp}
                    />
                ))}
            </div>

            {/* Projects Table */}
            <Card className="p-0 overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50/50">
                    <div className="relative w-full md:max-w-xs">
                        <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search projects..."
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all text-sm"
                        />
                    </div>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                            <LuChartBar className="mr-2" /> Reports
                        </Button>
                        <Button variant="ghost" size="sm">
                            <LuTarget className="mr-2" /> Milestones
                        </Button>
                        <Button variant="ghost" size="sm">
                            <LuMessageSquare className="mr-2" /> Issues
                        </Button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'project',
                                header: 'PROJECT',
                                render: (row) => (
                                    <div className="max-w-xs">
                                        <div className="font-semibold text-slate-800 mb-1">{row.name}</div>
                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                            <LuBuilding2 size={12} />
                                            <span>{row.client}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-slate-400">
                                            <LuMapPin size={12} />
                                            <span>{row.location}</span>
                                        </div>
                                    </div>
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
                                key: 'status',
                                header: 'STATUS',
                                render: (row) => (
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(row.status)}`}>
                                        {row.status}
                                    </span>
                                )
                            },
                            {
                                key: 'timeline',
                                header: 'TIMELINE',
                                render: (row) => (
                                    <div className="text-sm">
                                        <div className="flex items-center gap-1 text-slate-600">
                                            <LuCalendar size={14} />
                                            <span>{row.startDate}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-slate-500">
                                            <LuClock size={14} />
                                            <span>{row.endDate}</span>
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'budget',
                                header: 'BUDGET',
                                render: (row) => (
                                    <span className="font-semibold text-slate-800">{row.budget}</span>
                                )
                            },
                            {
                                key: 'team',
                                header: 'TEAM',
                                render: (row) => (
                                    <div className="text-center">
                                        <span className="font-medium text-slate-800">{row.teamSize}</span>
                                        <div className="text-xs text-slate-500">members</div>
                                    </div>
                                )
                            },
                            {
                                key: 'metrics',
                                header: 'METRICS',
                                render: (row) => (
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-xs">
                                            <LuCheck size={12} className="text-green-600" />
                                            <span>{row.tasks.completed}/{row.tasks.total} tasks</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs">
                                            <LuTarget size={12} className="text-blue-600" />
                                            <span>{row.milestones.completed}/{row.milestones.total} milestones</span>
                                        </div>
                                        {row.issues > 0 && (
                                            <div className="flex items-center gap-2 text-xs">
                                                <LuTriangle size={12} className="text-red-600" />
                                                <span>{row.issues} issues</span>
                                            </div>
                                        )}
                                    </div>
                                )
                            },
                            {
                                key: 'actions',
                                header: 'ACTIONS',
                                render: (row) => (
                                    <div className="flex gap-1">
                                        <Button 
                                            variant="ghost" 
                                            size="sm"
                                            onClick={() => setSelectedProject(row)}
                                        >
                                            <LuEye className="mr-1" /> View
                                        </Button>
                                        <Button variant="ghost" size="sm">
                                            <LuPencil className="mr-1" /> Edit
                                        </Button>
                                    </div>
                                )
                            }
                        ]}
                        data={projects}
                    />
                </div>
            </Card>

            {/* Project Details Modal */}
            {renderProjectDetails()}
        </div>
    );
}
