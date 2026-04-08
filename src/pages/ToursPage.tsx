import { motion, AnimatePresence } from 'motion/react';
import { 
  Map, Star, ArrowRight, Calendar, Users, 
  Compass, Mountain, Palmtree, Ticket, 
  ShieldCheck, Sparkles, Navigation,
  Quote, CheckCircle2, ChevronRight,
  Plane, Hotel, Utensils, Camera
} from 'lucide-react';
import { useState } from 'react';
import SEO from '../components/SEO';
import { useNavigate } from 'react-router-dom';

const tours = [
  {
    id: 'thuy-si-mua-tuyet',
    title: 'Thụy Sĩ: Bản Tình Ca Tuyết Trắng',
    price: '75.000.000đ',
    duration: '9 Ngày 8 Đêm',
    rating: 4.9,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80&w=800',
    tag: 'Bán chạy',
    category: 'Châu Âu',
    desc: 'Trải nghiệm tàu hỏa Glacier Express xuyên qua dãy Alps và chinh phục đỉnh Jungfraujoch - Nóc nhà Châu Âu.',
    highlights: ['Tàu hỏa Panorama', 'Đỉnh Jungfraujoch', 'Làng cổ Zermatt']
  },
  {
    id: 'tokyo-shirakawago',
    title: 'Nhật Bản: Cổ Tích Shirakawago',
    price: '32.000.000đ',
    duration: '6 Ngày 5 Đêm',
    rating: 4.8,
    reviews: 86,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800',
    tag: 'Mới',
    category: 'Châu Á',
    desc: 'Khám phá làng cổ di sản thế giới Shirakawago, trải nghiệm tắm Onsen và thưởng thức bò Hida thượng hạng.',
    highlights: ['Làng cổ Shirakawago', 'Tắm Onsen Kyoto', 'Núi Phú Sĩ']
  },
  {
    id: 'paris-rome-nices',
    title: 'Liên Tuyến Pháp - Ý - Thụy Sĩ',
    price: '68.000.000đ',
    duration: '10 Ngày 9 Đêm',
    rating: 5.0,
    reviews: 52,
    image: 'https://images.unsplash.com/photo-1502602898657-3e917247a183?auto=format&fit=crop&q=80&w=800',
    tag: 'Luxury',
    category: 'Châu Âu',
    desc: 'Hành trình di sản từ tháp Eiffel hoa lệ đến đấu trường La Mã hùng vĩ và những ngôi làng bên hồ Como.',
    highlights: ['Tháp Eiffel VIP', 'Đấu trường La Mã', 'Hồ Como Thụy Sĩ']
  },
  {
    id: 'bali-luxury-resort',
    title: 'Bali: Thiên Đường Nghỉ Dưỡng',
    price: '12.500.000đ',
    duration: '4 Ngày 3 Đêm',
    rating: 4.7,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800',
    tag: 'Giá tốt',
    category: 'Đông Nam Á',
    desc: 'Trải nghiệm Resort 5 sao tại Ubud, thưởng thức trà chiều tầng mây và ngắm hoàng hôn trên biển Tanah Lot.',
    highlights: ['Resort Ubud 5*', 'Đền Tanah Lot', 'Bali Swing']
  }
];

const testimonials = [
  {
    name: 'Chị Mai Anh',
    role: 'Khách hàng Private Tour',
    content: 'Chuyến đi Thụy Sĩ vừa rồi thực sự tuyệt vời. Mọi lịch trình từ vé máy bay đến khách sạn đều được ABTRIP chuẩn bị rất chu đáo. Đặc biệt là các điểm check-in ít người biết do Vân Anh gợi ý.',
    avatar: 'https://i.pravatar.cc/100?img=32'
  },
  {
    name: 'Anh Hoàng Nam',
    role: 'CEO - Chuyến đi MICE',
    content: 'Chúng tôi đã làm việc với nhiều đơn vị nhưng sự tận tâm của đội ngũ ABTRIP là khác biệt. Quy trình làm việc chuyên nghiệp, xử lý tình huống phát sinh cực nhanh.',
    avatar: 'https://i.pravatar.cc/100?img=12'
  }
];

export default function ToursPage() {
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const navigate = useNavigate();

  const categories = ['Tất cả', 'Châu Âu', 'Châu Á', 'Đông Nam Á', 'Private Tour'];

  const filteredTours = activeCategory === 'Tất cả' 
    ? tours 
    : tours.filter(t => t.category === activeCategory);

  const handleZaloRedirect = (tourName?: string) => {
    const message = tourName ? `Xin chào ABTRIP, tôi muốn tư vấn về tour: ${tourName}` : '';
    window.open(`https://zalo.me/0868320320?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <SEO 
        title="Tour & Trải Nghiệm | Boutique Travel by ABTRIP"
        description="Khám phá bộ sưu tập tour du lịch cao cấp, được thiết kế riêng biệt cho hành trình của bạn. Tận hưởng chuẩn mực du lịch 5 sao cùng đội ngũ ABTRIP."
      />

      {/* Cinematic Hero */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1600" 
             className="w-full h-full object-cover scale-105"
             alt="Luxury Travel Experience"
           />
           <div className="absolute inset-0 bg-gradient-to-b from-gray-950/40 via-gray-950/20 to-white" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             className="space-y-10 max-w-4xl"
           >
              <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/10 backdrop-blur-3xl rounded-full border border-white/20 shadow-2xl">
                <Sparkles className="w-5 h-5 text-abtrip-orange" />
                <span className="text-[10px] font-black text-white uppercase tracking-[0.4em]">Boutique Collection 2026</span>
              </div>
              <h1 className="text-7xl md:text-9xl font-black text-white leading-[0.8] tracking-tighter uppercase drop-shadow-2xl">
                 Kiến tạo <br /><span className="text-abtrip-orange italic font-serif lowercase">kỷ niệm.</span>
              </h1>
              <p className="text-xl text-white/80 font-medium max-w-2xl drop-shadow-lg leading-relaxed">
                Chúng tôi không chỉ bán tour. Chúng tôi kể câu chuyện về những vùng đất mới qua góc nhìn của những chuyên gia tận tâm nhất.
              </p>
              <div className="flex items-center gap-8 pt-6">
                 <button onClick={() => handleZaloRedirect()} className="px-14 py-7 bg-white text-gray-950 font-black rounded-3xl hover:bg-abtrip-orange hover:text-white transition-all shadow-2xl uppercase text-[10px] tracking-widest flex items-center gap-4 group">
                    Bắt đầu hành trình <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition-transform" />
                 </button>
              </div>
           </motion.div>
        </div>
      </section>

      {/* Boutique Collection & Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
         <div className="bg-white rounded-[4rem] shadow-[0_32px_64px_-20px_rgba(0,0,0,0.15)] p-8 md:p-20 border border-gray-100">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
               <div className="space-y-6">
                  <h2 className="text-sm font-black text-abtrip-orange uppercase tracking-[0.3em]">Our Selection</h2>
                  <h3 className="text-5xl font-black text-abtrip-blue uppercase tracking-tighter leading-[0.9]">Tour <br /><span className="italic font-serif text-abtrip-orange lowercase">Nổi bật.</span></h3>
               </div>
               {/* Filter Bar */}
               <div className="flex flex-wrap items-center gap-4">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                        activeCategory === cat
                          ? 'bg-abtrip-blue text-white shadow-xl shadow-blue-900/20 scale-105'
                          : 'bg-gray-50 text-gray-400 hover:bg-white hover:text-abtrip-blue hover:shadow-lg'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
               </div>
            </div>

            {/* Tour Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
               <AnimatePresence mode="popLayout">
                  {filteredTours.map((tour, i) => (
                    <motion.div
                      key={tour.id}
                      layout
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: i * 0.1 }}
                      className="group relative flex flex-col cursor-pointer"
                      onClick={() => navigate(`/tour/${tour.id}`)}
                    >
                       <div className="relative aspect-[4/5] md:aspect-[16/10] overflow-hidden rounded-[3.5rem] mb-10 shadow-2xl shadow-blue-950/10 group-hover:shadow-blue-950/25 transition-all duration-700">
                          <img 
                            src={tour.image} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]"
                            alt={tour.title}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/10 to-transparent opacity-80" />
                          
                          <div className="absolute top-10 left-10 flex flex-col gap-3">
                             <span className="px-5 py-2.5 bg-white backdrop-blur-xl rounded-2xl text-[10px] font-black text-abtrip-blue uppercase tracking-widest border border-white/50 shadow-2xl w-fit">
                                {tour.tag}
                             </span>
                          </div>

                          <div className="absolute bottom-12 left-12 right-12 flex items-end justify-between text-white">
                             <div className="space-y-4">
                                <div className="flex items-center gap-3 text-white/60">
                                   <Calendar className="w-4 h-4" />
                                   <span className="text-[11px] font-black uppercase tracking-widest">{tour.duration}</span>
                                </div>
                                <h3 className="text-4xl font-black tracking-tight leading-[1] max-w-sm group-hover:text-abtrip-orange transition-colors">{tour.title}</h3>
                             </div>
                             <div className="text-right">
                                <span className="text-[10px] font-black uppercase tracking-widest opacity-50 block mb-2">Trọn gói</span>
                                <div className="text-3xl font-black text-abtrip-orange">{tour.price}</div>
                             </div>
                          </div>
                       </div>

                       <div className="px-8 space-y-8">
                          <p className="text-gray-500 font-medium leading-relaxed text-lg italic">
                             "{tour.desc}"
                          </p>
                          
                          <div className="flex flex-wrap gap-4">
                             {tour.highlights.map((h, idx) => (
                                <div key={idx} className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-xl">
                                   <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                   <span className="text-[10px] font-black text-abtrip-blue uppercase tracking-widest">{h}</span>
                                </div>
                             ))}
                          </div>

                          <div className="pt-8 border-t border-gray-100 flex items-center justify-between">
                             <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-abtrip-blue">
                                   <Star className="w-5 h-5 fill-abtrip-blue" />
                                </div>
                                <div>
                                   <div className="text-sm font-black text-abtrip-blue">{tour.rating} Score</div>
                                   <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{tour.reviews} Reviews</div>
                                </div>
                             </div>
                             <button className="flex items-center gap-3 text-[11px] font-black text-abtrip-blue uppercase tracking-widest group-hover:gap-6 transition-all">
                                Chi tiết lịch trình <ChevronRight className="w-5 h-5 text-abtrip-orange" />
                             </button>
                          </div>
                       </div>
                    </motion.div>
                  ))}
               </AnimatePresence>
            </div>
         </div>
      </section>

      {/* Experience Inclusions */}
      <section className="py-32 bg-gray-50 mt-32">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
               <h2 className="text-sm font-black text-abtrip-orange uppercase tracking-[0.3em]">The ABTRIP Standard</h2>
               <h3 className="text-5xl font-black text-abtrip-blue uppercase tracking-tighter">Đặc quyền <br /><span className="italic font-serif text-abtrip-orange lowercase">tận tâm.</span></h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
               {[
                  { icon: Plane, label: 'Vé máy bay GDS', sub: 'Hạng thương gia/phổ thông cao cấp' },
                  { icon: Hotel, label: 'Lưu trú 5*', sub: 'Hệ thống đối tác Resort thượng lưu' },
                  { icon: Utensils, label: 'Ẩm thực VIP', sub: 'Trải nghiệm Michelin & Địa phương' },
                  { icon: Camera, label: 'Travel Artist', sub: 'Hỗ trợ lưu giữ khoảnh khắc đẹp' }
               ].map((item, i) => (
                  <div key={i} className="text-center space-y-6">
                     <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto shadow-xl text-abtrip-blue">
                        <item.icon className="w-10 h-10" />
                     </div>
                     <div className="space-y-2">
                        <h4 className="text-lg font-black text-abtrip-blue uppercase tracking-tighter">{item.label}</h4>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest px-4">{item.sub}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Testimonials / Social Proof */}
      <section className="py-40 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-20 items-center">
               <div className="lg:col-span-4 space-y-8">
                  <Quote className="w-16 h-16 text-abtrip-orange/20" />
                  <h3 className="text-5xl font-black text-abtrip-blue uppercase tracking-tighter leading-[0.9]">Khách hàng <br /><span className="italic font-serif text-abtrip-orange lowercase">nói gì.</span></h3>
                  <p className="text-lg text-gray-500 font-medium italic">"Sự tin tưởng của quý khách là tài sản lớn nhất mà ABTRIP luôn trân quý và nỗ lực bảo vệ qua mỗi hành trình."</p>
               </div>
               <div className="lg:col-span-8 grid md:grid-cols-2 gap-8">
                  {testimonials.map((t, i) => (
                     <div key={i} className="p-12 rounded-[3.5rem] bg-gray-50 border border-gray-100 flex flex-col justify-between space-y-10 group hover:bg-abtrip-blue transition-all duration-500">
                        <p className="text-xl font-medium text-gray-600 leading-relaxed italic group-hover:text-blue-50">"{t.content}"</p>
                        <div className="flex items-center gap-6">
                           <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-2xl object-cover shadow-xl" />
                           <div>
                              <h4 className="text-lg font-black text-abtrip-blue uppercase tracking-tight group-hover:text-white">{t.name}</h4>
                              <p className="text-[10px] font-black text-abtrip-orange uppercase tracking-widest">{t.role}</p>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* Tailor Made CTA */}
      <section className="px-4">
         <div className="max-w-7xl mx-auto bg-gray-950 rounded-[5rem] p-12 md:p-32 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_100%,rgba(59,130,246,0.1),transparent)]" />
            <div className="relative z-10 max-w-4xl mx-auto space-y-12">
               <div className="w-16 h-px bg-abtrip-orange mx-auto" />
               <h2 className="text-6xl md:text-8xl font-black text-white leading-[0.85] tracking-tighter uppercase">
                  Mỗi chuyến đi là <br /><span className="text-abtrip-orange italic font-serif lowercase">một tác phẩm.</span>
               </h2>
               <p className="text-xl text-white/40 font-medium leading-relaxed max-w-2xl mx-auto">
                  Hãy để các chuyên gia của chúng tôi phác thảo nên chuyến đi mơ ước của bạn. Private Tour, VIP Service và hơn thế nữa.
               </p>
               <div className="flex flex-wrap justify-center gap-10">
                  <button onClick={() => handleZaloRedirect()} className="px-16 py-8 bg-abtrip-orange text-white font-black rounded-3xl hover:bg-orange-600 transition-all shadow-2xl shadow-orange-500/30 uppercase text-xs tracking-[0.2em] flex items-center gap-4">
                     Tư vấn Private Tour <ArrowRight className="w-6 h-6" />
                  </button>
                  <button className="px-16 py-8 bg-white/5 backdrop-blur-xl border border-white/10 text-white font-black rounded-3xl hover:bg-white/10 transition-all uppercase text-xs tracking-[0.2em]">
                     Xem Brochure 2026
                  </button>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
