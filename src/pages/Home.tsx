import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';
import Hero from '../components/Hero';
import HeroSearch from '../components/HeroSearch';
import PartnerTrust from '../components/PartnerTrust';
import HotTrendSection from '../components/HotTrendSection';
import ValueProps from '../components/ValueProps';
import ExpertCards from '../components/ExpertCards';
import SEO from '../components/SEO';
import { destinations } from '../data/destinations';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <SEO 
        title="Trang chủ | Hệ sinh thái Hàng không & Di trú chuyên nghiệp"
        description="Chào mừng bạn đến với ABTRIP - Cửa ngõ an toàn cho mọi hành trình toàn cầu. Đặt vé máy bay, tư vấn Visa và eSIM quốc tế."
      />
      <Hero />
      <HeroSearch />
      
      {/* New Professional Trust Section */}
      <PartnerTrust />

      {/* Popular Destinations Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-abtrip-orange uppercase tracking-[0.2em] mb-4">Hành trình mơ ước</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                Điểm đến <span className="italic font-sans">phổ biến</span> nhất
              </h3>
              <p className="mt-4 text-lg text-gray-500">
                Những chặng bay được khách hàng abtrip lựa chọn nhiều nhất trong mùa du lịch này.
              </p>
            </div>
            <button className="group flex items-center gap-2 text-abtrip-blue font-bold hover:text-abtrip-orange transition-colors">
              Xem tất cả chặng bay <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {destinations.map((dest, i) => (
              <motion.div 
                key={dest.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative flex flex-col cursor-pointer"
                onClick={() => navigate(`/destination/${dest.id}`)}
              >
                <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden mb-6">
                  <img 
                    src={dest.image} 
                    alt={dest.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold text-gray-900 uppercase tracking-wider">
                      {dest.tag}
                    </span>
                  </div>
                  
                  <div className="absolute top-4 right-4">
                    <div className="flex items-center gap-1 px-2 py-1 bg-black/30 backdrop-blur-sm rounded-lg text-white text-xs font-bold">
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      {dest.rating}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col">
                  <h4 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-abtrip-blue transition-colors">{dest.name}</h4>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm text-gray-400">Giá vé từ</span>
                    <span className="text-lg font-bold text-abtrip-orange">{dest.price}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <HotTrendSection />
      
      {/* Value Proposition Section */}
      <ValueProps />

      {/* Expert Personas - The Human Heart of ABTRIP */}
      <ExpertCards />

      {/* CTA Section */}
      <section className="py-24 bg-abtrip-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/5 backdrop-blur-xl rounded-[40px] p-8 md:p-16 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Bạn đã sẵn sàng cho <br /> hành trình tiếp theo?
              </h3>
              <p className="text-blue-100 text-lg mb-8 opacity-80">
                Hãy để các chuyên gia của abtrip đồng hành cùng bạn từ khâu tư vấn, đặt vé cho đến khi kết thúc chuyến đi.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <button className="px-8 py-4 bg-abtrip-orange hover:bg-orange-600 text-white font-bold rounded-2xl transition-all shadow-lg shadow-orange-900/20">
                  Đặt vé ngay
                </button>
                <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl transition-all border border-white/10">
                  Tư vấn Visa
                </button>
              </div>
            </div>
            
            <div className="relative w-full max-w-sm aspect-square">
              <div className="absolute inset-0 bg-gradient-to-tr from-abtrip-orange to-orange-400 rounded-full blur-3xl opacity-20 animate-pulse" />
              <img 
                src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&q=80&w=600" 
                alt="Traveler" 
                className="w-full h-full object-cover rounded-[40px] shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
