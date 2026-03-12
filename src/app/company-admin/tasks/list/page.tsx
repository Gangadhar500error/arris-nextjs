'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import PageHeader from '@/components/ui/PageHeader';
import { 
    LuCheck,
    LuPlay,
    LuClock,
    LuPlus,
    LuFilter,
    LuSearch,
    LuHardHat,
    LuCalendar,
    LuUser,
    LuTriangle,
    LuPaperclip,
    LuMessageSquare,
    LuEye,
    LuPencil,
    LuChartBar
} from 'react-icons/lu';

export default function TasksList() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTask, setSelectedTask] = useState<any>(null);

    const tasks = [
        {
            id: 1,
            title: 'Foundation Excavation',
            description: 'Excavate foundation area for Skyline Tower Phase 2',
            project: 'Skyline Tower Phase 2',
            assignee: 'Rajesh Kumar',
            status: 'pending',
            priority: 'High',
            dueDate: '2024-12-15',
            createdDate: '2024-12-01',
            estimatedHours: 40,
            actualHours: 0,
            progress: 0,
            attachments: 3,
            comments: 5
        },
        {
            id: 2,
            title: 'Steel Structure Installation',
            description: 'Install steel columns and beams for Tech Park Expansion',
            project: 'Tech Park Expansion',
            assignee: 'Amit Patel',
            status: 'in-progress',
            priority: 'High',
            dueDate: '2024-12-20',
            createdDate: '2024-11-28',
            estimatedHours: 60,
            actualHours: 39,
            progress: 65,
            attachments: 8,
            comments: 12
        },
        {
            id: 3,
            title: 'Electrical Wiring - Floor 3',
            description: 'Install electrical systems on floor 3 of Green Valley Residences',
            project: 'Green Valley Residences',
            assignee: 'Sneha Reddy',
            status: 'in-progress',
            priority: 'Medium',
            dueDate: '2024-12-22',
            createdDate: '2024-12-05',
            estimatedHours: 25,
            actualHours: 10,
            progress: 40,
            attachments: 5,
            comments: 7
        },
        {
            id: 4,
            title: 'Site Survey',
            description: 'Complete land survey and marking for Commercial Plaza',
            project: 'Commercial Plaza',
            assignee: 'Vikram Singh',
            status: 'completed',
            priority: 'Low',
            dueDate: '2024-12-10',
            createdDate: '2024-11-20',
            completedDate: '2024-12-10',
            estimatedHours: 16,
            actualHours: 14,
            progress: 100,
            attachments: 12,
            comments: 8
        },
        {
            id: 5,
            title: 'Material Procurement',
            description: 'Order steel and cement for Riverside Complex',
            project: 'Riverside Complex',
            assignee: 'Priya Sharma',
            status: 'pending',
            priority: 'Medium',
            dueDate: '2024-12-18',
            createdDate: '2024-12-08',
            estimatedHours: 8,
            actualHours: 0,
            progress: 0,
            attachments: 2,
            comments: 3
        }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return 'bg-green-100 text-green-700';
            case 'in-progress': return 'bg-blue-100 text-blue-700';
            case 'pending': return 'bg-amber-100 text-amber-700';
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

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'completed': return LuCheck;
            case 'in-progress': return LuPlay;
            case 'pending': return LuClock;
            default: return LuClock;
        }
    };

    const filteredTasks = tasks.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.assignee.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <PageHeader
                title="Tasks List"
                subtitle="Comprehensive list of all construction tasks"
                actions={
                    <div className="flex gap-2">
                        <Button variant="outline">
                            <LuFilter className="mr-2" /> Filter
                        </Button>
                        <Button variant="outline">
                            <LuChartBar className="mr-2" /> Reports
                        </Button>
                        <Button>
                            <LuPlus className="mr-2" /> Create Task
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
                        placeholder="Search tasks..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all text-sm"
                    />
                </div>
                
                <div className="flex gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                        <span className="text-slate-600">Pending: {tasks.filter(t => t.status === 'pending').length}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-slate-600">In Progress: {tasks.filter(t => t.status === 'in-progress').length}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-slate-600">Completed: {tasks.filter(t => t.status === 'completed').length}</span>
                    </div>
                </div>
            </div>

            {/* Tasks Table */}
            <Card className="p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'task',
                                header: 'TASK',
                                render: (row) => (
                                    <div className="max-w-xs">
                                        <div className="font-semibold text-slate-800 mb-1">{row.title}</div>
                                        <p className="text-sm text-slate-500 line-clamp-2">{row.description}</p>
                                        <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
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
                                            <LuUser size={14} className="text-blue-600" />
                                        </div>
                                        <span className="font-medium text-slate-700">{row.assignee}</span>
                                    </div>
                                )
                            },
                            {
                                key: 'status',
                                header: 'STATUS',
                                render: (row) => {
                                    const StatusIcon = getStatusIcon(row.status);
                                    return (
                                        <div className="flex items-center gap-2">
                                            <StatusIcon size={16} className={
                                                row.status === 'completed' ? 'text-green-600' :
                                                row.status === 'in-progress' ? 'text-blue-600' : 'text-amber-600'
                                            } />
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(row.status)}`}>
                                                {row.status === 'in-progress' ? 'In Progress' : 
                                                 row.status.charAt(0).toUpperCase() + row.status.slice(1)}
                                            </span>
                                        </div>
                                    );
                                }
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
                                                className={`h-2 rounded-full transition-all duration-300 ${
                                                    row.progress === 100 ? 'bg-green-600' :
                                                    row.progress >= 50 ? 'bg-blue-600' : 'bg-amber-600'
                                                }`}
                                                style={{ width: `${row.progress}%` }}
                                            ></div>
                                        </div>
                                        <div className="text-xs text-slate-500 mt-1">
                                            {row.actualHours}/{row.estimatedHours}h
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'dates',
                                header: 'DATES',
                                render: (row) => (
                                    <div className="text-sm">
                                        <div className="flex items-center gap-1 text-slate-600">
                                            <LuCalendar size={14} />
                                            <span>Due: {row.dueDate}</span>
                                        </div>
                                        <div className="text-xs text-slate-500">Created: {row.createdDate}</div>
                                        {row.completedDate && (
                                            <div className="text-xs text-green-600">Completed: {row.completedDate}</div>
                                        )}
                                    </div>
                                )
                            },
                            {
                                key: 'attachments',
                                header: 'ATTACHMENTS',
                                render: (row) => (
                                    <div className="flex items-center gap-3 text-sm">
                                        {row.attachments > 0 && (
                                            <div className="flex items-center gap-1">
                                                <LuPaperclip size={14} className="text-slate-400" />
                                                <span className="text-slate-600">{row.attachments}</span>
                                            </div>
                                        )}
                                        {row.comments > 0 && (
                                            <div className="flex items-center gap-1">
                                                <LuMessageSquare size={14} className="text-slate-400" />
                                                <span className="text-slate-600">{row.comments}</span>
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
                                        <Button variant="ghost" size="sm" onClick={() => setSelectedTask(row)}>
                                            <LuEye className="mr-1" /> View
                                        </Button>
                                        <Button variant="ghost" size="sm">
                                            <LuPencil className="mr-1" /> Edit
                                        </Button>
                                    </div>
                                )
                            }
                        ]}
                        data={filteredTasks}
                    />
                </div>
            </Card>

            {/* Task Details Modal */}
            {selectedTask && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
                        <div className="p-6 border-b border-slate-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-bold text-slate-800">{selectedTask.title}</h2>
                                <Button variant="ghost" onClick={() => setSelectedTask(null)}>
                                    ×
                                </Button>
                            </div>
                        </div>
                        
                        <div className="p-6">
                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-medium text-slate-800 mb-2">Description</h4>
                                    <p className="text-slate-600">{selectedTask.description}</p>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <h4 className="font-medium text-slate-800 mb-2">Project</h4>
                                        <p className="text-slate-600">{selectedTask.project}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-slate-800 mb-2">Assignee</h4>
                                        <p className="text-slate-600">{selectedTask.assignee}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-slate-800 mb-2">Status</h4>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedTask.status)}`}>
                                            {selectedTask.status === 'in-progress' ? 'In Progress' : 
                                             selectedTask.status.charAt(0).toUpperCase() + selectedTask.status.slice(1)}
                                        </span>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-slate-800 mb-2">Priority</h4>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(selectedTask.priority)}`}>
                                            {selectedTask.priority}
                                        </span>
                                    </div>
                                </div>
                                
                                <div>
                                    <h4 className="font-medium text-slate-800 mb-2">Progress</h4>
                                    <div className="w-full bg-slate-200 rounded-full h-2">
                                        <div 
                                            className={`h-2 rounded-full ${
                                                selectedTask.progress === 100 ? 'bg-green-600' :
                                                selectedTask.progress >= 50 ? 'bg-blue-600' : 'bg-amber-600'
                                            }`}
                                            style={{ width: `${selectedTask.progress}%` }}
                                        ></div>
                                    </div>
                                    <p className="text-sm text-slate-500 mt-1">
                                        {selectedTask.progress}% Complete • {selectedTask.actualHours}/{selectedTask.estimatedHours} hours
                                    </p>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <h4 className="font-medium text-slate-800 mb-2">Due Date</h4>
                                        <p className="text-slate-600">{selectedTask.dueDate}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-slate-800 mb-2">Created Date</h4>
                                        <p className="text-slate-600">{selectedTask.createdDate}</p>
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
