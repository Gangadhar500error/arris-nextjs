'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import {
    LuDollarSign,
    LuTrendingUp,
    LuArrowUpRight,
    LuArrowDownRight,
    LuLayoutGrid,
    LuDownload,
    LuPlus
} from 'react-icons/lu';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import PageHeader from '@/components/ui/PageHeader';
import StatsCard from '@/components/ui/StatsCard';

const revenueData = [
    { name: 'Jan', revenue: 450000, profit: 120000 },
    { name: 'Feb', revenue: 520000, profit: 150000 },
    { name: 'Mar', revenue: 480000, profit: 130000 },
    { name: 'Apr', revenue: 610000, profit: 190000 },
    { name: 'May', revenue: 750000, profit: 240000 },
    { name: 'Jun', revenue: 890000, profit: 310000 },
];

const categoryData = [
    { name: 'Residential', value: 45, color: '#f97316' },
    { name: 'Commercial', value: 30, color: '#3b82f6' },
    { name: 'Industrial', value: 15, color: '#10b981' },
    { name: 'Infrastructure', value: 10, color: '#6366f1' },
];

export default function RevenuePage() {
    return (
        <DashboardLayout>
            <PageHeader
                title="Revenue Analytics"
                subtitle="Financial performance and contract value growth across all project sectors."
                actions={
                    <div className="flex gap-3">
                        <Button variant="outline" className="rounded-xl font-semibold px-4 h-10 border-slate-200 text-sm">
                            <LuDownload className="mr-2" size={16} /> Export CSV
                        </Button>
                        <Button className="rounded-xl font-semibold px-4 h-10 shadow-sm text-sm">
                            <LuPlus className="mr-2" size={16} /> New Contract
                        </Button>
                    </div>
                }
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatsCard title="Total Revenue" value="₹12.4M" icon={LuDollarSign} trend="12.5% from last month" trendUp />
                <StatsCard title="Profit Margin" value="24.2%" icon={LuTrendingUp} trend="2.1% increase" trendUp />
                <StatsCard title="Outstanding Invoices" value="₹840K" icon={LuArrowDownRight} trend="5.2% decrease" />
                <StatsCard title="Avg Project Value" value="₹1.8M" icon={LuLayoutGrid} trend="8.4% growth" trendUp />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <Card className="lg:col-span-2" title="Growth Velocity" subtitle="Monthly Revenue vs Net Profit">
                    <div className="h-[350px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f97316" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#64748b' }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#64748b' }}
                                    tickFormatter={(value) => `₹${value / 1000}k`}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', background: '#fff', color: '#1e293b' }}
                                />
                                <Area type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                                <Area type="monotone" dataKey="profit" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorProfit)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card title="Sector distribution" subtitle="Revenue breakdown by category" className="bg-slate-900 border-none text-white">
                    <div className="space-y-6 mt-4">
                        {categoryData.map((item, idx) => (
                            <div key={idx} className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-semibold text-white/60 tracking-wide uppercase">{item.name}</span>
                                    <span className="text-sm font-bold">{item.value}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                    <div
                                        className="h-full rounded-full transition-all duration-1000"
                                        style={{ width: `${item.value}%`, backgroundColor: item.color }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <Button className="w-full mt-10 bg-white text-slate-900 hover:bg-white/90 rounded-xl font-semibold h-11">
                        View Detailed Breakdown
                    </Button>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-0 border-slate-200">
                    <div className="p-6">
                        <p className="text-sm font-medium text-slate-500 mb-1">Cash Flow Index</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold text-slate-800 tracking-tight">1.82</span>
                            <span className="text-xs font-bold text-emerald-600 flex items-center gap-0.5">
                                <LuArrowUpRight size={14} /> Efficient
                            </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed">System liquidity ratio remains stable above quarterly targets.</p>
                    </div>
                </Card>

                <Card className="p-0 border-slate-200">
                    <div className="p-6">
                        <p className="text-sm font-medium text-slate-500 mb-1">Contract Growth</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold text-slate-800 tracking-tight">+₹2.1M</span>
                            <span className="text-xs font-bold text-blue-600 flex items-center gap-0.5">
                                <LuArrowUpRight size={14} /> Month
                            </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed">Aggregated value of new contracts secured in the current cycle.</p>
                    </div>
                </Card>

                <Card className="p-0 border-slate-200">
                    <div className="p-6">
                        <p className="text-sm font-medium text-slate-500 mb-1">Forecasted Yield</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold text-slate-800 tracking-tight">28.5%</span>
                            <span className="text-xs font-bold text-indigo-600 flex items-center gap-0.5 whitespace-nowrap">
                                FY24 Outlook
                            </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed">Projected annual profit based on present execution and costs.</p>
                    </div>
                </Card>
            </div>
        </DashboardLayout>
    );
}
