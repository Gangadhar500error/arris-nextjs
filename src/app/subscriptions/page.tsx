'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import {
    LuCreditCard,
    LuCheck,
    LuPlus,
    LuBuilding2,
    LuCalendar,
    LuShieldCheck,
    LuZap,
    LuCrown,
    LuRefreshCw,
    LuSettings
} from 'react-icons/lu';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import { getSubscriptions, getCompanyById } from '@/data/mockData';
import { cn } from '@/lib/utils';
import PageHeader from '@/components/ui/PageHeader';

const plans = [
    {
        name: 'Professional',
        price: '₹450',
        period: '/mo',
        desc: 'Ideal for local contractors and growing firms.',
        icon: LuZap,
        color: 'text-blue-600',
        features: ['5 Active Projects', '20 Team Members', '100GB Storage', 'Standard Support']
    },
    {
        name: 'Enterprise',
        price: '₹1,200',
        period: '/mo',
        desc: 'Built for large-scale multinational developers.',
        icon: LuCrown,
        color: 'text-primary',
        popular: true,
        features: ['Unlimited Projects', 'Unlimited Team', '1TB Cloud Storage', 'Priority 24/7 Support', 'Custom Integrations']
    },
    {
        name: 'Premium',
        price: '₹850',
        period: '/mo',
        desc: 'Tailored for regional infrastructure groups.',
        icon: LuShieldCheck,
        color: 'text-indigo-600',
        features: ['20 Active Projects', '100 Team Members', '500GB Storage', 'Dedicated Manager']
    }
];

export default function SubscriptionsPage() {
    const activeSubscriptions = getSubscriptions();

    return (
        <DashboardLayout>
            <PageHeader
                title="Service Plans"
                subtitle="Manage platform access tiers and renewal cycles across partner companies."
                actions={
                    <div className="flex gap-3">
                        <Button variant="outline" className="rounded-xl font-semibold px-4 h-10 border-slate-200 text-sm">
                            <LuRefreshCw className="mr-2" size={16} /> Sync Billing
                        </Button>
                        <Button className="rounded-xl font-semibold px-4 h-10 shadow-sm text-sm">
                            <LuPlus className="mr-2" size={16} /> Create Custom Plan
                        </Button>
                    </div>
                }
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
                {plans.map((plan, idx) => (
                    <Card
                        key={idx}
                        className={cn(
                            "group hover:border-primary transition-all relative overflow-hidden",
                            plan.popular && "border-primary ring-1 ring-primary/10"
                        )}
                    >
                        {plan.popular && (
                            <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full">
                                Popular
                            </div>
                        )}
                        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center bg-slate-50 mb-6 group-hover:bg-primary/5 transition-colors", plan.color)}>
                            <plan.icon size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-1">{plan.name}</h3>
                        <p className="text-sm text-slate-500 mb-6 leading-relaxed">{plan.desc}</p>

                        <div className="flex items-baseline gap-1 mb-6">
                            <span className="text-3xl font-bold text-slate-800">{plan.price}</span>
                            <span className="text-sm font-medium text-slate-400">{plan.period}</span>
                        </div>

                        <div className="space-y-3 mb-8 min-h-[160px]">
                            {plan.features.map((feature, fIdx) => (
                                <div key={fIdx} className="flex items-center gap-2.5">
                                    <LuCheck size={16} className="text-emerald-500 shrink-0" />
                                    <span className="text-sm text-slate-600 font-medium">{feature}</span>
                                </div>
                            ))}
                        </div>

                        <Button
                            variant={plan.popular ? "primary" : "outline"}
                            className="w-full h-11 rounded-xl font-bold uppercase tracking-widest text-[10px]"
                        >
                            Select {plan.name}
                        </Button>
                    </Card>
                ))}
            </div>

            <Card title="Active Accounts" subtitle="Live subscription and billing telemetry">
                <div className="-mx-6 -mb-6">
                    <Table
                        className="border-none"
                        columns={[
                            {
                                key: 'company',
                                header: 'Company',
                                render: (row) => {
                                    const company = getCompanyById(row.companyId);
                                    return (
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center text-primary border border-orange-100">
                                                <LuBuilding2 size={18} />
                                            </div>
                                            <div>
                                                <span className="font-bold text-slate-800 block leading-tight">{company?.name}</span>
                                                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Comp Ref: {row.companyId}</span>
                                            </div>
                                        </div>
                                    );
                                }
                            },
                            {
                                key: 'plan',
                                header: 'Current Tier',
                                render: (row) => (
                                    <span className={cn(
                                        "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                                        row.plan === 'Enterprise' ? "bg-orange-100 text-orange-700" :
                                            row.plan === 'Premium' ? "bg-indigo-100 text-indigo-700" : "bg-blue-100 text-blue-700"
                                    )}>
                                        {row.plan}
                                    </span>
                                )
                            },
                            {
                                key: 'status',
                                header: 'Account Status',
                                render: (row) => (
                                    <div className="flex items-center gap-2">
                                        <div className={cn(
                                            "w-2 h-2 rounded-full",
                                            row.status === 'Active' ? "bg-emerald-500" :
                                                row.status === 'Past Due' ? "bg-rose-500" : "bg-amber-500"
                                        )} />
                                        <span className="text-xs font-semibold text-slate-600">{row.status}</span>
                                    </div>
                                )
                            },
                            { key: 'amount', header: 'Recurring', render: (row) => <span className="text-sm font-bold text-slate-700 tabular-nums">{row.amount}</span> },
                            {
                                key: 'nextInvoice',
                                header: 'Renewal Date',
                                render: (row) => (
                                    <div className="flex items-center gap-2 text-slate-500">
                                        <LuCalendar size={14} />
                                        <span className="text-xs font-medium tabular-nums">{row.nextInvoice}</span>
                                    </div>
                                )
                            },
                            {
                                key: 'actions',
                                header: '',
                                render: (row) => (
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 rounded-lg bg-slate-50 text-slate-400 hover:text-slate-900 transition-colors border border-slate-100 shadow-xs"><LuSettings size={16} /></button>
                                        <button className="p-2 rounded-lg bg-slate-50 text-slate-400 hover:text-primary transition-colors border border-slate-100 shadow-xs"><LuCreditCard size={16} /></button>
                                    </div>
                                )
                            }
                        ]}
                        data={activeSubscriptions}
                    />
                </div>
            </Card>
        </DashboardLayout>
    );
}
