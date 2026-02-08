import BookingForm from '@/components/BookingForm';
import db from '@/lib/db';

async function getData() {
    try {
        const services = db.prepare('SELECT * FROM services').all();
        const barbers = db.prepare('SELECT * FROM barbers').all();
        return { services, barbers };
    } catch (error) {
        console.error('Failed to fetch data:', error);
        return { services: [], barbers: [] };
    }
}

export default async function BookPage() {
    const { services, barbers } = await getData();

    return (
        <div className="bg-[#111] min-h-screen pt-12 pb-24">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-8 text-center">Book Your Visit</h1>
                <p className="text-xl text-gray-400 text-center max-w-2xl mx-auto mb-12">
                    Select your preferred service and barber to schedule an appointment.
                </p>

                <BookingForm services={services} barbers={barbers} />
            </div>
        </div>
    );
}
