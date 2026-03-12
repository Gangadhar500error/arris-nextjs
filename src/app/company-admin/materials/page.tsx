'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import StatsCard from '@/components/ui/StatsCard';
import PageHeader from '@/components/ui/PageHeader';
import { 
    LuPackage, 
    LuTrendingUp, 
    LuTriangle,
    LuShoppingCart,
    LuPlus,
    LuFilter,
    LuSearch,
    LuTruck,
    LuDollarSign,
    LuChartBar
} from 'react-icons/lu';

export default function MaterialsInventory() {
    // Mock data
    const stats = [
        {
            title: 'Total Items',
            value: '248',
            icon: LuPackage,
            trend: '12 categories',
            color: 'text-blue-600'
        },
        {
            title: 'Low Stock',
            value: '15',
            icon: LuTriangle,
            trend: 'Needs reorder',
            color: 'text-red-600'
        },
        {
            title: 'Total Value',
            value: '₹3.2Cr',
            icon: LuDollarSign,
            trend: 'Current inventory',
            color: 'text-green-600'
        },
        {
            title: 'Orders Pending',
            value: '8',
            icon: LuShoppingCart,
            trend: 'Awaiting delivery',
            color: 'text-orange-600'
        }
    ];

    const materials = [
        {
            id: 1,
            name: 'Cement - PPC Grade',
            category: 'Construction Materials',
            sku: 'CEM-PPC-001',
            currentStock: 450,
            unit: 'Bags (50kg)',
            minStock: 200,
            maxStock: 1000,
            unitPrice: 320,
            location: 'Warehouse A',
            supplier: 'UltraTech Cement',
            lastUpdated: '2024-12-10',
            status: 'In Stock'
        },
        {
            id: 2,
            name: 'Steel Rods - 12mm',
            category: 'Steel & Iron',
            sku: 'STL-ROD-012',
            currentStock: 85,
            unit: 'Tons',
            minStock: 50,
            maxStock: 200,
            unitPrice: 45000,
            location: 'Warehouse B',
            supplier: 'TATA Steel',
            lastUpdated: '2024-12-09',
            status: 'Low Stock'
        },
        {
            id: 3,
            name: 'Bricks - Red Clay',
            category: 'Construction Materials',
            sku: 'BRK-RED-001',
            currentStock: 12000,
            unit: 'Pieces',
            minStock: 5000,
            maxStock: 25000,
            unitPrice: 8,
            location: 'Warehouse A',
            supplier: 'Local Bricks Co.',
            lastUpdated: '2024-12-08',
            status: 'In Stock'
        },
        {
            id: 4,
            name: 'PVC Pipes - 2 inch',
            category: 'Plumbing',
            sku: 'PVC-PIP-002',
            currentStock: 25,
            unit: 'Meters',
            minStock: 100,
            maxStock: 500,
            unitPrice: 150,
            location: 'Warehouse C',
            supplier: 'Astral Pipes',
            lastUpdated: '2024-12-07',
            status: 'Low Stock'
        },
        {
            id: 5,
            name: 'Paint - Exterior Emulsion',
            category: 'Paints & Chemicals',
            sku: 'PNT-EXT-001',
            currentStock: 180,
            unit: 'Liters',
            minStock: 50,
            maxStock: 300,
            unitPrice: 280,
            location: 'Warehouse D',
            supplier: 'Asian Paints',
            lastUpdated: '2024-12-10',
            status: 'In Stock'
        }
    ];

    const getStockStatus = (current: number, min: number) => {
        if (current <= min) return { color: 'text-red-600', bg: 'bg-red-100', label: 'Low Stock' };
        if (current <= min * 1.5) return { color: 'text-amber-600', bg: 'bg-amber-100', label: 'Medium Stock' };
        return { color: 'text-green-600', bg: 'bg-green-100', label: 'In Stock' };
    };

    const getStockPercentage = (current: number, max: number) => {
        return Math.min((current / max) * 100, 100);
    };

    return (
        <div>
            <PageHeader
                title="Atlas Materials Inventory"
                subtitle="Manage construction materials and track inventory levels"
                actions={
                    <div className="flex gap-2">
                        <Button variant="outline">
                            <LuFilter className="mr-2" /> Filter
                        </Button>
                        <Button>
                            <LuPlus className="mr-2" /> Add Material
                        </Button>
                    </div>
                }
            />

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {stats.map((stat, index) => (
                    <StatsCard
                        key={index}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        trend={stat.trend}
                    />
                ))}
            </div>

            {/* Materials Table */}
            <Card className="p-0 overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50/50">
                    <div className="relative w-full md:max-w-xs">
                        <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search materials..."
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all text-sm"
                        />
                    </div>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                            <LuChartBar className="mr-2" /> Reports
                        </Button>
                        <Button variant="ghost" size="sm">
                            <LuShoppingCart className="mr-2" /> Quick Order
                        </Button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <Table
                        columns={[
                            {
                                key: 'material',
                                header: 'MATERIAL',
                                render: (row) => (
                                    <div className="max-w-xs">
                                        <div className="font-semibold text-slate-800 mb-1">{row.name}</div>
                                        <div className="text-xs text-slate-500">SKU: {row.sku}</div>
                                        <div className="text-xs text-slate-400">{row.category}</div>
                                    </div>
                                )
                            },
                            {
                                key: 'stock',
                                header: 'STOCK LEVEL',
                                render: (row) => {
                                    const stockStatus = getStockStatus(row.currentStock, row.minStock);
                                    const percentage = getStockPercentage(row.currentStock, row.maxStock);
                                    
                                    return (
                                        <div className="w-full max-w-xs">
                                            <div className="flex items-center justify-between text-sm mb-1">
                                                <span className="font-medium text-slate-800">{row.currentStock} {row.unit}</span>
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${stockStatus.bg} ${stockStatus.color}`}>
                                                    {stockStatus.label}
                                                </span>
                                            </div>
                                            <div className="w-full bg-slate-200 rounded-full h-2">
                                                <div 
                                                    className={`h-2 rounded-full transition-all duration-300 ${
                                                        stockStatus.label === 'Low Stock' ? 'bg-red-500' :
                                                        stockStatus.label === 'Medium Stock' ? 'bg-amber-500' : 'bg-green-500'
                                                    }`}
                                                    style={{ width: `${percentage}%` }}
                                                ></div>
                                            </div>
                                            <div className="text-xs text-slate-500 mt-1">
                                                Min: {row.minStock} | Max: {row.maxStock}
                                            </div>
                                        </div>
                                    );
                                }
                            },
                            {
                                key: 'location',
                                header: 'LOCATION',
                                render: (row) => (
                                    <div className="flex items-center gap-2">
                                        <LuPackage className="text-slate-400" size={16} />
                                        <span className="font-medium text-slate-700">{row.location}</span>
                                    </div>
                                )
                            },
                            {
                                key: 'supplier',
                                header: 'SUPPLIER',
                                render: (row) => (
                                    <div className="text-sm">
                                        <div className="font-medium text-slate-700">{row.supplier}</div>
                                        <div className="text-xs text-slate-500">Updated: {row.lastUpdated}</div>
                                    </div>
                                )
                            },
                            {
                                key: 'price',
                                header: 'UNIT PRICE',
                                render: (row) => (
                                    <div className="text-right">
                                        <div className="font-semibold text-slate-800">₹{row.unitPrice.toLocaleString()}</div>
                                        <div className="text-xs text-slate-500">per {row.unit}</div>
                                    </div>
                                )
                            },
                            {
                                key: 'totalValue',
                                header: 'TOTAL VALUE',
                                render: (row) => (
                                    <div className="text-right">
                                        <div className="font-semibold text-slate-800">₹{(row.currentStock * row.unitPrice).toLocaleString()}</div>
                                        <div className="text-xs text-slate-500">Current stock</div>
                                    </div>
                                )
                            },
                            {
                                key: 'actions',
                                header: 'ACTIONS',
                                render: (row) => (
                                    <div className="flex gap-1">
                                        <Button variant="ghost" size="sm">
                                            View
                                        </Button>
                                        {row.currentStock <= row.minStock && (
                                            <Button variant="ghost" size="sm" className="text-red-600">
                                                <LuShoppingCart size={14} />
                                            </Button>
                                        )}
                                    </div>
                                )
                            }
                        ]}
                        data={materials}
                    />
                </div>
            </Card>
        </div>
    );
}
