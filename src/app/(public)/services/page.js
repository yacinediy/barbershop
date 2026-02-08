import ServiceCard from '@/components/ServiceCard';
import db from '@/lib/db';

async function getAllServices() {
    try {
        return db.prepare('SELECT * FROM services').all();
    } catch (error) {
        console.error('Failed to fetch services:', error);
        return [];
    }
}

export default async function ServicesPage() {
    const services = await getAllServices();

    // Group services by category
    const categories = services.reduce((acc, curr) => {
        const category = curr.category || 'Other';
        acc[category] = [...(acc[category] || []), curr];
        return acc;
    }, {});

    return (
        <div className="bg-[#111] min-h-screen pt-12 pb-24">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-8 text-center">Our Services</h1>
                <p className="text-xl text-gray-400 text-center max-w-2xl mx-auto mb-16">
                    Premium grooming services tailored to your style. Select a category below to explore.
                </p>

                {Object.entries(categories).map(([category, items]) => (
                    <div key={category} className="mb-16">
                        <div className="flex items-center gap-4 mb-8">
                            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-[#d4af37]">{category}</h2>
                            <div className="h-px bg-[#333] flex-grow"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {items.map(service => (
                                <ServiceCard key={service.id} service={service} />
                            ))}
                        </div>
                    </div>
                ))}

                {services.length === 0 && (
                    <p className="text-center text-gray-500">No services available properly.</p>
                )}
            </div>
        </div>
    );
}
