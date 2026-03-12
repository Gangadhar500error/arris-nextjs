'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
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
    LuEye
} from 'react-icons/lu';

export default function TasksBoard() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTask, setSelectedTask] = useState<any>(null);

    const tasks = {
        pending: [
            {
                id: 1,
                title: 'Foundation Excavation',
                description: 'Excavate foundation area for Skyline Tower',
                project: 'Skyline Tower Phase 2',
                assignee: 'Rajesh Kumar',
                priority: 'High',
                dueDate: '2024-12-15',
                attachments: 3,
                comments: 5
            },
            {
                id: 2,
                title: 'Material Procurement',
                description: 'Order steel and cement for Riverside Complex',
                project: 'Riverside Complex',
                assignee: 'Priya Sharma',
                priority: 'Medium',
                dueDate: '2024-12-18',
                attachments: 2,
                comments: 3
            }
        ],
        inProgress: [
            {
                id: 3,
                title: 'Steel Structure Installation',
                description: 'Install steel columns and beams for Tech Park',
                project: 'Tech Park Expansion',
                assignee: 'Amit Patel',
                priority: 'High',
                dueDate: '2024-12-20',
                progress: 65,
                attachments: 8,
                comments: 12
            },
            {
                id: 4,
                title: 'Electrical Wiring',
                description: 'Install electrical systems on floors 1-5',
                project: 'Green Valley Residences',
                assignee: 'Sneha Reddy',
                priority: 'Medium',
                dueDate: '2024-12-22',
                progress: 40,
                attachments: 5,
                comments: 7
            }
        ],
        completed: [
            {
                id: 5,
                title: 'Site Survey',
                description: 'Complete land survey and marking',
                project: 'Commercial Plaza',
                assignee: 'Vikram Singh',
                priority: 'Low',
                completedDate: '2024-12-10',
                attachments: 12,
                comments: 8
            },
            {
                id: 6,
                title: 'Safety Inspection',
                description: 'Monthly safety compliance check',
                project: 'Skyline Tower Phase 2',
                assignee: 'Rajesh Kumar',
                priority: 'High',
                completedDate: '2024-12-08',
                attachments: 6,
                comments: 4
            }
        ]
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'High': return 'bg-red-100 text-red-700 border-red-200';
            case 'Medium': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'Low': return 'bg-green-100 text-green-700 border-green-200';
            default: return 'bg-slate-100 text-slate-700 border-slate-200';
        }
    };

    const TaskCard = ({ task, column }: { task: any; column: string }) => (
        <div className="bg-white rounded-lg border border-slate-200 p-4 mb-3 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-slate-800 text-sm">{task.title}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                </span>
            </div>
            
            <p className="text-slate-600 text-xs mb-3 line-clamp-2">{task.description}</p>
            
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                <LuHardHat size={12} />
                <span>{task.project}</span>
            </div>
            
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                        <LuUser size={12} className="text-blue-600" />
                    </div>
                    <span className="text-xs text-slate-600">{task.assignee}</span>
                </div>
                {column === 'inProgress' && task.progress && (
                    <span className="text-xs font-medium text-blue-600">{task.progress}%</span>
                )}
            </div>
            
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                    {column === 'completed' ? (
                        <div className="flex items-center gap-1">
                            <LuCheck size={12} className="text-green-600" />
                            <span>{task.completedDate}</span>
                        </div>
                    ) : (
                        <div className="flex items-center gap-1">
                            <LuCalendar size={12} />
                            <span>{task.dueDate}</span>
                        </div>
                    )}
                    
                    {task.attachments > 0 && (
                        <div className="flex items-center gap-1">
                            <LuPaperclip size={12} />
                            <span>{task.attachments}</span>
                        </div>
                    )}
                    
                    {task.comments > 0 && (
                        <div className="flex items-center gap-1">
                            <LuMessageSquare size={12} />
                            <span>{task.comments}</span>
                        </div>
                    )}
                </div>
                
                <Button variant="ghost" size="sm" onClick={() => setSelectedTask(task)}>
                    <LuEye size={14} />
                </Button>
            </div>
            
            {column === 'inProgress' && task.progress && (
                <div className="mt-3">
                    <div className="w-full bg-slate-200 rounded-full h-1.5">
                        <div 
                            className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${task.progress}%` }}
                        ></div>
                    </div>
                </div>
            )}
        </div>
    );

    const TaskColumn = ({ title, icon, tasks, columnKey, bgColor }: any) => {
        const Icon = icon;
        return (
            <div className="flex-1 min-w-0">
                <div className={`${bgColor} rounded-lg p-4 mb-4`}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Icon size={20} className="text-slate-700" />
                            <h3 className="font-semibold text-slate-800">{title}</h3>
                        </div>
                        <span className="bg-white px-2 py-1 rounded-full text-sm font-medium text-slate-700">
                            {tasks.length}
                        </span>
                    </div>
                </div>
                
                <div className="min-h-[400px]">
                    {tasks.map((task: any) => (
                        <TaskCard key={task.id} task={task} column={columnKey} />
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div>
            <PageHeader
                title="Tasks Board"
                subtitle="Kanban board for construction task management"
                actions={
                    <div className="flex gap-2">
                        <Button variant="outline">
                            <LuFilter className="mr-2" /> Filter
                        </Button>
                        <Button>
                            <LuPlus className="mr-2" /> Create Task
                        </Button>
                    </div>
                }
            />

            {/* Search and Filter */}
            <div className="mb-6 flex flex-col md:flex-row gap-4">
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
            </div>

            {/* Kanban Board */}
            <div className="flex gap-6 overflow-x-auto pb-6">
                <TaskColumn
                    title="Pending"
                    icon={LuClock}
                    tasks={tasks.pending}
                    columnKey="pending"
                    bgColor="bg-amber-50"
                />
                
                <TaskColumn
                    title="In Progress"
                    icon={LuPlay}
                    tasks={tasks.inProgress}
                    columnKey="inProgress"
                    bgColor="bg-blue-50"
                />
                
                <TaskColumn
                    title="Completed"
                    icon={LuCheck}
                    tasks={tasks.completed}
                    columnKey="completed"
                    bgColor="bg-green-50"
                />
            </div>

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
                                        <h4 className="font-medium text-slate-800 mb-2">Priority</h4>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(selectedTask.priority)}`}>
                                            {selectedTask.priority}
                                        </span>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-slate-800 mb-2">Due Date</h4>
                                        <p className="text-slate-600">{selectedTask.dueDate || selectedTask.completedDate}</p>
                                    </div>
                                </div>
                                
                                {selectedTask.progress && (
                                    <div>
                                        <h4 className="font-medium text-slate-800 mb-2">Progress</h4>
                                        <div className="w-full bg-slate-200 rounded-full h-2">
                                            <div 
                                                className="bg-blue-600 h-2 rounded-full"
                                                style={{ width: `${selectedTask.progress}%` }}
                                            ></div>
                                        </div>
                                        <p className="text-sm text-slate-500 mt-1">{selectedTask.progress}% Complete</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
