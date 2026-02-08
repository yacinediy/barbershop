import {
    Users,
    ShoppingBag,
    DollarSign,
    Calendar
} from 'lucide-react';
import db from '@/lib/db';

async function getStats() {
    try {
        const products = db.prepare('SELECT count(*) as count FROM products').get().count;
        const services = db.prepare('SELECT count(*) as count FROM services').get().count;
        const orders = db.prepare('SELECT count(*) as count FROM orders').get().count;
        const bookings = db.prepare('SELECT count(*) as count FROM bookings').get().count;
        const revenue = db.prepare('SELECT sum(total) as total FROM orders').get().total || 0;

        return { products, services, orders, bookings, revenue };
    } catch (error) {
        console.error('Failed to fetch stats:', error);
        return { products: 0, services: 0, orders: 0, bookings: 0, revenue: 0 };
    }
}

export default async function DashboardPage() {
    const stats = await getStats();

    const cards = [
        { title: 'Total Revenue', value: `$${stats.revenue.toFixed(2)}`, icon: DollarSign, color: 'text-green-400' },
        { title: 'Active Orders', value: stats.orders, icon: ShoppingBag, color: 'text-blue-400' },
        { title: 'Appointments', value: stats.bookings, icon: Calendar, color: 'text-purple-400' },
        { title: 'Products', value: stats.products, icon: Users, color: 'text-yellow-400' }, // Users icon as placeholder
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold font-playfair text-white mb-6">Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, index) => {
                    const Icon = card.icon;
                    return (
                        <div key={index} className="bg-[#1a1a1a] p-6 rounded-lg border border-[#333] shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-gray-400 text-sm font-medium uppercase tracking-wider">{card.title}</span>
                                <div className={`p-2 bg-[#222] rounded-full ${card.color}`}>
                                    <Icon className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="text-3xl font-bold text-white">{card.value}</div>
                            <div className="mt-4 flex items-center text-xs text-green-500">
                                <span className="font-bold">+12%</span>
                                <span className="ml-2 text-gray-500">from last month</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <div className="bg-[#1a1a1a] p-6 rounded-lg border border-[#333]">
                    <h3 className="font-bold text-white mb-4">Recent Bookings</h3>
                    <div className="space-y-4">
                        <div className="text-gray-500 text-center py-8">No recent bookings</div>
                    </div>
                </div>

                <div className="bg-[#1a1a1a] p-6 rounded-lg border border-[#333]">
                    <h3 className="font-bold text-white mb-4">Recent Orders</h3>
                    <div className="space-y-4">
                        <div className="text-gray-500 text-center py-8">No recent orders</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
