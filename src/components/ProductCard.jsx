import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';

export default function ProductCard({ product }) {
    // Placeholder image if specific product image is missing
    const imageSrc = product.image || '/images/placeholder.jpg';

    return (
        <div className="bg-[#1a1a1a] border border-[#333] hover:border-[#d4af37] transition-all duration-300 group rounded-lg overflow-hidden flex flex-col h-full">
            <div className="relative h-64 w-full bg-[#222] flex items-center justify-center overflow-hidden">
                {/* Actual Image if available */}
                <div className="text-gray-500 text-xs">Product Image</div>
                {/* In a real app we would use next/image with a real src */}
                <div className="absolute inset-0 bg-black/40 group-hover:opacity-0 transition-opacity"></div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold font-playfair mb-2 group-hover:text-[#d4af37] transition-colors">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">{product.description}</p>

                <div className="flex justify-between items-center mt-auto">
                    <span className="text-2xl font-bold text-[#d4af37]">${product.price.toFixed(2)}</span>
                    <button className="bg-[#333] hover:bg-[#d4af37] hover:text-black text-white p-3 rounded-full transition-colors">
                        <ShoppingCart className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
