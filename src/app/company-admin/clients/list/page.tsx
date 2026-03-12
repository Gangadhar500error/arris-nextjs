'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import PageHeader from '@/components/ui/PageHeader';
import { 
    LuUsers,
    LuUser,
    LuPlus,
    LuFilter,
    LuSearch,
    LuMail,
    LuPhone,
    LuMapPin,
    LuCalendar,
    LuEye,
    LuPencil,
    LuBuilding2,
    LuCreditCard,
    LuFileText,
    LuHardHat,
    LuDollarSign,
    LuChevronDown,
    LuEllipsisVertical
} from 'react-icons/lu';

export default function ClientsList() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedClient, setSelectedClient] = useState<any>(null);
    const [showAllClients, setShowAllClients] = useState(false);
    const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);

    const clients = [
        {
            id: 1,
            name: 'Urban Developers',
            contactPerson: 'Mr. Ramesh Kumar',
            email: 'ramesh@urbandev.com',
            phone: '+91 98765 11111',
            address: '123 Business Park, Andheri, Mumbai',
            projects: 3,
            totalValue: '₹25.5Cr',
            payments: '₹18.2Cr',
            pending: '₹7.3Cr',
            status: 'Active',
            joinDate: '2022-01-15',
            lastProject: 'Skyline Tower Phase 2'
        },
        {
            id: 2,
            name: 'City Builders',
            contactPerson: 'Ms. Priya Nair',
            email: 'priya@citybuilders.com',
            phone: '+91 98765 22222',
            address: '456 Commercial Complex, Bandra, Mumbai',
            projects: 2,
            totalValue: '₹18.8Cr',
            payments: '₹15.5Cr',
            pending: '₹3.3Cr',
            status: 'Active',
            joinDate: '2022-06-20',
            lastProject: 'Riverside Complex'
        },
        {
            id: 3,
            name: 'Innovation Corp',
            contactPerson: 'Dr. Amit Shah',
            email: 'amit@innovationcorp.com',
            phone: '+91 98765 33333',
            address: '789 Tech Park, BKC, Mumbai',
            projects: 1,
            totalValue: '₹15.8Cr',
            payments: '₹12.8Cr',
            pending: '₹3.0Cr',
            status: 'Active',
            joinDate: '2023-02-10',
            lastProject: 'Tech Park Expansion'
        },
        {
            id: 4,
            name: 'Eco Homes Ltd',
            contactPerson: 'Mr. Suresh Patel',
            email: 'suresh@ecohomes.com',
            phone: '+91 98765 44444',
            address: '321 Green Valley, Powai, Mumbai',
            projects: 1,
            totalValue: '₹6.5Cr',
            payments: '₹6.5Cr',
            pending: '₹0',
            status: 'Completed',
            joinDate: '2023-01-10',
            lastProject: 'Green Valley Residences'
        },
        {
            id: 5,
            name: 'Metro Construction',
            contactPerson: 'Mrs. Anjali Mehta',
            email: 'anjali@metrocon.com',
            phone: '+91 98765 55555',
            address: '654 Metro Plaza, Dadar, Mumbai',
            projects: 4,
            totalValue: '₹32.2Cr',
            payments: '₹28.5Cr',
            pending: '₹3.7Cr',
            status: 'Active',
            joinDate: '2021-11-05',
            lastProject: 'Metro Station Complex'
        }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Active': return 'bg-green-100 text-green-700';
            case 'Completed': return 'bg-blue-100 text-blue-700';
            case 'Inactive': return 'bg-red-100 text-red-700';
            case 'Pending': return 'bg-amber-100 text-amber-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const getPaymentStatus = (pending: string, total: string) => {
        const pendingNum = parseFloat(pending.replace('₹', '').replace('Cr', ''));
        const totalNum = parseFloat(total.replace('₹', '').replace('Cr', ''));
        const percentage = (pendingNum / totalNum) * 100;
        
        if (percentage === 0) return { color: 'text-green-600', status: 'Paid' };
        if (percentage < 20) return { color: 'text-amber-600', status: 'Minimal' };
        if (percentage < 50) return { color: 'text-orange-600', status: 'Moderate' };
        return { color: 'text-red-600', status: 'High' };
    };

    const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.lastProject.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Responsive display logic - always limit items regardless of screen size
    const getDisplayCount = () => {
        // Always show limited items for better UX
        return 4; // Fixed limit for all screen sizes
    };

    const displayClients = showAllClients 
        ? filteredClients 
        : filteredClients.slice(0, getDisplayCount());

    return (
        <div>
            <PageHeader
                title="Atlas Client Management"
                subtitle="Manage homeowners and project clients"
                actions={
                    <div className="flex gap-2">
                        <Button variant="outline">
                            <LuFilter className="mr-2" /> Filter
                        </Button>
                        <Button>
                            <LuPlus className="mr-2" /> Add Client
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
                        placeholder="Search clients..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all text-sm"
                    />
                </div>
                
                <div className="flex gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-slate-600">Active: {clients.filter(c => c.status === 'Active').length}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-slate-600">Completed: {clients.filter(c => c.status === 'Completed').length}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <LuBuilding2 size={16} className="text-slate-400" />
                        <span className="text-slate-600">Total: {clients.length}</span>
                    </div>
                </div>
            </div>

            {/* Responsive Clients Table */}
            <Card className="p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'client',
                                header: 'CLIENT INFORMATION',
                                render: (row) => (
                                    <div className="max-w-xs">
                                        <div className="font-semibold text-slate-800 mb-1">{row.name}</div>
                                        <div className="text-sm text-slate-600 mb-1">{row.contactPerson}</div>
                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                            <LuMail size={12} />
                                            <span className="truncate max-w-[150px]">{row.email}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-slate-400">
                                            <LuMapPin size={12} />
                                            <span className="truncate max-w-[150px]">{row.address}</span>
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'contact',
                                header: 'CONTACT',
                                render: (row) => (
                                    <div className="text-sm">
                                        <div className="flex items-center gap-2 text-slate-600 mb-1">
                                            <LuPhone size={14} />
                                            <span>{row.phone}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-500">
                                            <LuCalendar size={14} />
                                            <span>Since {row.joinDate}</span>
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'projects',
                                header: 'PROJECTS',
                                render: (row) => (
                                    <div>
                                        <div className="text-center">
                                            <span className="font-semibold text-slate-800">{row.projects}</span>
                                            <div className="text-xs text-slate-500">projects</div>
                                        </div>
                                        <div className="text-xs text-slate-600 mt-1 max-w-[120px] truncate">
                                            <LuHardHat size={12} className="inline mr-1" />
                                            {row.lastProject}
                                        </div>
                                    </div>
                                )
                            },
                            {
                                key: 'financials',
                                header: 'FINANCIALS',
                                render: (row) => (
                                    <div>
                                        <div className="text-sm font-semibold text-slate-800">{row.totalValue}</div>
                                        <div className="text-xs text-slate-600">Total Value</div>
                                        <div className="text-xs text-green-600">Paid: {row.payments}</div>
                                        <div className="text-xs text-red-600">Pending: {row.pending}</div>
                                    </div>
                                )
                            },
                            {
                                key: 'paymentStatus',
                                header: 'PAYMENT STATUS',
                                render: (row) => {
                                    const paymentStatus = getPaymentStatus(row.pending, row.totalValue);
                                    return (
                                        <div className="text-center">
                                            <span className={`text-sm font-semibold ${paymentStatus.color}`}>
                                                {paymentStatus.status}
                                            </span>
                                            <div className="text-xs text-slate-500 mt-1">
                                                {row.pending} pending
                                            </div>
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
                                                        setSelectedClient(row);
                                                        setOpenDropdownId(null);
                                                    }}
                                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 text-left"
                                                >
                                                    <LuEye size={14} />
                                                    View Details
                                                </button>
                                                <button
                                                    onClick={() => setOpenDropdownId(null)}
                                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 text-left"
                                                >
                                                    <LuPencil size={14} />
                                                    Edit Client
                                                </button>
                                                <button
                                                    onClick={() => setOpenDropdownId(null)}
                                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 text-left"
                                                >
                                                    <LuFileText size={14} />
                                                    View Documents
                                                </button>
                                                <button
                                                    onClick={() => setOpenDropdownId(null)}
                                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 text-left"
                                                >
                                                    <LuHardHat size={14} />
                                                    View Projects
                                                </button>
                                                <button
                                                    onClick={() => setOpenDropdownId(null)}
                                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 text-left"
                                                >
                                                    <LuCreditCard size={14} />
                                                    Payment History
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                )
                            }
                        ]}
                        data={displayClients}
                    />
                </div>

                {/* Collapsible Section */}
                {filteredClients.length > getDisplayCount() && (
                    <div className="border-t border-slate-200 p-4 bg-slate-50">
                        <div className="flex items-center justify-between">
                            <div className="text-sm text-slate-600">
                                Showing {displayClients.length} of {filteredClients.length} clients
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowAllClients(!showAllClients)}
                                className="flex items-center gap-2"
                            >
                                {showAllClients ? (
                                    <>
                                        <LuEye className="mr-1" />
                                        Show Less
                                    </>
                                ) : (
                                    <>
                                        <LuEye className="mr-1" />
                                        Show All ({filteredClients.length - getDisplayCount()} more)
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                )}
            </Card>

            {/* Client Details Modal */}
            {selectedClient && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
                        <div className="p-6 border-b border-slate-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">{selectedClient.name}</h2>
                                    <p className="text-slate-500">Client since {selectedClient.joinDate}</p>
                                </div>
                                <Button variant="ghost" onClick={() => setSelectedClient(null)}>
                                    ×
                                </Button>
                            </div>
                        </div>
                        
                        <div className="p-6 overflow-y-auto max-h-[70vh]">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Left Column - Contact Information */}
                                <div className="space-y-6">
                                    <div>
                                        <h4 className="font-semibold text-slate-800 mb-3">Contact Information</h4>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3">
                                                <LuUser size={16} className="text-slate-400" />
                                                <div>
                                                    <p className="text-sm text-slate-500">Contact Person</p>
                                                    <p className="font-medium">{selectedClient.contactPerson}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <LuMail size={16} className="text-slate-400" />
                                                <div>
                                                    <p className="text-sm text-slate-500">Email</p>
                                                    <p className="font-medium">{selectedClient.email}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <LuPhone size={16} className="text-slate-400" />
                                                <div>
                                                    <p className="text-sm text-slate-500">Phone</p>
                                                    <p className="font-medium">{selectedClient.phone}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <LuMapPin size={16} className="text-slate-400" />
                                                <div>
                                                    <p className="text-sm text-slate-500">Address</p>
                                                    <p className="font-medium">{selectedClient.address}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-slate-800 mb-3">Project Information</h4>
                                        <div className="space-y-3">
                                            <div className="flex justify-between">
                                                <span className="text-slate-600">Total Projects:</span>
                                                <span className="font-medium">{selectedClient.projects}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-slate-600">Last Project:</span>
                                                <span className="font-medium">{selectedClient.lastProject}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-slate-600">Status:</span>
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedClient.status)}`}>
                                                    {selectedClient.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Column - Financial Information */}
                                <div className="space-y-6">
                                    <div>
                                        <h4 className="font-semibold text-slate-800 mb-3">Financial Overview</h4>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-4 bg-slate-50 rounded-lg text-center">
                                                <LuDollarSign size={20} className="text-slate-400 mx-auto mb-2" />
                                                <p className="text-lg font-bold text-slate-800">{selectedClient.totalValue}</p>
                                                <p className="text-xs text-slate-500">Total Value</p>
                                            </div>
                                            <div className="p-4 bg-slate-50 rounded-lg text-center">
                                                <LuCreditCard size={20} className="text-slate-400 mx-auto mb-2" />
                                                <p className="text-lg font-bold text-green-600">{selectedClient.payments}</p>
                                                <p className="text-xs text-slate-500">Paid Amount</p>
                                            </div>
                                            <div className="p-4 bg-slate-50 rounded-lg text-center">
                                                <LuCreditCard size={20} className="text-slate-400 mx-auto mb-2" />
                                                <p className="text-lg font-bold text-red-600">{selectedClient.pending}</p>
                                                <p className="text-xs text-slate-500">Pending</p>
                                            </div>
                                            <div className="p-4 bg-slate-50 rounded-lg text-center">
                                                <LuHardHat size={20} className="text-slate-400 mx-auto mb-2" />
                                                <p className="text-lg font-bold text-slate-800">{selectedClient.projects}</p>
                                                <p className="text-xs text-slate-500">Projects</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-slate-800 mb-3">Payment Status</h4>
                                        <div className="p-4 bg-slate-50 rounded-lg">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-sm text-slate-600">Payment Status:</span>
                                                <span className={`text-sm font-semibold ${getPaymentStatus(selectedClient.pending, selectedClient.totalValue).color}`}>
                                                    {getPaymentStatus(selectedClient.pending, selectedClient.totalValue).status}
                                                </span>
                                            </div>
                                            <div className="w-full bg-slate-200 rounded-full h-2">
                                                <div 
                                                    className="bg-green-600 h-2 rounded-full"
                                                    style={{ 
                                                        width: `${100 - (parseFloat(selectedClient.pending.replace('₹', '').replace('Cr', '')) / parseFloat(selectedClient.totalValue.replace('₹', '').replace('Cr', '')) * 100)}%` 
                                                    }}
                                                ></div>
                                            </div>
                                            <p className="text-xs text-slate-500 mt-2">
                                                {((parseFloat(selectedClient.payments.replace('₹', '').replace('Cr', '')) / parseFloat(selectedClient.totalValue.replace('₹', '').replace('Cr', ''))) * 100).toFixed(1)}% paid
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="mt-6 pt-6 border-t border-slate-200">
                                <div className="flex gap-3">
                                    <Button variant="outline" className="flex items-center gap-2">
                                        <LuFileText className="mr-2" /> View Documents
                                    </Button>
                                    <Button variant="outline" className="flex items-center gap-2">
                                        <LuHardHat className="mr-2" /> View Projects
                                    </Button>
                                    <Button variant="outline" className="flex items-center gap-2">
                                        <LuCreditCard className="mr-2" /> Payment History
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
