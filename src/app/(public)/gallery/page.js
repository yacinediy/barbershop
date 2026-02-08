export default function GalleryPage() {
    const images = [
        { src: '/images/gallery1.jpg', alt: 'Haircut Style 1' },
        { src: '/images/gallery2.jpg', alt: 'Beard Trim' },
        { src: '/images/gallery3.jpg', alt: 'Shop Interior' },
        { src: '/images/gallery4.jpg', alt: 'Barber Working' },
        { src: '/images/gallery5.jpg', alt: 'Product Collection' },
        { src: '/images/gallery6.jpg', alt: 'Customer Smile' },
    ];

    return (
        <div className="bg-[#111] min-h-screen pt-12 pb-24">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-8 text-center">Gallery</h1>
                <p className="text-xl text-gray-400 text-center max-w-2xl mx-auto mb-16">
                    A glimpse into the daily life at Blade & Gold.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {images.map((img, index) => (
                        <div key={index} className="relative aspect-square bg-[#222] overflow-hidden group">
                            <div className="absolute inset-0 flex items-center justify-center text-gray-600">
                                Image Placeholder
                            </div>
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-white font-playfair italic">{img.alt}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
