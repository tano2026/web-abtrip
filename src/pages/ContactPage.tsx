import { motion } from 'motion/react';
import { 
  Phone, Mail, MapPin, 
  MessageSquare, Clock, Globe,
  ArrowRight, Landmark, Building2,
  CalendarCheck2, Send, HelpCircle
} from 'lucide-react';
import SEO from '../components/SEO';

const locations = [
  {
    title: 'Văn phòng Long Biên (Trụ sở)',
    address: 'Số 6 ngõ 113, đường Ngọc Thụy, Tổ 1, Long Biên, Hà Nội',
    phone: '0868.320.320',
    email: 'info@abtrip.vn',
    hours: 'Thứ 2 - Thứ 7: 08:30 - 18:00',
    icon: Building2
  },
  {
    title: 'Văn phòng Sân bay Nội Bài',
    address: 'Nhà ga T1 & T2, Sân bay Quốc tế Nội Bài, Hà Nội',
    phone: '0868.320.320',
    email: 'support@abtrip.vn',
    hours: '24/7 (Hỗ trợ trực tiếp khách hàng)',
    icon: Landmark
  }
];

export default function ContactPage() {
  const handleZaloRedirect = () => {
    window.open('https://zalo.me/0868320320', '_blank');
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <SEO 
        title="Liên hệ | ABTRIP - Hệ sinh thái hàng không & du lịch"
        description="Liên hệ ABTRIP để được tư vấn vé máy bay, visa, eSIM và đặt tour du lịch quốc tế. Văn phòng hỗ trợ trực tiếp tại Long Biên và Sân bay Nội Bài."
      />

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-950/40 to-white" />
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(59,130,246,0.1),transparent)]" />
           <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl space-y-10">
            <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 backdrop-blur-3xl rounded-full border border-white/10 shadow-2xl">
              <MessageSquare className="w-5 h-5 text-abtrip-orange" />
              <span className="text-[10px] font-black text-white/70 uppercase tracking-[0.4em]">Get In Touch 2026</span>
            </div>
            <h1 className="text-7xl md:text-9xl font-black text-white leading-[0.8] tracking-tighter uppercase">
               Kết nối <br /><span className="text-abtrip-orange italic font-serif lowercase">với chúng tôi.</span>
            </h1>
            <p className="text-xl text-white/40 font-medium leading-relaxed max-w-xl">
               Bất kỳ câu hỏi nào về hành trình, thủ tục di trú hay hợp tác kinh doanh, đội ngũ ABTRIP luôn sẵn sàng lắng nghe và giải đáp kịp thời.
            </p>
          </div>
        </div>
      </section>

      {/* Locations & Quick Contact */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
         <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 bg-white rounded-[4rem] shadow-[0_48px_80px_-24px_rgba(0,0,0,0.1)] p-10 md:p-20 border border-gray-100">
               <div className="space-y-20">
                  {locations.map((loc, i) => (
                     <div key={i} className="flex flex-col md:flex-row gap-12 group">
                        <div className="w-20 h-20 shrink-0 bg-blue-50 rounded-[2rem] flex items-center justify-center text-abtrip-blue group-hover:bg-abtrip-blue group-hover:text-white transition-all shadow-sm">
                           <loc.icon className="w-10 h-10" />
                        </div>
                        <div className="space-y-6">
                           <h3 className="text-3xl font-black text-abtrip-blue uppercase tracking-tighter">{loc.title}</h3>
                           <div className="grid sm:grid-cols-2 gap-8">
                              <div className="space-y-4">
                                 <div className="flex gap-4">
                                    <MapPin className="w-5 h-5 text-abtrip-orange shrink-0" />
                                    <p className="text-sm font-bold text-gray-500 leading-relaxed uppercase tracking-tight italic">"{loc.address}"</p>
                                 </div>
                                 <div className="flex gap-4">
                                    <Clock className="w-5 h-5 text-abtrip-orange shrink-0" />
                                    <p className="text-sm font-black text-abtrip-blue uppercase tracking-widest">{loc.hours}</p>
                                 </div>
                              </div>
                              <div className="space-y-4">
                                 <div className="flex gap-4">
                                    <Phone className="w-5 h-5 text-abtrip-blue shrink-0" />
                                    <p className="text-sm font-black text-gray-900 tracking-widest uppercase">{loc.phone}</p>
                                 </div>
                                 <div className="flex gap-4">
                                    <Mail className="w-5 h-5 text-abtrip-blue shrink-0" />
                                    <p className="text-sm font-black text-gray-900 tracking-widest uppercase">{loc.email}</p>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>

            <div className="lg:col-span-4 space-y-8">
               <div className="bg-abtrip-blue rounded-[3.5rem] p-12 text-white relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-abtrip-orange/30 rounded-full blur-3xl -mr-16 -mt-16" />
                  <div className="relative z-10 space-y-8">
                     <HelpCircle className="w-12 h-12 text-abtrip-orange" />
                     <h3 className="text-3xl font-black uppercase tracking-tighter italic leading-none">Cần hỗ trợ <br />ngay bây giờ?</h3>
                     <p className="text-blue-100 font-medium italic leading-relaxed opacity-70">"Đừng chờ đợi. Đội ngũ chuyên viên của chúng tôi đang trực tuyến để xử lý các yêu cầu gấp của bạn."</p>
                     <button onClick={handleZaloRedirect} className="w-full py-6 bg-white text-gray-950 font-black rounded-2xl hover:bg-abtrip-orange hover:text-white transition-all shadow-2xl uppercase text-[10px] tracking-widest flex items-center justify-center gap-3">
                        <MessageSquare className="w-5 h-5" /> Chat qua Zalo
                     </button>
                  </div>
               </div>

               <div className="bg-gray-50 rounded-[3rem] p-10 border border-gray-100 space-y-6">
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Hành trình Việt - Thế giới</h4>
                  <p className="text-lg font-black text-abtrip-blue uppercase leading-tight italic">
                     ABTRIP tự hào là đơn vị hỗ trợ di trú và hàng không tin cậy hàng đầu cho người Việt.
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* Corporate / MICE Inquiry Form - Simplified Visual */}
      <section className="py-32 bg-white">
         <div className="max-w-5xl mx-auto px-4 text-center space-y-16">
            <div className="space-y-6">
               <h2 className="text-sm font-black text-abtrip-orange uppercase tracking-[0.3em]">Corporate Inquiries</h2>
               <h3 className="text-5xl font-black text-abtrip-blue uppercase tracking-tighter">Đặt yêu cầu <br /><span className="italic font-serif text-abtrip-orange lowercase">tư vấn chuyên sâu.</span></h3>
               <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto">Dành cho các yêu cầu khách đoàn, tour MICE hoặc tư vấn Visa doanh nghiệp số lượng lớn.</p>
            </div>
            
            <div className="p-12 md:p-20 bg-gray-50 rounded-[4rem] border border-gray-100">
               <div className="grid md:grid-cols-2 gap-8 text-left mb-12">
                  <div className="space-y-4">
                     <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Họ và tên</label>
                     <input type="text" placeholder="Nguyễn Văn A" className="w-full px-8 py-6 rounded-3xl bg-white border border-gray-100 focus:outline-none focus:border-abtrip-orange transition-all" />
                  </div>
                  <div className="space-y-4">
                     <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Số điện thoại</label>
                     <input type="text" placeholder="0xxx.xxx.xxx" className="w-full px-8 py-6 rounded-3xl bg-white border border-gray-100 focus:outline-none focus:border-abtrip-orange transition-all" />
                  </div>
                  <div className="md:col-span-2 space-y-4">
                     <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Yêu cầu cụ thể</label>
                     <textarea placeholder="Anh chị muốn đi đâu, làm visa nước nào..." className="w-full px-8 py-6 rounded-3xl bg-white border border-gray-100 focus:outline-none focus:border-abtrip-orange transition-all min-h-[150px]" />
                  </div>
               </div>
               <button onClick={handleZaloRedirect} className="px-16 py-8 bg-gray-950 text-white font-black rounded-3xl hover:bg-abtrip-blue transition-all shadow-3xl uppercase text-[11px] tracking-widest flex items-center gap-4 mx-auto group">
                  Gửi yêu cầu tư vấn <Send className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
         </div>
      </section>

      {/* Map Integration Placeholder - High End Visual */}
      <section className="px-4 mb-32">
         <div className="max-w-7xl mx-auto h-[400px] bg-gray-900 rounded-[5rem] relative overflow-hidden flex items-center justify-center group cursor-pointer">
            <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity">
               <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover grayscale" alt="Map Location" />
            </div>
            <div className="relative z-10 text-center space-y-8">
               <div className="w-20 h-20 bg-abtrip-orange rounded-full flex items-center justify-center mx-auto shadow-2xl animate-bounce">
                  <MapPin className="w-10 h-10 text-white" />
               </div>
               <h3 className="text-4xl font-black text-white uppercase tracking-tighter">Địa chỉ <span className="text-abtrip-orange lowercase italic font-serif">tại trung tâm Nội Bài.</span></h3>
               <button className="px-10 py-5 bg-white text-gray-950 font-black rounded-2xl uppercase text-[10px] tracking-widest">Mở Google Maps</button>
            </div>
         </div>
      </section>
    </div>
  );
}
