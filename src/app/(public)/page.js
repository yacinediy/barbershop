import Image from 'next/image';
import Link from 'next/link';
import ServiceCard from '@/components/ServiceCard';
import db from '@/lib/db';

async function getServices() {
  try {
    return db.prepare('SELECT * FROM services LIMIT 6').all();
  } catch (error) {
    console.error('Failed to fetch services:', error);
    return [];
  }
}

export default async function Home() {
  const services = await getServices();

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero-bg.png"
          alt="Barbershop Interior"
          fill
          className="object-cover brightness-[0.3]"
          priority
          sizes="100vw"
        />
        <div className="relative z-10 text-center max-w-5xl px-6 animate-fade-in pt-20">
          <h1 className="text-5xl md:text-8xl font-bold font-playfair uppercase tracking-tighter leading-none mb-8 text-white drop-shadow-2xl">
            Master the Art <br /> <span className="text-[#d4af37]">of Grooming</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 font-light mb-12 max-w-2xl mx-auto drop-shadow-md">
            Where tradition meets modern style. Experience premium cuts, shaves, and products in a sanctuary for gentlemen.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <Link href="/book" className="btn btn-primary text-lg px-10 py-4 min-w-[200px]">
              Book Appointment
            </Link>
            <Link href="/services" className="btn btn-outline text-lg px-10 py-4 min-w-[200px] hover:bg-white hover:text-black hover:border-white">
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-[#111]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-white">Our Services</h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Precision cuts, traditional wet shaves, and grooming treatments performed by master barbers.
                We take the time to ensure you leave looking and feeling your best.
              </p>
            </div>
            <Link href="/services" className="text-[#d4af37] text-lg border-b border-[#d4af37] pb-1 hover:text-white hover:border-white transition-all whitespace-nowrap">
              View Full Menu
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* About / Craftsmanship Split */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[700px]">
        <div className="relative min-h-[400px]">
          <Image
            src="/images/tools.png"
            alt="Barber Tools"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="bg-[#141414] p-12 md:p-24 flex flex-col justify-center items-start">
          <span className="text-[#d4af37] font-bold uppercase tracking-widest mb-4 text-sm">Since 2024</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-8 text-white leading-tight">
            Craftsmanship & <br />Tradition
          </h2>
          <p className="text-gray-300 mb-8 leading-relaxed text-lg">
            Founded on the principles of classic barbering, we combine time-honored techniques with modern styling.
            Our barbers are masters of their craft, dedicated to providing an exceptional experience that goes beyond just a haircut.
          </p>
          <ul className="mb-12 space-y-4 text-gray-400">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-[#d4af37] rounded-full"></span>
              Master Barbers with 10+ years experience
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-[#d4af37] rounded-full"></span>
              Complimentary beverage with every service
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-[#d4af37] rounded-full"></span>
              Premium grooming products used exclusively
            </li>
          </ul>
          <Link href="/about" className="btn btn-outline px-8 py-3">
            Read Our Story
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-[#0a0a0a] text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-30"></div>
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <h2 className="text-3xl font-playfair mb-16 text-gray-500 uppercase tracking-widest text-sm font-bold">What Clients Say</h2>
          <blockquote className="text-3xl md:text-5xl font-playfair italic text-white mb-12 leading-tight">
            "The best haircut I've had in years. The attention to detail and atmosphere are unmatched. A true gentleman's retreat."
          </blockquote>
          <cite className="block font-bold text-[#d4af37] not-italic text-lg tracking-widest uppercase">- Michael Reynolds</cite>

          <div className="flex justify-center gap-2 mt-12">
            <span className="w-3 h-3 rounded-full bg-[#d4af37]"></span>
            <span className="w-3 h-3 rounded-full bg-[#333]"></span>
            <span className="w-3 h-3 rounded-full bg-[#333]"></span>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-[#d4af37] text-black text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-playfair font-bold mb-8">Ready for an Upgrade?</h2>
          <p className="text-xl md:text-2xl mb-12 max-w-2xl mx-auto font-medium opacity-90">
            Book your appointment today and experience the difference.
          </p>
          <Link href="/book" className="btn bg-black text-white hover:bg-[#222] hover:text-[#d4af37] text-lg px-12 py-5 shadow-2xl">
            Book Appointment Now
          </Link>
        </div>
      </section>
    </>
  );
}
