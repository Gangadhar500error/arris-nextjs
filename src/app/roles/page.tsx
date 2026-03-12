'use client';

import { useState } from "react";
import { LuPlus, LuShield, LuCheck, LuX, LuUsers, LuSearch, LuPencil } from "react-icons/lu";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/ui/PageHeader";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";

interface Role {
    name: string;
    users: number;
    permissions: string[];
    color: string;
    iconBg: string;
    iconColor: string;
}

const initialRoles: Role[] = [
    { name: "Super Admin", users: 2, permissions: ["All Access"], color: "bg-orange-500", iconColor: "text-orange-500", iconBg: "bg-orange-50" },
    { name: "Company Admin", users: 45, permissions: ["Company", "Projects", "Users", "Finance"], color: "bg-blue-500", iconColor: "text-blue-500", iconBg: "bg-blue-50" },
    { name: "Engineer", users: 180, permissions: ["Projects", "Materials", "Documents", "Reports"], color: "bg-green-500", iconColor: "text-green-500", iconBg: "bg-green-50" },
    { name: "Customer", users: 320, permissions: ["Projects", "Documents", "Invoices"], color: "bg-purple-500", iconColor: "text-purple-500", iconBg: "bg-purple-50" },
    { name: "Vendor", users: 95, permissions: ["Materials", "Orders", "Payments"], color: "bg-indigo-500", iconColor: "text-indigo-500", iconBg: "bg-indigo-50" },
];

const allPermissions = [
    "User Management", "Company Management", "Project Management", "Client Management",
    "Vendor Management", "Material Management", "Finance", "Documents", "Reports",
    "Notifications", "Settings", "Security", "Integrations",
];

const permissionMatrix: Record<string, string[]> = {
    "Super Admin": allPermissions,
    "Company Admin": ["Company Management", "Project Management", "Client Management", "Finance", "Documents", "Reports", "Notifications"],
    "Engineer": ["Project Management", "Material Management", "Documents", "Reports"],
    "Customer": ["Documents", "Reports"],
    "Vendor": ["Material Management", "Documents"],
};

export default function RolesPage() {
    const [roles, setRoles] = useState<Role[]>(initialRoles);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRole, setEditingRole] = useState<Role | null>(null);
    const [formData, setFormData] = useState<Partial<Role>>({
        name: "",
        permissions: [],
        color: "bg-orange-500",
        iconBg: "bg-orange-50",
        iconColor: "text-orange-500"
    });

    const handleOpenModal = (role?: Role) => {
        if (role) {
            setEditingRole(role);
            setFormData(role);
        } else {
            setEditingRole(null);
            setFormData({
                name: "",
                permissions: [],
                color: "bg-orange-500",
                iconBg: "bg-orange-50",
                iconColor: "text-orange-500"
            });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingRole(null);
    };

    const togglePermission = (perm: string) => {
        const current = formData.permissions || [];
        if (current.includes(perm)) {
            setFormData({ ...formData, permissions: current.filter(p => p !== perm) });
        } else {
            setFormData({ ...formData, permissions: [...current, perm] });
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingRole) {
            setRoles(roles.map(r => r.name === editingRole.name ? (formData as Role) : r));
        } else {
            setRoles([...roles, { ...formData, users: 0 } as Role]);
        }
        handleCloseModal();
    };

    return (
        <DashboardLayout>
            <PageHeader
                title="Roles & Permissions"
                subtitle="Configure user access levels and platform permissions"
                actions={
                    <button
                        onClick={() => handleOpenModal()}
                        className="h-10 px-5 rounded-xl bg-primary text-white text-sm font-bold flex items-center gap-2 hover:bg-orange-600 transition-all shadow-lg shadow-orange-200 active:scale-95"
                    >
                        <LuPlus size={18} /> Create New Role
                    </button>
                }
            />

            {/* Roles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
                {roles.map((role) => (
                    <div key={role.name} className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group relative flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <div className={cn("p-3 rounded-2xl border transition-all duration-300 group-hover:shadow-md", role.iconBg, role.iconColor, role.name === "Super Admin" ? "border-orange-100" : "border-transparent")}>
                                <LuShield size={24} />
                            </div>
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">
                                        <LuUsers size={12} />
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 text-lg mb-1">{role.name}</h3>
                            <p className="text-sm text-slate-400 font-medium mb-4 flex items-center gap-1.5">
                                <span className={cn("w-1.5 h-1.5 rounded-full", role.color)}></span>
                                {role.users} Active Users
                            </p>
                        </div>
                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                            <div className="flex flex-wrap gap-2">
                                {role.permissions.slice(0, 1).map((p) => (
                                    <span key={p} className="text-[10px] uppercase font-bold px-2.5 py-1 bg-slate-50 text-slate-500 rounded-lg border border-slate-100 whitespace-nowrap">{p}</span>
                                ))}
                                {role.permissions.length > 1 && (
                                    <span className="text-[10px] uppercase font-bold px-2.5 py-1 bg-primary text-white rounded-lg border border-primary/10">+{role.permissions.length - 1}</span>
                                )}
                            </div>
                            <button
                                onClick={() => handleOpenModal(role)}
                                className="p-2.5 text-primary bg-orange-50 hover:bg-primary hover:text-white rounded-xl transition-all shadow-sm active:scale-90 border border-orange-100"
                                title="Edit Role"
                            >
                                <LuPencil size={14} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Permissions Matrix Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 px-1">
                <div>
                    <h3 className="font-bold text-slate-800 text-xl">Access Control Matrix</h3>
                    <p className="text-sm text-slate-400 mt-1">Detailed breakdown of feature-level permissions per role</p>
                </div>
                <div className="flex items-center gap-6 p-2 bg-slate-50 rounded-xl px-4 border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-bold text-green-600">
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-sm shadow-green-200"></div>
                        Access Granted
                    </div>
                    <div className="w-px h-4 bg-slate-200"></div>
                    <div className="flex items-center gap-2 text-xs font-bold text-red-500">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-sm shadow-red-200"></div>
                        No Access
                    </div>
                </div>
            </div>

            {/* Matrix Table */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm mb-12">
                <div className="overflow-x-auto">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th className="min-w-[250px] bg-slate-50/80">Permission Module</th>
                                {roles.map((r) => (
                                    <th key={r.name} className="text-center bg-slate-50/80">{r.name}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {allPermissions.map((perm) => (
                                <tr key={perm} className="hover:bg-orange-50/30 transition-colors group">
                                    <td className="font-bold text-slate-700 group-hover:text-primary transition-colors py-5 px-8">
                                        <div className="flex items-center gap-3">
                                            <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-primary transition-colors"></div>
                                            {perm}
                                        </div>
                                    </td>
                                    {roles.map((r) => (
                                        <td key={r.name} className="text-center py-5">
                                            {(r.name === editingRole?.name ? formData.permissions : r.permissions)?.includes(perm) || (r.name === "Super Admin" && perm === "All Access")
                                                ? (
                                                    <div className="flex justify-center">
                                                        <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-green-600 border border-green-100 shadow-sm">
                                                            <LuCheck size={16} strokeWidth={3} />
                                                        </div>
                                                    </div>
                                                )
                                                : (
                                                    <div className="flex justify-center">
                                                        <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-500 border border-red-100 shadow-sm opacity-60 group-hover:opacity-100 transition-opacity">
                                                            <LuX size={16} strokeWidth={3} />
                                                        </div>
                                                    </div>
                                                )
                                            }
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Role Creation/Editing Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingRole ? `Edit Role: ${editingRole.name}` : "Create New Role"}
                footer={
                    <>
                        <button
                            onClick={handleCloseModal}
                            className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSubmit}
                            className="px-6 py-2 bg-primary text-white text-sm font-bold rounded-xl hover:bg-orange-600 transition-all shadow-md active:scale-95"
                        >
                            {editingRole ? "Update Role" : "Create Role"}
                        </button>
                    </>
                }
            >
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Role Name</label>
                        <div className="relative">
                            <LuShield className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="e.g. Project Manager"
                                className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-3">Permissions</label>
                        <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                            {allPermissions.map((perm) => (
                                <button
                                    key={perm}
                                    onClick={() => togglePermission(perm)}
                                    className={cn(
                                        "flex items-center gap-2 p-3 rounded-xl border text-left transition-all",
                                        formData.permissions?.includes(perm)
                                            ? "bg-orange-50 border-orange-200 text-primary shadow-sm"
                                            : "bg-white border-slate-100 text-slate-500 hover:border-slate-200"
                                    )}
                                >
                                    <div className={cn(
                                        "w-5 h-5 rounded-md flex items-center justify-center border transition-colors",
                                        formData.permissions?.includes(perm)
                                            ? "bg-primary border-primary text-white"
                                            : "bg-white border-slate-200"
                                    )}>
                                        {formData.permissions?.includes(perm) && <LuCheck size={12} strokeWidth={4} />}
                                    </div>
                                    <span className="text-xs font-bold truncate">{perm}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-start gap-4">
                        <div className="p-2 bg-blue-500 text-white rounded-xl shadow-md">
                            <LuUsers size={20} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-blue-900">User Assignment</p>
                            <p className="text-[11px] text-blue-700 mt-0.5 font-medium leading-relaxed">
                                Users can be assigned to this role individually through the **User Management** page or the bulk actions tool.
                            </p>
                        </div>
                    </div>
                </div>
            </Modal>
        </DashboardLayout>
    );
}
