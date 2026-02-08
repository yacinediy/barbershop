import ProductCard from '@/components/ProductCard';
import db from '@/lib/db';

async function getAllProducts() {
    try {
        return db.prepare('SELECT * FROM products').all();
    } catch (error) {
        console.error('Failed to fetch services:', error);
        return [];
    }
}

export default async function ShopPage() {
    const products = await getAllProducts();

    return (
        <div className="bg-[#111] min-h-screen pt-12 pb-24">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-8 text-center">Grooming Products</h1>
                <p className="text-xl text-gray-400 text-center max-w-2xl mx-auto mb-16">
                    Maintain your look with our premium collection of hair, beard, and skin products.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}

                    {products.length === 0 && (
                        <div className="col-span-4 text-center text-gray-500 py-12">
                            <p>No products available at the moment.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
