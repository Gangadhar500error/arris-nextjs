'use client';

import React, { useState, useRef, useEffect } from 'react';
import { LuSettings, LuShield, LuBuilding, LuUsers } from 'react-icons/lu';
import { cn } from '@/lib/utils';

interface RoleDropdownProps {
    onRoleChange: (role: string) => void;
}

export default function RoleDropdown({ onRoleChange }: RoleDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const roles = [
        {
            id: 'super-admin',
            name: 'Super Admin',
            icon: LuShield,
            description: 'Full system access',
            color: 'text-purple-600',
            bgColor: 'bg-purple-50'
        },
        {
            id: 'company-admin',
            name: 'Company Admin',
            icon: LuBuilding,
            description: 'Company management',
            color: 'text-blue-600',
            bgColor: 'bg-blue-50'
        }
        // {
        //     id: 'client',
        //     name: 'Client',
        //     icon: LuUsers,
        //     description: 'Client portal',
        //     color: 'text-green-600',
        //     bgColor: 'bg-green-50'
        // }
    ];

    return (
        <div className="relative z-[9999]" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "relative p-2.5 text-slate-500 hover:bg-slate-50 rounded-xl transition-all cursor-pointer",
                    isOpen && "text-slate-600 bg-slate-50"
                )}
                title="Switch Role"
            >
                <LuSettings size={20} />
            </button>

            {isOpen && (
                <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-[9999]">
                    <div className="p-4 border-b border-slate-100 bg-slate-50">
                        <h3 className="text-sm font-semibold text-slate-800">Switch Role</h3>
                        {/* <p className="text-xs text-slate-500 mt-1">Select your role</p> */}
                    </div>

                    <div className="p-2">
                        {roles.map((role) => {
                            const Icon = role.icon;
                            
                            return (
                                <button
                                    key={role.id}
                                    onClick={() => {
                                        onRoleChange(role.id);
                                        setIsOpen(false);
                                    }}
                                    className="w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left hover:bg-slate-50 text-slate-700 border-2 border-transparent"
                                >
                                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-slate-100">
                                        <Icon size={20} className="text-slate-600" />
                                    </div>
                                    
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-sm">{role.name}</h4>
                                        <p className="text-xs mt-0.5 opacity-75">{role.description}</p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
