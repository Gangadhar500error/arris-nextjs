'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import StatsCard from '@/components/ui/StatsCard';
import PageHeader from '@/components/ui/PageHeader';
import { LuShieldAlert, LuShieldCheck, LuKey, LuActivity, LuSmartphone } from 'react-icons/lu';
import { getSecurityLogs } from '@/data/mockData';

export default function SecurityPage() {
    const logs = getSecurityLogs();

    return (
        <DashboardLayout>
            <PageHeader
                title="Security & Audit"
                subtitle="Manage authentication methods and monitor security events."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 mt-6">
                <Card className="p-8 border-none shadow-sm ring-1 ring-slate-200 flex flex-col items-center text-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mb-4">
                        <LuShieldCheck size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">Two-Factor Authentication</h3>
                    <p className="text-sm text-slate-500 mb-6 font-medium">Add an extra layer of security to your account by requiring more than just a password to log in.</p>
                    <div className="flex items-center gap-3 w-full justify-center">
                        <Button variant="outline" className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 font-bold w-full max-w-xs">
                            <LuSmartphone className="mr-2" /> 2FA is Active
                        </Button>
                    </div>
                </Card>

                <Card className="p-8 border-none shadow-sm ring-1 ring-slate-200 flex flex-col items-center text-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-slate-50 text-slate-500 flex items-center justify-center mb-4">
                        <LuKey size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">Password Management</h3>
                    <p className="text-sm text-slate-500 mb-6 font-medium">Update your password regularly to ensure your account remains secure and protected.</p>
                    <div className="flex items-center gap-3 w-full justify-center">
                        <Button variant="primary" className="font-bold w-full max-w-xs">
                            Update Password
                        </Button>
                    </div>
                </Card>
            </div>

            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <LuActivity className="text-primary" /> Active Sessions & Audit Log
            </h3>

            <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-200">
                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'event',
                                header: 'Event / Action',
                                render: (row) => <span className="font-bold text-slate-800">{row.event}</span>
                            },
                            { key: 'user', header: 'Actor (Email)' },
                            {
                                key: 'location',
                                header: 'Location & IP',
                                render: (row) => (
                                    <div className="flex flex-col">
                                        <span className="font-medium text-slate-700">{row.location}</span>
                                        <span className="text-[10px] text-slate-400 font-mono tracking-wider">{row.ip}</span>
                                    </div>
                                )
                            },
                            { key: 'time', header: 'Timestamp' },
                            {
                                key: 'status',
                                header: 'Result',
                                render: (row) => (
                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                                        ${row.status === 'Success' ? 'bg-emerald-100 text-emerald-700' : ''}
                                        ${row.status === 'Failure' ? 'bg-rose-100 text-rose-700' : ''}
                                        ${row.status === 'Warning' ? 'bg-amber-100 text-amber-700' : ''}
                                    `}>{row.status}</span>
                                )
                            }
                        ]}
                        data={logs}
                    />
                </div>
            </Card>
        </DashboardLayout>
    );
}
