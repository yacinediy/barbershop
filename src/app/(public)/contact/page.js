import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="bg-[#111] min-h-screen pt-12 pb-24">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-8 text-center">Contact Us</h1>
                <p className="text-xl text-gray-400 text-center max-w-2xl mx-auto mb-16">
                    Ready for a fresh cut? Visit us or get in touch regarding appointments, services, or products.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <div className="bg-[#1a1a1a] p-8 border border-[#333] rounded-lg">
                        <h2 className="text-2xl font-playfair text-[#d4af37] mb-8">Get In Touch</h2>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-[#d4af37] mt-1" />
                                <div>
                                    <h3 className="text-white font-bold mb-1">Our Location</h3>
                                    <p className="text-gray-400">123 Gentleman's Row<br />New York, NY 10012</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-[#d4af37] mt-1" />
                                <div>
                                    <h3 className="text-white font-bold mb-1">Phone</h3>
                                    <p className="text-gray-400">+1 (555) 123-4567</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Mail className="w-6 h-6 text-[#d4af37] mt-1" />
                                <div>
                                    <h3 className="text-white font-bold mb-1">Email</h3>
                                    <p className="text-gray-400">bookings@bladegold.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Clock className="w-6 h-6 text-[#d4af37] mt-1" />
                                <div>
                                    <h3 className="text-white font-bold mb-1">Hours</h3>
                                    <p className="text-gray-400">Mon - Fri: 9am - 8pm</p>
                                    <p className="text-gray-400">Saturday: 10am - 6pm</p>
                                    <p className="text-red-400">Sunday: Closed</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="bg-[#1a1a1a] p-2 border border-[#333] rounded-lg min-h-[400px] relative">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1647907572702!5m2!1sen!2s"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
}
