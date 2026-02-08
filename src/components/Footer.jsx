import Link from 'next/link';
import { Facebook, Twitter, Instagram, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#111] text-[#777] pt-16 pb-8 border-t border-[#333]">
            <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-12">
                {/* Brand */}
                <div>
                    <h3 className="font-playfair text-[#d4af37] text-xl font-bold uppercase tracking-widest mb-6">
                        Blade & Gold
                    </h3>
                    <p className="text-sm leading-relaxed mb-6 max-w-xs">
                        A sanctuary for the modern gentleman. Precision cuts, hot towel shaves, and premium grooming products.
                    </p>
                    <div className="flex gap-4">
                        <Link href="#" className="p-2 bg-[#222] rounded-full hover:bg-[#d4af37] hover:text-black transition-colors">
                            <Facebook className="w-5 h-5" />
                        </Link>
                        <Link href="#" className="p-2 bg-[#222] rounded-full hover:bg-[#d4af37] hover:text-black transition-colors">
                            <Twitter className="w-5 h-5" />
                        </Link>
                        <Link href="#" className="p-2 bg-[#222] rounded-full hover:bg-[#d4af37] hover:text-black transition-colors">
                            <Instagram className="w-5 h-5" />
                        </Link>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="font-playfair text-white text-lg font-bold mb-6">Quick Links</h4>
                    <ul className="space-y-3 text-sm">
                        <li><Link href="/" className="hover:text-[#d4af37] transition-colors">Home</Link></li>
                        <li><Link href="/services" className="hover:text-[#d4af37] transition-colors">Our Services</Link></li>
                        <li><Link href="/shop" className="hover:text-[#d4af37] transition-colors">Shop Products</Link></li>
                        <li><Link href="/book" className="hover:text-[#d4af37] transition-colors">Book Appointment</Link></li>
                        <li><Link href="/admin" className="hover:text-[#d4af37] transition-colors">Admin Login</Link></li>
                    </ul>
                </div>

                {/* Opening Hours */}
                <div>
                    <h4 className="font-playfair text-white text-lg font-bold mb-6">Opening Hours</h4>
                    <ul className="space-y-3 text-sm">
                        <li className="flex justify-between">
                            <span>Monday - Friday</span>
                            <span className="text-[#d4af37]">9:00 AM - 8:00 PM</span>
                        </li>
                        <li className="flex justify-between">
                            <span>Saturday</span>
                            <span className="text-[#d4af37]">10:00 AM - 6:00 PM</span>
                        </li>
                        <li className="flex justify-between">
                            <span>Sunday</span>
                            <span className="text-red-500">Closed</span>
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="font-playfair text-white text-lg font-bold mb-6">Contact Us</h4>
                    <ul className="space-y-4 text-sm">
                        <li className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-[#d4af37] mt-0.5" />
                            <span>123 Gentleman's Row,<br />New York, NY 10012</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-[#d4af37]" />
                            <span>+1 (555) 123-4567</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-[#d4af37]" />
                            <span>bookings@bladegold.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-[#222] mt-16 pt-8 text-center text-xs text-[#555]">
                <p>&copy; {new Date().getFullYear()} Blade & Gold Barbershop. All rights reserved.</p>
            </div>
        </footer>
    );
}
