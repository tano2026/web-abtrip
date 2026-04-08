import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, Globe, ShieldCheck, Zap, HeartHandshake, TrendingUp, Sparkles, Navigation } from 'lucide-react';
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
        title="ABTRIP | Hệ sinh thái Hàng không & Di trú chuyên nghiệp"
        description="Chào mừng bạn đến với ABTRIP - Cửa ngõ an toàn cho mọi hành trình toàn cầu. Đặt vé máy bay, tư vấn Visa và eSIM quốc tế với triết lý Zero Risk."
      />
      
      {/* Cinematic Hero Section */}
      <Hero />
      
      {/* Search Hub - The heart of conversion */}
      <HeroSearch />
      
      {/* Trust & Partners */}
      <PartnerTrust />

      {/* Popular Destinations - Magazine Style */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-3xl">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: -0 }}
                className="inline-flex items-center gap-3 px-4 py-1.5 bg-orange-50 rounded-full mb-6 border border-orange-100"
              >
                <TrendingUp className="w-4 h-4 text-abtrip-orange" />
                <span className="text-[10px] font-black text-abtrip-orange uppercase tracking-[0.2em]">Xu hướng du lịch 2026</span>
              </motion.div>
              <h2 className="text-5xl md:text-7xl font-black text-abtrip-blue leading-[0.85] tracking-tighter uppercase">
                 Điểm đến <br /><span className="text-abtrip-orange italic font-serif lowercase">được yêu thích nhất.</span>
              </h2>
            </div>
            <p className="text-lg text-gray-500 font-medium max-w-sm mb-4 border-l-4 border-abtrip-blue pl-6 hidden lg:block">
              "Khám phá thế giới qua lăng kính của những chuyên gia tận tâm nhất tại ABTRIP."
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {destinations.map((dest, i) => (
              <motion.div 
                key={dest.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="group relative flex flex-col cursor-pointer"
                onClick={() => navigate(`/destination/${dest.id}`)}
              >
                <div className="relative aspect-[3/4] w-full rounded-[3rem] overflow-hidden mb-8 shadow-2xl shadow-blue-900/5 group-hover:shadow-blue-900/20 transition-all duration-700">
                  <img 
                    src={dest.image} 
                    alt={dest.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {/* Floating Specs */}
                  <div className="absolute top-6 left-6 flex flex-col gap-2">
                    <span className="px-4 py-1.5 bg-white/95 backdrop-blur-md rounded-xl text-[9px] font-black text-abtrip-blue uppercase tracking-widest border border-white/50 shadow-sm w-fit">
                      {dest.tag}
                    </span>
                  </div>
                  
                  <div className="absolute top-6 right-6">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-black/30 backdrop-blur-md rounded-xl text-white text-[10px] font-black border border-white/10">
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      {dest.rating}
                    </div>
                  </div>

                  <div className="absolute bottom-8 left-8 right-8 text-white">
                     <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50 mb-2 block">Chỉ từ</span>
                     <div className="text-2xl font-black">{dest.price}</div>
                  </div>
                </div>
                
                <div className="px-4 flex items-center justify-between group">
                  <h4 className="text-2xl font-black text-abtrip-blue group-hover:text-abtrip-orange transition-colors tracking-tight">{dest.name}</h4>
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-abtrip-orange group-hover:text-white transition-all">
                     <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hot Trend Section - Redesigned as an Experience Highlight */}
      <section className="bg-gray-50 py-32 rounded-[5rem] mx-4 overflow-hidden relative">
         <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-100/30 to-transparent opacity-50" />
         <HotTrendSection />
      </section>
      
      {/* Value Props - Refined with Glassmorphism and Icons */}
      <ValueProps />

      {/* Premium Statistics - New Impact Section */}
      <section className="py-24 bg-abtrip-blue overflow-hidden relative">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(251,146,60,0.1),transparent)]" />
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24">
               {[
                 { label: "Khách hàng hài lòng", value: "15,000+", icon: HeartHandshake },
                 { label: "Hơn 180 Quốc gia", value: "eSIM Pro", icon: Globe },
                 { label: "Bảo mật hệ thống", value: "IATA/GDS", icon: ShieldCheck },
                 { label: "Hỗ trợ mỗi giây", value: "24/7/365", icon: Zap }
               ].map((stat, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.1 }}
                   className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4"
                 >
                    <div className="w-16 h-16 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center text-abtrip-orange group-hover:scale-110 transition-all">
                       <stat.icon className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                       <div className="text-4xl font-black text-white tracking-tighter">{stat.value}</div>
                       <div className="text-[10px] font-black text-blue-200/50 uppercase tracking-widest">{stat.label}</div>
                    </div>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* The Human Heart of ABTRIP */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-blue-50 rounded-full border border-blue-100">
                <Navigation className="w-4 h-4 text-abtrip-blue" />
                <span className="text-[10px] font-black text-abtrip-blue uppercase tracking-[0.2em]">Đội ngũ cố vấn tận tâm</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-abtrip-blue tracking-tighter uppercase leading-[0.9]">
                 Những người kiến tạo <br /> <span className="text-abtrip-orange italic font-serif lowercase">hành trình của bạn.</span>
              </h2>
              <p className="text-lg text-gray-500 font-medium leading-relaxed">
                 Đằng sau mỗi vé máy bay được xuất ra, mỗi hồ sơ Visa thành công là một đội ngũ chuyên gia làm việc không ngừng nghỉ để đảm bảo rủi ro bằng 0.
              </p>
           </div>
           <ExpertCards />
        </div>
      </section>

      {/* Dynamic CTA Hub */}
      <section className="pb-32 px-4">
        <div className="max-w-7xl mx-auto relative group">
          <div className="absolute inset-0 bg-abtrip-blue rounded-[5rem] overflow-hidden -rotate-1 group-hover:rotate-0 transition-transform duration-1000 shadow-2xl shadow-blue-900/40">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(251,146,60,0.2),transparent)]" />
          </div>
          
          <div className="relative z-10 p-12 md:p-24 flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="max-w-2xl text-center lg:text-left space-y-10">
              <div className="w-12 h-px bg-abtrip-orange mx-auto lg:mx-0" />
              <h3 className="text-4xl md:text-7xl font-black text-white leading-[0.85] tracking-tighter uppercase">
                Khám phá thế giới <br /> theo cách <span className="text-abtrip-orange italic font-serif lowercase">thông minh nhất.</span>
              </h3>
              <p className="text-xl text-blue-100/60 font-medium leading-relaxed">
                Tham gia cùng 15,000+ hành khách đã tin chọn ABTRIP để tận hưởng những hành trình an toàn, đẳng cấp và tối ưu tuyệt đối.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4">
                <button onClick={() => navigate('/visa')} className="px-12 py-6 bg-abtrip-orange hover:bg-orange-600 text-white font-black rounded-[2rem] transition-all shadow-2xl shadow-orange-500/30 uppercase text-xs tracking-widest flex items-center gap-3 group">
                  Bắt đầu ngay <Sparkles className="w-5 h-5 group-hover:scale-125 transition-transform" />
                </button>
                <button onClick={() => navigate('/contact')} className="px-12 py-6 bg-white/5 backdrop-blur-xl hover:bg-white/10 text-white font-black rounded-[2rem] transition-all border border-white/10 uppercase text-xs tracking-widest">
                  Liên hệ chuyên gia
                </button>
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="relative w-full max-w-md"
            >
              <div className="absolute inset-0 bg-orange-500 rounded-full blur-[120px] opacity-20 animate-pulse" />
              <div className="aspect-[4/5] rounded-[4rem] overflow-hidden border-8 border-white/10 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&q=80&w=800" 
                  alt="Premium Traveler" 
                  className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
