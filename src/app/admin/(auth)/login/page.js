'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock } from 'lucide-react';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (email === 'admin@bladegold.com' && password === 'admin123') {
            // Mock login for demo purposes
            document.cookie = "admin-token=authenticated; path=/;";
            router.push('/admin/dashboard');
        } else {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#111] px-6">
            <div className="w-full max-w-md bg-[#1a1a1a] p-8 rounded-lg border border-[#333] shadow-2xl">
                <div className="text-center mb-8">
                    <div className="inline-flex p-3 bg-[#222] rounded-full mb-4">
                        <Lock className="w-6 h-6 text-[#d4af37]" />
                    </div>
                    <h1 className="text-2xl font-playfair font-bold text-white">Admin Access</h1>
                    <p className="text-gray-400 text-sm mt-2">Enter your credentials to continue</p>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded mb-6 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-gray-400 mb-2 text-xs font-bold uppercase tracking-widest">Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-[#222] border border-[#333] text-white p-3 rounded focus:border-[#d4af37] focus:outline-none transition-colors"
                            placeholder="admin@bladegold.com"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-gray-400 mb-2 text-xs font-bold uppercase tracking-widest">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-[#222] border border-[#333] text-white p-3 rounded focus:border-[#d4af37] focus:outline-none transition-colors"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#d4af37] hover:bg-[#b5952f] text-black font-bold p-3 rounded transition-colors"
                    >
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
}
