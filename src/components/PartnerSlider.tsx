import { motion } from 'motion/react';

const partners = [
  { name: 'Vietnam Airlines', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Vietnam_Airlines_logo.svg/1280px-Vietnam_Airlines_logo.svg.png' },
  { name: 'Vietjet Air', logo: 'https://upload.wikimedia.org/wikipedia/vi/thumb/a/a8/VietJet_Air_logo.svg/1200px-VietJet_Air_logo.svg.png' },
  { name: 'Bamboo Airways', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Bamboo_Airways_logo.svg/2560px-Bamboo_Airways_logo.svg.png' },
  { name: 'Qatar Airways', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Qatar_Airways_logo.svg/2560px-Qatar_Airways_logo.svg.png' },
  { name: 'Emirates', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Emirates_logo.svg/1200px-Emirates_logo.svg.png' },
  { name: 'Singapore Airlines', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6b/Singapore_Airlines_Logo_2.svg/1200px-Singapore_Airlines_Logo_2.svg.png' },
];

export default function PartnerSlider() {
  return (
    <section className="py-12 bg-white overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-8">Đối tác hàng không chiến lược</p>
        
        <div className="relative">
          <div className="flex items-center justify-between gap-8 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
            {partners.map((partner, index) => (
              <div key={index} className="h-8 md:h-12 flex items-center justify-center">
                <img 
                  src={partner.logo} 
                  alt={partner.name} 
                  className="h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
