'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LuMail, LuLock, LuArrowRight } from 'react-icons/lu';
import { Button } from '@/components/ui/Button';

export default function LoginPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate login
        setTimeout(() => {
            router.push('/dashboard');
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-[#fff7ed] flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,#ffedd5,transparent_40%),radial-gradient(circle_at_bottom_left,#ffedd5,transparent_40%)]">
            <div className="w-full max-w-[440px]">
                {/* Logo Section */}
                <div className="flex flex-col items-center mb-10">
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">ARRIS</h1>
                    <p className="text-slate-500 mt-2 font-medium">Super Admin Dashboard</p>
                </div>

                {/* Card */}
                <div className="bg-white p-8 sm:p-10 rounded-[32px] shadow-[0_20px_50px_rgba(249,115,22,0.12)] border border-orange-100">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-800">Welcome Back</h2>
                        <p className="text-slate-400 mt-1">Pleaadsfdsfse enter your details to sign in</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Email Address</label>
                            <div className="relative group">
                                <LuMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                                <input
                                    type="email"
                                    required
                                    placeholder="admin@arris.com"
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-slate-800 placeholder:text-slate-400"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1 flex justify-between">
                                Password
                                <span className="text-primary text-xs font-bold hover:underline cursor-pointer">Forgot?</span>
                            </label>
                            <div className="relative group">
                                <LuLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-slate-800 placeholder:text-slate-400"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-3 py-2">
                            <input type="checkbox" id="remember" className="w-5 h-5 accent-primary border-slate-300 rounded-lg" />
                            <label htmlFor="remember" className="text-sm text-slate-500 font-medium cursor-pointer">Keep me signed in</label>
                        </div>

                        <Button
                            type="submit"
                            className="w-full py-4 h-auto rounded-2xl text-lg font-bold group"
                            isLoading={isLoading}
                        >
                            Sign In
                            <LuArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </form>

                    <p className="text-center text-slate-500 mt-10 text-sm">
                        Don't have an account? <span className="text-primary font-bold hover:underline cursor-pointer">Contact Support</span>
                    </p>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-slate-400 text-xs">© 2026 ARRIS Construction Management Platform. All rights reserved.</p>
                </div>
            </div>
        </div>
    );
}
