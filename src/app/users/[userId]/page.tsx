'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import {
    LuUser,
    LuShield,
    LuMail,
    LuCalendar,
    LuActivity,
    LuSettings,
    LuLock,
    LuBell,
    LuChevronLeft,
    LuBuilding2,
    LuExternalLink,
    LuPlus,
    LuEye,
    LuPencil,
    LuSmartphone,
    LuGlobe,
    LuCircleCheck,
    LuCircleAlert,
    LuClock
} from 'react-icons/lu';
import Link from 'next/link';
import { getUserById, getCompanyById, getActivities } from '@/data/mockData';
import { Table } from '@/components/ui/Table';

const tabs = [
    { id: 'overview', label: 'Overview', icon: LuActivity },
    { id: 'security', label: 'Security', icon: LuLock },
    { id: 'notifications', label: 'Notifications', icon: LuBell },
    { id: 'settings', label: 'Settings', icon: LuSettings },
];

export default function UserProfilePage() {
    const params = useParams();
    const userId = parseInt(params.userId as string);
    const [activeTab, setActiveTab] = useState('overview');

    const user = getUserById(userId);
    const company = user ? getCompanyById(user.companyId) : null;
    const userActivities = getActivities();

    if (!user) {
        return (
            <DashboardLayout>
                <div className="p-8 text-center bg-white rounded-3xl shadow-sm border border-slate-100">
                    <h2 className="text-2xl font-black text-slate-800">User Not Found</h2>
                    <Link href="/users" className="text-primary font-bold mt-4 inline-block hover:underline">Back to Users</Link>
                </div>
            </DashboardLayout>
        );
    }

    const ActionButtons = () => (
        <div className="flex items-center gap-2 justify-end">
            <button className="p-1.5 rounded-lg bg-slate-50 text-slate-400 hover:bg-slate-900 hover:text-white transition-all shadow-sm ring-1 ring-slate-100">
                <LuEye size={14} />
            </button>
            <button className="p-1.5 rounded-lg bg-slate-50 text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm ring-1 ring-slate-100">
                <LuPencil size={14} />
            </button>
        </div>
    );

    return (
        <DashboardLayout>
            <div className="mb-6">
                <Link
                    href="/users"
                    className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary transition-colors group w-fit"
                >
                    <LuChevronLeft className="group-hover:-translate-x-1 transition-transform" />
                    Back to Users
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
                {/* Profile Info */}
                <div className="lg:col-span-1 space-y-6">
                    <Card className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2.5rem] text-center relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-24 bg-slate-900 shadow-inner" />
                        <div className="relative mt-8">
                            <div className="w-28 h-28 rounded-[2rem] bg-white p-1 shadow-2xl mx-auto ring-4 ring-orange-50/50 transform group-hover:rotate-3 transition-transform">
                                <div className="w-full h-full rounded-[1.8rem] bg-primary flex items-center justify-center text-white text-4xl font-black border-4 border-white shadow-inner">
                                    {user.name.split(' ').map(n => n[0]).join('')}
                                </div>
                            </div>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 tracking-tight mt-6 leading-none mb-2">{user.name}</h2>
                        <span className="px-3 py-1 bg-orange-50 text-primary text-[10px] font-black uppercase tracking-widest rounded-full inline-block">{user.role}</span>

                        <div className="mt-8 pt-8 border-t border-slate-50 space-y-4 text-left">
                            <div className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50/50">
                                <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400"><LuMail size={18} /></div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Email Identity</p>
                                    <p className="text-sm font-bold text-slate-800">{user.email}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50/50">
                                <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400"><LuCalendar size={18} /></div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Onboarding Date</p>
                                    <p className="text-sm font-bold text-slate-800">{user.joined}</p>
                                </div>
                            </div>
                        </div>

                        <Button className="w-full mt-8 rounded-2xl font-black uppercase tracking-widest py-6 shadow-lg shadow-primary/20">Deactivate User</Button>
                    </Card>

                    <Card className="p-6 border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-3xl">
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Organizational Link</h3>
                        {company ? (
                            <Link href={`/companies/${company.id}`} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-white hover:ring-1 hover:ring-slate-100 transition-all group">
                                <div className="flex items-center gap-3">
                                    <LuBuilding2 size={20} className="text-slate-400 group-hover:text-primary" />
                                    <span className="text-sm font-bold text-slate-800 transition-colors uppercase tracking-tight">{company.name}</span>
                                </div>
                                <LuExternalLink size={16} className="text-slate-200 group-hover:text-primary transition-colors" />
                            </Link>
                        ) : (
                            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
                                <LuShield className="text-primary" size={20} />
                                <span className="text-sm font-black text-slate-800 uppercase tracking-tight">Root Administrator</span>
                            </div>
                        )}
                    </Card>
                </div>

                {/* Main Section */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm w-fit max-w-full overflow-x-auto">
                        <div className="flex items-center gap-1 min-max">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={cn(
                                        "flex items-center gap-2 px-8 py-3.5 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl",
                                        activeTab === tab.id
                                            ? "bg-slate-900 text-white shadow-lg"
                                            : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                                    )}
                                >
                                    <tab.icon size={14} />
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        {activeTab === 'overview' && (
                            <div className="grid grid-cols-1 gap-6">
                                <Card className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">Executive Activity Stream</h4>
                                    <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-50">
                                        {userActivities.map((activity, idx) => (
                                            <div key={idx} className="relative pl-10 group">
                                                <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-slate-900 flex items-center justify-center ring-4 ring-white shadow-sm z-10 group-hover:bg-primary transition-colors">
                                                    <LuClock size={12} className="text-white" />
                                                </div>
                                                <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-50 group-hover:border-slate-100 group-hover:bg-white transition-all shadow-sm shadow-transparent hover:shadow-slate-100/50">
                                                    <div className="flex items-center justify-between mb-1">
                                                        <h5 className="text-sm font-black text-slate-800 tracking-tight">{activity.title}</h5>
                                                        <span className="text-[10px] font-black text-slate-400 uppercase tabular-nums">{activity.timestamp}</span>
                                                    </div>
                                                    <p className="text-xs font-medium text-slate-500 leading-relaxed">{activity.description}</p>
                                                    <div className="mt-3 pt-3 border-t border-slate-100/50 flex items-center gap-3">
                                                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-1.5"><LuGlobe size={10} /> {idx % 2 === 0 ? 'Chrome / MacOS' : 'App / iOS'}</span>
                                                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-1.5"><LuSmartphone size={10} /> 192.168.1.{idx + 10}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </Card>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <Card className="p-0 overflow-hidden border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                                <div className="p-6 border-b border-slate-50 bg-slate-50/30">
                                    <h3 className="text-lg font-black text-slate-800 tracking-tight">Security Audit Log</h3>
                                </div>
                                <Table
                                    columns={[
                                        { key: 'event', header: 'Security Event', render: (row) => <div className="flex items-center gap-2 font-bold text-slate-800"><LuShield className="text-primary" size={14} /> {row === 1 ? 'Password Changed' : '2FA Enabled'}</div> },
                                        { key: 'ip', header: 'Access Point', render: () => <span className="text-xs font-bold text-slate-500 tabular-nums">104.28.14.25</span> },
                                        { key: 'date', header: 'Timestamp', render: () => <span className="text-xs font-bold text-slate-400 tabular-nums">Mar 11, 2024 • 14:20</span> },
                                        { key: 'status', header: 'Result', render: () => <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md uppercase tracking-tight">Success</span> },
                                        { key: 'actions', header: '', render: () => <ActionButtons /> }
                                    ]}
                                    data={[1, 2]}
                                />
                            </Card>
                        )}

                        {activeTab === 'notifications' && (
                            <Card className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                                <h3 className="text-lg font-black text-slate-800 tracking-tight mb-8">Alert Preferences</h3>
                                <div className="space-y-4">
                                    {[
                                        { title: 'Project Milestones', desc: 'Notify when a core project phase is completed', icon: LuCircleCheck },
                                        { title: 'Security Alerts', desc: 'Critical alerts regarding account access and logins', icon: LuShield },
                                        { title: 'System Updates', desc: 'Receive periodic newsletters and platform announcements', icon: LuActivity }
                                    ].map((pref, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-5 rounded-2xl bg-slate-50/50 hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-slate-100">
                                            <div className="flex gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary"><pref.icon size={20} /></div>
                                                <div>
                                                    <h5 className="text-sm font-black text-slate-800 tracking-tight">{pref.title}</h5>
                                                    <p className="text-xs font-medium text-slate-400">{pref.desc}</p>
                                                </div>
                                            </div>
                                            <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer shadow-inner">
                                                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-all shadow-sm" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        )}

                        {activeTab === 'settings' && (
                            <Card className="p-8 border-none shadow-sm ring-1 ring-slate-100 bg-white rounded-[2rem]">
                                <h3 className="text-lg font-black text-slate-800 tracking-tight mb-8">Personalization & Profile</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Display Identity</label>
                                        <input type="text" defaultValue={user.name} className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm font-bold text-slate-800 focus:ring-2 focus:ring-primary/20 transition-all shadow-inner" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Primary Email</label>
                                        <input type="email" defaultValue={user.email} className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm font-bold text-slate-800 focus:ring-2 focus:ring-primary/20 transition-all shadow-inner" />
                                    </div>
                                </div>
                                <div className="mt-12 flex justify-end gap-3">
                                    <Button variant="outline" className="rounded-xl font-black uppercase tracking-widest text-[10px] px-8 py-6">Discard Changes</Button>
                                    <Button className="rounded-xl font-black uppercase tracking-widest text-[10px] px-8 py-6 shadow-lg shadow-primary/20">Update Record</Button>
                                </div>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
