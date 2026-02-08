import Image from 'next/image';

export default function AboutPage() {
    return (
        <div className="bg-[#111] min-h-screen pt-12 pb-24">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-8 text-center">About Us</h1>
                <p className="text-xl text-gray-400 text-center max-w-2xl mx-auto mb-16">
                    A story of tradition, craftsmanship, and the pursuit of excellence.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
                    <div className="relative aspect-[4/5] bg-[#222]">
                        <Image
                            src="/images/tools.png"
                            alt="Our Heritage"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>
                    <div>
                        <h2 className="text-3xl font-playfair font-bold text-[#d4af37] mb-6">Our Heritage</h2>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            Blade & Gold was founded with a simple mission: to revive the classic barbershop experience for the modern gentleman.
                        </p>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            We believe that a haircut is more than just a service—it's a ritual. From the moment you step into our shop, you are transported to a place where time slows down, and attention to detail is paramount.
                        </p>
                        <p className="text-gray-400 leading-relaxed">
                            Our team of master barbers combines decades of experience with a passion for their craft, ensuring that every cut, shave, and trim is executed to perfection.
                        </p>
                    </div>
                </div>

                <div className="bg-[#1a1a1a] p-12 border border-[#333] text-center">
                    <h2 className="text-3xl font-playfair font-bold text-white mb-8">Meet The Team</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="group">
                                <div className="aspect-square bg-[#222] mb-4 overflow-hidden relative">
                                    <div className="absolute inset-0 flex items-center justify-center text-gray-600">Barber Photo</div>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-1">James "The Blade"</h3>
                                <p className="text-[#d4af37] text-sm uppercase tracking-widest">Master Barber</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
