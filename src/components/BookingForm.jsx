'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function BookingForm({ services, barbers }) {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        serviceId: '',
        barberId: '',
        date: '',
        time: '',
        customerName: '',
        customerPhone: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        try {
            // In a real app, send to /api/book
            await new Promise(resolve => setTimeout(resolve, 1500));
            alert('Booking Confirmed! (This is a demo)');
            router.push('/');
        } catch (error) {
            console.error(error);
            alert('Failed to book. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);

    return (
        <div className="bg-[#1a1a1a] p-8 md:p-12 rounded-lg border border-[#333] max-w-2xl mx-auto shadow-2xl">
            <div className="flex justify-between mb-8 border-b border-[#333] pb-4">
                {[1, 2, 3].map(i => (
                    <div key={i} className={`flex items-center gap-2 ${step >= i ? 'text-[#d4af37]' : 'text-gray-600'}`}>
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center border ${step >= i ? 'border-[#d4af37] bg-[#d4af37]/10' : 'border-gray-600'}`}>
                            {i}
                        </span>
                        <span className="hidden md:inline text-sm font-bold uppercase tracking-wider">
                            {i === 1 ? 'Service' : i === 2 ? 'Date & Time' : 'Details'}
                        </span>
                    </div>
                ))}
            </div>

            <form onSubmit={handleSubmit}>
                {step === 1 && (
                    <div className="space-y-6 animate-fade-in">
                        <div>
                            <label className="block text-gray-400 mb-2 font-bold uppercase text-xs tracking-widest">Select Service</label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {services.map(service => (
                                    <label
                                        key={service.id}
                                        className={`cursor-pointer border p-4 rounded transition-all hover:border-[#d4af37] ${formData.serviceId == service.id ? 'border-[#d4af37] bg-[#d4af37]/10' : 'border-[#333] bg-[#222]'}`}
                                    >
                                        <input
                                            type="radio"
                                            name="serviceId"
                                            value={service.id}
                                            checked={formData.serviceId == service.id}
                                            onChange={handleChange}
                                            className="hidden"
                                        />
                                        <div className="font-bold text-white mb-1">{service.name}</div>
                                        <div className="text-[#d4af37] text-sm">${service.price} • {service.duration} min</div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-400 mb-2 font-bold uppercase text-xs tracking-widest">Select Barber</label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {barbers.map(barber => (
                                    <label
                                        key={barber.id}
                                        className={`cursor-pointer border p-4 rounded transition-all hover:border-[#d4af37] ${formData.barberId == barber.id ? 'border-[#d4af37] bg-[#d4af37]/10' : 'border-[#333] bg-[#222]'}`}
                                    >
                                        <input
                                            type="radio"
                                            name="barberId"
                                            value={barber.id}
                                            checked={formData.barberId == barber.id}
                                            onChange={handleChange}
                                            className="hidden"
                                        />
                                        <div className="font-bold text-white mb-1">{barber.name}</div>
                                        <div className="text-gray-400 text-sm">{barber.specialty || 'Master Barber'}</div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={nextStep}
                            disabled={!formData.serviceId || !formData.barberId}
                            className="w-full bg-[#d4af37] text-black font-bold py-4 mt-8 hover:bg-[#b5952f] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            Continue
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-6 animate-fade-in">
                        <div>
                            <label className="block text-gray-400 mb-2 font-bold uppercase text-xs tracking-widest">Select Date</label>
                            <input
                                type="date"
                                name="date"
                                required
                                className="w-full bg-[#222] border border-[#333] text-white p-4 rounded focus:border-[#d4af37] focus:outline-none"
                                onChange={handleChange}
                                value={formData.date}
                            />
                        </div>

                        <div>
                            <label className="block text-gray-400 mb-2 font-bold uppercase text-xs tracking-widest">Select Time</label>
                            <select
                                name="time"
                                required
                                className="w-full bg-[#222] border border-[#333] text-white p-4 rounded focus:border-[#d4af37] focus:outline-none"
                                onChange={handleChange}
                                value={formData.time}
                            >
                                <option value="">-- Choose a time --</option>
                                <option value="09:00">09:00 AM</option>
                                <option value="10:00">10:00 AM</option>
                                <option value="11:00">11:00 AM</option>
                                <option value="12:00">12:00 PM</option>
                                <option value="13:00">01:00 PM</option>
                                <option value="14:00">02:00 PM</option>
                                <option value="15:00">03:00 PM</option>
                                <option value="16:00">04:00 PM</option>
                                <option value="17:00">05:00 PM</option>
                            </select>
                        </div>

                        <div className="flex gap-4 mt-8">
                            <button
                                type="button"
                                onClick={prevStep}
                                className="w-1/3 border border-[#333] text-white font-bold py-4 hover:bg-[#333] transition-colors"
                            >
                                Back
                            </button>
                            <button
                                type="button"
                                onClick={nextStep}
                                disabled={!formData.date || !formData.time}
                                className="w-2/3 bg-[#d4af37] text-black font-bold py-4 hover:bg-[#b5952f] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Continue
                            </button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-6 animate-fade-in">
                        <div>
                            <label className="block text-gray-400 mb-2 font-bold uppercase text-xs tracking-widest">Your Name</label>
                            <input
                                type="text"
                                name="customerName"
                                placeholder="John Doe"
                                required
                                className="w-full bg-[#222] border border-[#333] text-white p-4 rounded focus:border-[#d4af37] focus:outline-none"
                                onChange={handleChange}
                                value={formData.customerName}
                            />
                        </div>

                        <div>
                            <label className="block text-gray-400 mb-2 font-bold uppercase text-xs tracking-widest">Phone Number</label>
                            <input
                                type="tel"
                                name="customerPhone"
                                placeholder="(555) 123-4567"
                                required
                                className="w-full bg-[#222] border border-[#333] text-white p-4 rounded focus:border-[#d4af37] focus:outline-none"
                                onChange={handleChange}
                                value={formData.customerPhone}
                            />
                        </div>

                        <div className="bg-[#222] p-6 rounded border border-[#333] mt-8">
                            <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-widest border-b border-[#333] pb-2">Order Summary</h3>
                            <div className="flex justify-between mb-2 text-sm text-gray-400">
                                <span>Service:</span>
                                <span className="text-white">{services.find(s => s.id == formData.serviceId)?.name}</span>
                            </div>
                            <div className="flex justify-between mb-2 text-sm text-gray-400">
                                <span>Barber:</span>
                                <span className="text-white">{barbers.find(b => b.id == formData.barberId)?.name}</span>
                            </div>
                            <div className="flex justify-between mb-2 text-sm text-gray-400">
                                <span>Date & Time:</span>
                                <span className="text-white">{formData.date} at {formData.time}</span>
                            </div>
                            <div className="flex justify-between mt-4 text-lg font-bold text-[#d4af37] border-t border-[#333] pt-2">
                                <span>Total:</span>
                                <span>${services.find(s => s.id == formData.serviceId)?.price}</span>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-8">
                            <button
                                type="button"
                                onClick={prevStep}
                                className="w-1/3 border border-[#333] text-white font-bold py-4 hover:bg-[#333] transition-colors"
                            >
                                Back
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-2/3 bg-[#d4af37] text-black font-bold py-4 hover:bg-[#b5952f] disabled:opacity-50 transition-colors flex justify-center items-center"
                            >
                                {isSubmitting ? (
                                    <span className="animate-spin h-5 w-5 border-2 border-black border-t-transparent rounded-full mr-2"></span>
                                ) : 'Confirm Appointment'}
                            </button>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
}
