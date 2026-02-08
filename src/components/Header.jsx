"use client";

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { ShoppingCart, Menu, X, Scissors } from 'lucide-react';
import clsx from 'clsx';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    const links = [
        { href: '/', label: 'Home' },
        { href: '/services', label: 'Services' },
        { href: '/shop', label: 'Shop' },
        { href: '/gallery', label: 'Gallery' },
        { href: '/contact', label: 'Contact' },
    ];

    return (
        <header className="navbar sticky top-0 z-50 bg-[#111]/90 backdrop-blur border-b border-[#333]">
            <div className="container mx-auto px-6 h-20 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <Scissors className="w-6 h-6 text-[#d4af37] group-hover:rotate-45 transition-transform duration-300" />
                    <span className="font-playfair text-xl font-bold uppercase tracking-widest text-[#d4af37]">
                        Blade & Gold
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex gap-8 items-center">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={clsx(
                                "text-sm font-medium uppercase tracking-widest transition-colors duration-200",
                                pathname === link.href ? "text-[#d4af37]" : "text-gray-300 hover:text-[#d4af37]"
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex gap-6 items-center">
                    <Link href="/cart" className="relative group">
                        <ShoppingCart className="w-5 h-5 text-gray-300 group-hover:text-[#d4af37] transition-colors" />
                        <span className="absolute -top-2 -right-2 bg-[#d4af37] text-black text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                            0
                        </span>
                    </Link>

                    <Link
                        href="/book"
                        className="hidden md:inline-flex items-center justify-center bg-[#d4af37] text-black px-6 py-2 text-sm font-bold uppercase tracking-widest hover:bg-[#b5952f] transition-all"
                    >
                        Book Now
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-[#d4af37]"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-[#111] border-b border-[#333] p-6 flex flex-col gap-4 animate-fade-in shadow-xl">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-lg font-medium text-gray-300 hover:text-[#d4af37] uppercase tracking-widest"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="/book"
                        className="bg-[#d4af37] text-black w-full py-3 text-center font-bold uppercase tracking-widest hover:bg-[#b5952f]"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Book Appointment
                    </Link>
                </div>
            )}
        </header>
    );
}
