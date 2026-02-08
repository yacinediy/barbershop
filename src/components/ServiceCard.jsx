import Link from 'next/link';
import { Clock } from 'lucide-react';

export default function ServiceCard({ service }) {
    return (
        <div className="bg-[#1a1a1a] p-8 border border-[#333] hover:border-[#d4af37] transition-all duration-300 group hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold font-playfair group-hover:text-[#d4af37] transition-colors">
                    {service.name}
                </h3>
                <span className="text-2xl font-bold text-[#d4af37]">${service.price}</span>
            </div>

            <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
                <Clock className="w-4 h-4" />
                <span>{service.duration} min</span>
            </div>

            <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                Premium service including consultation, wash, and style.
            </p>

            <Link
                href={`/book?service=${service.id}`}
                className="inline-block text-xs uppercase tracking-widest font-bold border-b border-[#d4af37] pb-1 hover:text-[#d4af37] hover:border-transparent transition-all"
            >
                Book Appointment
            </Link>
        </div>
    );
}
