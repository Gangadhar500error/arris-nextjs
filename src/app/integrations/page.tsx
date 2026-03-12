'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import PageHeader from '@/components/ui/PageHeader';
import { LuWebhook, LuPlus, LuCheck, LuArrowRight } from 'react-icons/lu';
import { getIntegrations } from '@/data/mockData';

export default function IntegrationsPage() {
    const integrations = getIntegrations();

    return (
        <DashboardLayout>
            <PageHeader
                title="Integrations Hub"
                subtitle="Connect ARRIS with your favorite ERP, accounting, and communication tools."
                actions={
                    <Button>
                        <LuPlus className="mr-2" /> Request Integration
                    </Button>
                }
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {integrations.map((app) => (
                    <Card key={app.id} className="p-6 border-none shadow-sm ring-1 ring-slate-200 flex flex-col relative overflow-hidden group">
                        <div className="flex justify-between items-start mb-6">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black shadow-inner
                                ${app.name.includes('Procore') ? 'bg-orange-500 text-white' : ''}
                                ${app.name.includes('SAP') ? 'bg-blue-600 text-white' : ''}
                                ${app.name.includes('Google') ? 'bg-green-500 text-white' : ''}
                                ${app.name.includes('Oracle') ? 'bg-red-600 text-white' : ''}
                            `}>
                                {app.logo}
                            </div>
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                                ${app.connected ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500'}
                            `}>
                                {app.connected ? 'Connected' : 'Available'}
                            </span>
                        </div>

                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                                <h3 className="text-xl font-bold text-slate-800">{app.name}</h3>
                                <div className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[9px] font-bold uppercase tracking-widest rounded">
                                    {app.category}
                                </div>
                            </div>
                            <p className="text-sm text-slate-500 font-medium leading-relaxed">
                                {app.description}
                            </p>
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-100">
                            {app.connected ? (
                                <Button variant="outline" className="w-full h-11 border-slate-200 text-slate-700 font-bold hover:bg-slate-50">
                                    <LuCheck className="mr-2 text-emerald-500" /> Manage Settings
                                </Button>
                            ) : (
                                <Button variant="primary" className="w-full h-11 font-bold group-hover:bg-orange-600 transition-colors">
                                    Connect App <LuArrowRight className="ml-2" />
                                </Button>
                            )}
                        </div>
                    </Card>
                ))}

                {/* Invite Card */}
                <Card className="p-6 border-none shadow-sm ring-1 ring-slate-200 bg-slate-900 flex flex-col justify-center items-center text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2" />
                    <LuWebhook size={40} className="text-white/20 mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Build a Custom App</h3>
                    <p className="text-sm text-white/60 mb-6 font-medium">Use our developer API to create custom workflows tailored to your business.</p>
                    <Button className="bg-white text-slate-900 hover:bg-slate-100 font-bold w-full h-11 shadow-lg">
                        View API Docs
                    </Button>
                </Card>
            </div>
        </DashboardLayout>
    );
}
