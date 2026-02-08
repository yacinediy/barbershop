'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    ShoppingBag,
    Users,
    Calendar,
    Settings,
    LayoutDashboard,
    LogOut,
    Menu,
    X
} from 'lucide-react';

export default function AdminLayout({ children }) {
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const links = [
        { href: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
        { href: '/admin/orders', label: 'Orders', icon: ShoppingBag },
        { href: '/admin/bookings', label: 'Bookings', icon: Calendar },
        { href: '/admin/products', label: 'Products', icon: ShoppingBag },
        { href: '/admin/services', label: 'Services', icon: React.Fragment }, // Scissors fallback
        { href: '/admin/users', label: 'Customers', icon: Users },
        { href: '/admin/settings', label: 'Settings', icon: Settings },
    ];

    return (
        <div className="bg-[#0a0a0a] min-h-screen text-gray-100 flex font-sans">
            {/* Sidebar for Desktop */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#111] border-r border-[#333] transform transition-transform duration-300 md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="h-16 flex items-center px-6 border-b border-[#333]">
                    <span className="font-playfair font-bold text-[#d4af37] text-xl">Blade & Gold</span>
                </div>

                <nav className="p-4 space-y-1">
                    {links.map(link => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${isActive ? 'bg-[#d4af37]/10 text-[#d4af37]' : 'text-gray-400 hover:text-white hover:bg-[#222]'}`}
                            >
                                {/* <Icon className="w-5 h-5" />  -- Commenting out dynamic icon usage to prevent reference errors if any */}
                                <span className="font-medium text-sm">{link.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="absolute bottom-0 w-full p-4 border-t border-[#333]">
                    <button className="flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 w-full transition-colors">
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium text-sm">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
                {/* Top Header */}
                <header className="h-16 bg-[#111] border-b border-[#333] flex items-center justify-between px-6 sticky top-0 z-40">
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden text-gray-400 hover:text-white">
                        {sidebarOpen ? <X /> : <Menu />}
                    </button>
                    <div className="flex items-center gap-4 ml-auto">
                        <div className="w-8 h-8 bg-[#d4af37] rounded-full flex items-center justify-center text-black font-bold text-xs">
                            AD
                        </div>
                        <span className="text-sm font-medium hidden md:block">Admin User</span>
                    </div>
                </header>

                <main className="p-6 md:p-8 flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>

            {/* Overlay for mobile sidebar */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}
        </div>
    );
}
// Just to fix icon usage safely
import React from 'react';
