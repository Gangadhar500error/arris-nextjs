'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import PageHeader from '@/components/ui/PageHeader';
import { LuUser, LuBuilding, LuBell, LuGlobe, LuCreditCard, LuSave } from 'react-icons/lu';

export default function SettingsPage() {
    return (
        <DashboardLayout>
            <PageHeader
                title="Account Settings"
                subtitle="Manage your personal profile, company details, and preferences."
                actions={
                    <Button>
                        <LuSave className="mr-2" /> Save Changes
                    </Button>
                }
            />

            <div className="flex flex-col lg:flex-row gap-8 mt-6">
                {/* Navigation Sidebar */}
                <div className="w-full lg:w-64 shrink-0">
                    <Card className="p-2 border-none shadow-sm ring-1 ring-slate-200">
                        <nav className="flex flex-col gap-1">
                            <button className="flex items-center gap-3 px-4 py-3 bg-slate-50 text-primary font-bold rounded-xl transition-colors text-left">
                                <LuUser size={18} /> Profile Information
                            </button>
                            <button className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-medium rounded-xl transition-colors text-left">
                                <LuBuilding size={18} /> Company Details
                            </button>
                            <button className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-medium rounded-xl transition-colors text-left">
                                <LuBell size={18} /> Notifications
                            </button>
                            <button className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-medium rounded-xl transition-colors text-left">
                                <LuGlobe size={18} /> Regional & Language
                            </button>
                            <button className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-medium rounded-xl transition-colors text-left">
                                <LuCreditCard size={18} /> Billing & Plans
                            </button>
                        </nav>
                    </Card>
                </div>

                {/* Content Area */}
                <div className="flex-1 space-y-6">
                    <Card className="p-8 border-none shadow-sm ring-1 ring-slate-200">
                        <h3 className="text-lg font-bold text-slate-800 mb-6">Personal Information</h3>

                        <div className="flex flex-col md:flex-row gap-8 mb-8">
                            <div className="w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center text-3xl font-black text-primary border-4 border-white shadow-md shrink-0">
                                JD
                            </div>
                            <div className="flex-1 space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-bold text-slate-600">First Name</label>
                                        <input type="text" defaultValue="John" className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-800 font-medium" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-bold text-slate-600">Last Name</label>
                                        <input type="text" defaultValue="Doe" className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-800 font-medium" />
                                    </div>
                                    <div className="space-y-1.5 md:col-span-2">
                                        <label className="text-sm font-bold text-slate-600">Email Address</label>
                                        <input type="email" defaultValue="john.doe@skylinebuilders.com" className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-800 font-medium bg-slate-50" readOnly />
                                        <p className="text-[10px] text-slate-400 font-semibold mt-1">To change your email, please contact support.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <hr className="border-slate-100 my-8" />

                        <h3 className="text-lg font-bold text-slate-800 mb-6">Job Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-slate-600">Job Title</label>
                                <input type="text" defaultValue="Senior Project Manager" className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-800 font-medium" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-slate-600">Department</label>
                                <select className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-800 font-medium bg-white">
                                    <option>Construction</option>
                                    <option>Engineering</option>
                                    <option>Architecture</option>
                                    <option>Management</option>
                                </select>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
