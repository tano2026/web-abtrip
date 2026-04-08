import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, Calendar, Star, MapPin, 
  Users, CheckCircle2, XCircle, 
  ChevronRight, MessageCircle, Clock,
  ShieldCheck, Palmtree, Utensils, Hotel, ArrowRight
} from 'lucide-react';
import { useState, useEffect } from 'react';
import SEO from '../components/SEO';

// Giả lập load dữ liệu Tour (Trong thực tế sẽ import động)
const tourData = {
  'thuy-si-mua-tuyet': {
    id: 'thuy-si-mua-tuyet',
    title: 'Thụy Sĩ: Bản Tình Ca Tuyết Trắng',
    subtitle: 'Bernese Oberland & Glacier Express Experience',
    price: '75.000.000đ',
    originalPrice: '82.000.000đ',
    duration: '9 Ngày 8 Đêm',
    rating: 4.9,
    reviews: 124,
    location: 'Thụy Sĩ',
    groupSize: 'Max 12 khách',
    image: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&q=80&w=1200',
    tags: ['Bán chạy', 'Luxury', 'Visa Schengen'],
    overview: 'Hành trình được thiết kế dành riêng cho những tâm hồn yêu tuyết trắng và sự tĩnh lặng của dãy Alps. Bạn sẽ được trải nghiệm tàu hỏa Glacier Express - "Tàu tốc hành chậm nhất thế giới" qua những cung đường ngoạn mục nhất Thụy Sĩ.',
    highlights: [
      'Chinh phục đỉnh Jungfraujoch - Nóc nhà Châu Âu (3.454m).',
      'Trải nghiệm 8 tiếng trên tàu Glacier Express hạng Excellence.',
      'Nghỉ dưỡng tại resort 5 sao Zermatt với view trực diện núi Matterhorn.',
      'Thưởng thức Fondue phô mai truyền thống tại làng cổ Gruyères.'
    ],
    inclusions: [
      'Vé máy bay khứ hồi hạng phổ thông cao cấp (Upgrade Business giá ưu đãi).',
      'Khách sạn 5* chuẩn Boutique (2 khách/phòng).',
      'Toàn bộ các bữa ăn Michelin & Local Speciality.',
      'Vé tham quan tất cả các điểm trong lịch trình.',
      'Bảo hiểm du lịch quốc tế hạn mức 50.000 USD.'
    ],
    exclusions: [
      'Phí làm Visa Schengen (ABTRIP hỗ trợ xử lý hồ sơ).',
      'Chi phí cá nhân & Tiền Tip cho HDV.',
      'Các dịch vụ ngoài chương trình.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Hà Nội/TP.HCM - Zurich',
        activity: 'Khởi hành từ sân bay Nội Bài/Tân Sơn Nhất. Nghỉ đêm trên máy bay tiêu chuẩn 5 sao.',
        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109c055?auto=format&fit=crop&q=80&w=600'
      },
      {
        day: 2,
        title: 'Zurich - Lucerne',
        activity: 'Khám phá thành phố Zurich, tham quan hồ Lucerne và cầu gỗ Chapel biểu tượng. Ăn tối bên bờ hồ thơ mộng.',
        image: 'https://images.unsplash.com/photo-1514946379532-90281f815889?auto=format&fit=crop&q=80&w=600'
      },
      {
        day: 3,
        title: 'Interlaken - Jungfraujoch',
        activity: 'Lên đỉnh Jungfraujoch bằng tàu hỏa leo núi thế kỷ. Trải nghiệm lâu đài băng và ngắm toàn cảnh dãy Alps.',
        image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80&w=600'
      }
    ]
  }
};

export default function TourDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tour, setTour] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (id && tourData[id as keyof typeof tourData]) {
      setTour(tourData[id as keyof typeof tourData]);
    } else {
      setTour(tourData['thuy-si-mua-tuyet']);
    }
    window.scrollTo(0, 0);
  }, [id]);

  if (!tour) return null;

  const handleZaloRedirect = () => {
    const message = `Xin chào ABTRIP, tôi muốn tư vấn chi tiết về tour: ${tour.title} (${tour.duration})`;
    window.open(`https://zalo.me/0868320320?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <SEO 
        title={`${tour.title} | Tour ABTRIP`}
        description={tour.overview}
      />

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={tour.image} 
            className="w-full h-full object-cover scale-105"
            alt={tour.title}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 via-gray-950/40 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-3xl space-y-8"
          >
            <button 
              onClick={() => navigate('/tours')}
              className="group flex items-center gap-3 text-white/60 hover:text-white transition-colors"
            >
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-all">
                <ArrowLeft className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">Xem tất cả Tour</span>
            </button>

            <div className="space-y-6">
              <div className="flex flex-wrap gap-3">
                {tour.tags.map((tag: string, i: number) => (
                  <span key={i} className="px-5 py-2 bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-xl text-[10px] font-black uppercase tracking-widest">
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase drop-shadow-2xl">
                {tour.title} <br />
                <span className="text-abtrip-orange italic font-serif lowercase text-4xl md:text-6xl">{tour.subtitle}</span>
              </h1>
              
              <div className="flex flex-wrap items-center gap-10 pt-4">
                <div className="flex items-center gap-3 text-white">
                  <Clock className="w-5 h-5 text-abtrip-orange" />
                  <span className="text-[11px] font-black uppercase tracking-widest">{tour.duration}</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <MapPin className="w-5 h-5 text-abtrip-orange" />
                  <span className="text-[11px] font-black uppercase tracking-widest">{tour.location}</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <Users className="w-5 h-5 text-abtrip-orange" />
                  <span className="text-[11px] font-black uppercase tracking-widest">{tour.groupSize}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-8 pt-6">
              <div className="text-white">
                 <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-50 block mb-2">Giá trọn gói</span>
                 <div className="text-4xl font-black text-abtrip-orange">{tour.price}</div>
                 <div className="text-sm font-medium line-through opacity-30">{tour.originalPrice}</div>
              </div>
              <button 
                onClick={handleZaloRedirect}
                className="px-14 py-7 bg-white text-gray-950 font-black rounded-3xl hover:bg-abtrip-orange hover:text-white transition-all shadow-2xl uppercase text-[10px] tracking-widest flex items-center gap-4 group"
              >
                Nhận lịch trình chi tiết <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-12">
            {/* Tab Navigation */}
            <div className="bg-white rounded-[3.5rem] shadow-2xl shadow-blue-950/5 p-4 flex flex-wrap gap-2 border border-blue-50">
              {['overview', 'itinerary', 'inclusions'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-10 py-5 rounded-[2.5rem] text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeTab === tab
                      ? 'bg-abtrip-blue text-white shadow-xl'
                      : 'text-gray-400 hover:bg-gray-50'
                  }`}
                >
                  {tab === 'overview' ? 'Tổng quan' : tab === 'itinerary' ? 'Lịch trình' : 'Dịch vụ & Lưu ý'}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-[4rem] p-12 md:p-20 shadow-2xl shadow-blue-950/5 border border-gray-100">
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-16"
                  >
                    <div className="space-y-8">
                       <h3 className="text-3xl font-black text-abtrip-blue uppercase tracking-tight">Hành trình trải nghiệm</h3>
                       <p className="text-xl text-gray-500 font-medium leading-relaxed italic border-l-4 border-abtrip-orange pl-8">
                         "{tour.overview}"
                       </p>
                    </div>

                    <div className="space-y-10">
                       <h4 className="text-sm font-black text-abtrip-orange uppercase tracking-[.3em]">Điểm nhấn nổi bật</h4>
                       <div className="grid md:grid-cols-2 gap-8">
                          {tour.highlights.map((h: string, i: number) => (
                             <div key={i} className="flex gap-6 items-start p-8 rounded-[2.5rem] bg-gray-50 hover:bg-blue-50 transition-colors group">
                                <div className="w-12 h-12 rounded-2xl bg-white shadow-lg flex items-center justify-center text-abtrip-blue group-hover:bg-abtrip-blue group-hover:text-white transition-all">
                                   <Star className="w-6 h-6 fill-current" />
                                </div>
                                <p className="text-sm font-bold text-gray-700 leading-relaxed uppercase tracking-tight">{h}</p>
                             </div>
                          ))}
                       </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'itinerary' && (
                  <motion.div
                    key="itinerary"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-12"
                  >
                    <h3 className="text-3xl font-black text-abtrip-blue uppercase tracking-tight">Chi tiết từng ngày</h3>
                    <div className="space-y-16">
                      {tour.itinerary.map((item: any, i: number) => (
                        <div key={i} className="relative pl-12 border-l-2 border-dashed border-gray-200">
                          <div className="absolute -left-[1.35rem] top-0 w-10 h-10 rounded-full bg-abtrip-blue border-4 border-white flex items-center justify-center text-white text-[10px] font-black">
                            {item.day}
                          </div>
                          <div className="grid md:grid-cols-2 gap-10 items-center">
                            <div className="space-y-6">
                               <h4 className="text-2xl font-black text-abtrip-blue uppercase tracking-tight">Ngày {item.day}: {item.title}</h4>
                               <p className="text-gray-500 font-medium leading-relaxed">{item.activity}</p>
                            </div>
                            <div className="aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl">
                               <img src={item.image} className="w-full h-full object-cover" alt={`Ngày ${item.day}`} />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'inclusions' && (
                  <motion.div
                    key="inclusions"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="grid md:grid-cols-2 gap-16"
                  >
                    <div className="space-y-10">
                       <h3 className="text-2xl font-black text-emerald-600 uppercase tracking-tight flex items-center gap-4">
                         <CheckCircle2 className="w-8 h-8" /> Bao gồm
                       </h3>
                       <ul className="space-y-6">
                          {tour.inclusions.map((item: string, i: number) => (
                             <li key={i} className="flex gap-4 items-start text-sm font-bold text-gray-600">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                                {item}
                             </li>
                          ))}
                       </ul>
                    </div>
                    <div className="space-y-10">
                       <h3 className="text-2xl font-black text-rose-600 uppercase tracking-tight flex items-center gap-4">
                         <XCircle className="w-8 h-8" /> Không bao gồm
                       </h3>
                       <ul className="space-y-6">
                          {tour.exclusions.map((item: string, i: number) => (
                             <li key={i} className="flex gap-4 items-start text-sm font-bold text-gray-600">
                                <div className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 flex-shrink-0" />
                                {item}
                             </li>
                          ))}
                       </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Sidebar Area */}
          <aside className="lg:col-span-4 space-y-12">
            {/* Booking Card */}
            <div className="bg-gray-950 rounded-[4rem] p-12 text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_100%,rgba(251,146,60,0.1),transparent)]" />
              <div className="relative z-10 space-y-10">
                <ShieldCheck className="w-16 h-16 text-abtrip-orange mx-auto" />
                <div className="space-y-4">
                  <h3 className="text-3xl font-black text-white uppercase tracking-tight">Zero Risk<br/>Booking</h3>
                  <p className="text-white/40 text-sm font-medium">Bạn chưa cần thanh toán ngay. Hãy để chuyên gia của chúng tôi tư vấn kỹ nhất về lộ trình.</p>
                </div>
                <button 
                  onClick={handleZaloRedirect}
                  className="w-full py-7 bg-abtrip-orange text-white font-black rounded-3xl uppercase text-[10px] tracking-widest hover:bg-orange-600 transition-all shadow-2xl shadow-orange-500/20 flex items-center justify-center gap-3"
                >
                  <MessageCircle className="w-5 h-5" /> Chat Tư Vấn qua Zalo
                </button>
                <div className="pt-8 border-t border-white/5 space-y-4">
                   <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">Hỗ trợ nhanh 24/7</p>
                   <div className="text-xl font-black text-white tracking-widest">0868 320 320</div>
                </div>
              </div>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 gap-6">
               {[
                  { icon: Hotel, label: 'Lưu trú', val: 'Khách sạn 5*' },
                  { icon: Utensils, label: 'Ẩm thực', val: 'Local & Michelin' },
                  { icon: Palmtree, label: 'Bảo hiểm', val: 'Xác thực IATA' },
                  { icon: Star, label: 'Ưu đãi', val: 'Business Class' }
               ].map((spec, i) => (
                  <div key={i} className="bg-gray-50 rounded-[2.5rem] p-8 text-center space-y-4 border border-gray-100">
                     <spec.icon className="w-8 h-8 text-abtrip-blue mx-auto" />
                     <div>
                        <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">{spec.label}</div>
                        <div className="text-[10px] font-black text-abtrip-blue uppercase">{spec.val}</div>
                     </div>
                  </div>
               ))}
            </div>

            {/* Quote */}
            <div className="p-12 rounded-[4rem] bg-blue-50 border border-blue-100 italic">
               <p className="text-lg text-abtrip-blue font-serif leading-relaxed">
                 "ABTRIP không chỉ đưa bạn đi du lịch, chúng tôi cùng bạn viết nên những trang ký ức rực rỡ nhất của thanh xuân."
               </p>
               <div className="mt-8 flex items-center gap-4">
                  <div className="w-1 px-4 h-px bg-abtrip-orange" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-abtrip-blue">Đội ngũ ABTRIP</span>
               </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
