'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import PageHeader from '@/components/ui/PageHeader';
import { 
    LuUsers,
    LuPlus,
    LuFilter,
    LuSearch,
    LuHardHat,
    LuMail,
    LuPhone,
    LuMapPin,
    LuCalendar,
    LuEye,
    LuPencil,
    LuUserCheck,
    LuUserX,
    LuBriefcase,
    LuBuilding2,
    LuChevronDown,
    LuEllipsisVertical
} from 'react-icons/lu';

export default function TeamMembersList() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedMember, setSelectedMember] = useState<any>(null);
    const [showAllMembers, setShowAllMembers] = useState(false);
    const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);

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
            performance: 'Excellent',
            experience: '10 years'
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
            performance: 'Good',
            experience: '6 years'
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
            performance: 'Excellent',
            experience: '8 years'
        },
        {
            id: 4,
            name: 'Sneha Reddy',
            email: 'sneha.r@company.com',
            phone: '+91 98765 43213',
            role: 'Site Engineer',
            department: 'Engineering',
            status: 'Active',
            avatar: 'SR',
            joinDate: '2023-05-01',
            projects: 1,
            location: 'Mumbai Office',
            performance: 'Good',
            experience: '4 years'
        },
        {
            id: 5,
            name: 'Vikram Singh',
            email: 'vikram.s@company.com',
            phone: '+91 98765 43214',
            role: 'Supervisor',
            department: 'Operations',
            status: 'Active',
            avatar: 'VS',
            joinDate: '2021-11-15',
            projects: 5,
            location: 'Tech Park Site',
            performance: 'Good',
            experience: '12 years'
        },
        {
            id: 6,
            name: 'Nisha Gupta',
            email: 'nisha.g@company.com',
            phone: '+91 98765 43215',
            role: 'Admin Staff',
            department: 'Administration',
            status: 'Active',
            avatar: 'NG',
            joinDate: '2022-01-10',
            projects: 0,
            location: 'Mumbai Office',
            performance: 'Excellent',
            experience: '5 years'
        }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Active': return 'bg-green-100 text-green-700';
            case 'On Leave': return 'bg-amber-100 text-amber-700';
            case 'Inactive': return 'bg-red-100 text-red-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const getPerformanceColor = (performance: string) => {
        switch (performance) {
            case 'Excellent': return 'bg-green-100 text-green-700';
            case 'Good': return 'bg-blue-100 text-blue-700';
            case 'Average': return 'bg-amber-100 text-amber-700';
            case 'Poor': return 'bg-red-100 text-red-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const getRoleIcon = (role: string) => {
        switch (role) {
            case 'Project Manager': return LuBriefcase;
            case 'Site Engineer': return LuHardHat;
            case 'Safety Officer': return LuUserCheck;
            case 'Supervisor': return LuUsers;
            case 'Admin Staff': return LuBuilding2;
            default: return LuUserCheck;
        }
    };

    const filteredMembers = teamMembers.filter(member =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.department.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Responsive display logic - always limit items regardless of screen size
    const getDisplayCount = () => {
        // Always show limited items for better UX
        return 4; // Fixed limit for all screen sizes
    };

    const displayMembers = showAllMembers 
        ? filteredMembers 
        : filteredMembers.slice(0, getDisplayCount());

    return (
        <div>
            <PageHeader
                title="Atlas Team Management"
                subtitle="Manage your construction team and staff"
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

            {/* Search and Stats */}
            <div className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative flex-1 max-w-md">
                    <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search team members..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all text-sm"
                    />
                </div>
                
                <div className="flex gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-slate-600">Active: {teamMembers.filter(m => m.status === 'Active').length}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                        <span className="text-slate-600">On Leave: {teamMembers.filter(m => m.status === 'On Leave').length}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <LuUsers size={16} className="text-slate-400" />
                        <span className="text-slate-600">Total: {teamMembers.length}</span>
                    </div>
                </div>
            </div>

            {/* Responsive Team Members Table */}
            <Card className="p-0 overflow-hidden">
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
                                            <div className="text-xs text-slate-400">{row.experience} experience</div>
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
                                key: 'role',
                                header: 'ROLE & DEPARTMENT',
                                render: (row) => {
                                    const RoleIcon = getRoleIcon(row.role);
                                    return (
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <RoleIcon size={14} className="text-slate-400" />
                                                <span className="font-medium text-slate-800">{row.role}</span>
                                            </div>
                                            <span className="text-xs text-slate-500">{row.department}</span>
                                        </div>
                                    );
                                }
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
                                    <div className="relative">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setOpenDropdownId(openDropdownId === row.id ? null : row.id)}
                                            className="flex items-center gap-1"
                                        >
                                            <LuEllipsisVertical size={16} />
                                            <LuChevronDown size={12} className={`transition-transform ${openDropdownId === row.id ? 'rotate-180' : ''}`} />
                                        </Button>
                                        
                                        {openDropdownId === row.id && (
                                            <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-slate-200 z-10">
                                                <button
                                                    onClick={() => {
                                                        setSelectedMember(row);
                                                        setOpenDropdownId(null);
                                                    }}
                                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 text-left"
                                                >
                                                    <LuEye size={14} />
                                                    View Profile
                                                </button>
                                                <button
                                                    onClick={() => setOpenDropdownId(null)}
                                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 text-left"
                                                >
                                                    <LuPencil size={14} />
                                                    Edit Member
                                                </button>
                                                <button
                                                    onClick={() => setOpenDropdownId(null)}
                                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 text-left"
                                                >
                                                    <LuHardHat size={14} />
                                                    Assign Projects
                                                </button>
                                                <button
                                                    onClick={() => setOpenDropdownId(null)}
                                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 text-left"
                                                >
                                                    <LuCalendar size={14} />
                                                    Activity Logs
                                                </button>
                                                <button
                                                    onClick={() => setOpenDropdownId(null)}
                                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 text-left"
                                                >
                                                    <LuMail size={14} />
                                                    Send Message
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                )
                            }
                        ]}
                        data={displayMembers}
                    />
                </div>

                {/* Collapsible Section */}
                {filteredMembers.length > getDisplayCount() && (
                    <div className="border-t border-slate-200 p-4 bg-slate-50">
                        <div className="flex items-center justify-between">
                            <div className="text-sm text-slate-600">
                                Showing {displayMembers.length} of {filteredMembers.length} team members
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowAllMembers(!showAllMembers)}
                                className="flex items-center gap-2"
                            >
                                {showAllMembers ? (
                                    <>
                                        <LuEye className="mr-1" />
                                        Show Less
                                    </>
                                ) : (
                                    <>
                                        <LuEye className="mr-1" />
                                        Show All ({filteredMembers.length - getDisplayCount()} more)
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                )}
            </Card>

            {/* Team Member Details Modal */}
            {selectedMember && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
                        <div className="p-6 border-b border-slate-200">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">
                                        {selectedMember.avatar}
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-800">{selectedMember.name}</h2>
                                        <p className="text-slate-500">{selectedMember.role}</p>
                                    </div>
                                </div>
                                <Button variant="ghost" onClick={() => setSelectedMember(null)}>
                                    ×
                                </Button>
                            </div>
                        </div>
                        
                        <div className="p-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <h4 className="font-semibold text-slate-800 mb-3">Contact Information</h4>
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <LuMail size={16} className="text-slate-400" />
                                            <span className="text-slate-600">{selectedMember.email}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <LuPhone size={16} className="text-slate-400" />
                                            <span className="text-slate-600">{selectedMember.phone}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <LuMapPin size={16} className="text-slate-400" />
                                            <span className="text-slate-600">{selectedMember.location}</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div>
                                    <h4 className="font-semibold text-slate-800 mb-3">Employment Details</h4>
                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <span className="text-slate-600">Department:</span>
                                            <span className="font-medium">{selectedMember.department}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-600">Experience:</span>
                                            <span className="font-medium">{selectedMember.experience}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-600">Join Date:</span>
                                            <span className="font-medium">{selectedMember.joinDate}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="mt-6 pt-6 border-t border-slate-200">
                                <h4 className="font-semibold text-slate-800 mb-3">Performance & Status</h4>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="text-center p-3 bg-slate-50 rounded-lg">
                                        <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getPerformanceColor(selectedMember.performance)}`}>
                                            {selectedMember.performance}
                                        </span>
                                        <p className="text-xs text-slate-500 mt-1">Performance</p>
                                    </div>
                                    <div className="text-center p-3 bg-slate-50 rounded-lg">
                                        <span className="font-semibold text-slate-800">{selectedMember.projects}</span>
                                        <p className="text-xs text-slate-500 mt-1">Active Projects</p>
                                    </div>
                                    <div className="text-center p-3 bg-slate-50 rounded-lg">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedMember.status)}`}>
                                            {selectedMember.status}
                                        </span>
                                        <p className="text-xs text-slate-500 mt-1">Current Status</p>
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
