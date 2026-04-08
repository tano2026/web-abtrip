import { motion } from 'motion/react';
import { 
  Handshake, TrendingUp, ShieldCheck, 
  Users, Globe, Zap, ArrowRight,
  BarChart3, LifeBuoy, CheckCircle2,
  PhoneCall, MessageSquare
} from 'lucide-react';
import SEO from '../components/SEO';

const benefits = [
  {
    title: 'Chiết khấu hấp dẫn',
    desc: 'Chính sách hoa hồng cạnh tranh nhất thị trường cho các đại lý F2 và đối tác chiến lược.',
    icon: TrendingUp
  },
  {
    title: 'Hệ thống Booking 24/7',
    desc: 'Truy cập kho vé máy bay GDS và database Visa/eSIM thời gian thực thông qua portal đại lý.',
    icon: Zap
  },
  {
    title: 'Đào tạo nghiệp vụ',
    desc: 'Hỗ trợ đào tạo kiến thức Visa, nghiệp vụ hàng không chuyên sâu từ chuyên gia Vân Anh.',
    icon: Users
  },
  {
    title: 'Bảo trợ thương hiệu',
    desc: 'Được sử dụng uy tín và các giấy phép lữ hành, đại lý cấp 1 của ABTRIP để phát triển kinh doanh.',
    icon: ShieldCheck
  }
];

export default function PartnersPage() {
  const handleZaloRedirect = () => {
    window.open('https://zalo.me/0868320320?text=Toi%20muon%20hop%20tac%20dai%20ly', '_blank');
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <SEO 
        title="Đối tác & Đại lý | ABTRIP - Đồng hành cùng phát triển"
        description="Chương trình hợp tác đại lý ABTRIP dành cho các đơn vị lữ hành, cá nhân mong muốn kinh doanh dịch vụ hàng không, visa và du lịch quốc tế."
      />

      {/* Hero Section */}
      <section className="relative pt-48 pb-40 bg-abtrip-blue overflow-hidden">
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-abtrip-blue/60 to-white" />
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(251,146,60,0.1),transparent)]" />
           <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/10 backdrop-blur-3xl rounded-full border border-white/20">
              <Handshake className="w-5 h-5 text-abtrip-orange" />
              <span className="text-[10px] font-black text-white uppercase tracking-[0.4em]">Partnership Program 2026</span>
            </div>
            <h1 className="text-7xl md:text-9xl font-black text-white leading-[0.8] tracking-tighter uppercase">
               Đồng hành <br /><span className="text-abtrip-orange italic font-serif lowercase">vươn tầm.</span>
            </h1>
            <p className="text-xl text-blue-100/60 font-medium max-w-2xl mx-auto leading-relaxed border-l-2 border-abtrip-orange/30 pl-8 italic">
              "Chúng tôi không tìm kiếm những người mua hàng, chúng tôi tìm kiếm những đối tác cùng kiến tạo giá trị thịnh vượng trong hệ sinh thái du lịch 4.0."
            </p>
            <div className="flex flex-wrap justify-center gap-8 pt-6">
               <button onClick={handleZaloRedirect} className="px-14 py-7 bg-white text-abtrip-blue font-black rounded-3xl hover:bg-abtrip-orange hover:text-white transition-all shadow-2xl uppercase text-[11px] tracking-widest flex items-center gap-4 group">
                  Đăng ký đối tác <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition-transform" />
               </button>
               <div className="flex items-center gap-4 text-white">
                  <div className="text-left">
                     <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Global Network</p>
                     <p className="text-xs font-bold uppercase tracking-widest">500+ Agency Members</p>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Benefits Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
         <div className="bg-white rounded-[4rem] shadow-[0_48px_80px_-24px_rgba(0,0,0,0.1)] p-12 md:p-24 border border-gray-100">
            <div className="grid md:grid-cols-2 gap-16">
               <div className="space-y-12">
                  <div className="space-y-6">
                     <h2 className="text-sm font-black text-abtrip-orange uppercase tracking-[0.3em]">Why Join Us?</h2>
                     <h3 className="text-5xl font-black text-abtrip-blue uppercase tracking-tighter leading-[0.9]">Quyền lợi <br /><span className="italic font-serif text-abtrip-orange lowercase">đặc quyền.</span></h3>
                  </div>
                  <div className="grid grid-cols-1 gap-12">
                     {benefits.map((b, i) => (
                        <div key={i} className="flex gap-8 group">
                           <div className="w-16 h-16 shrink-0 bg-gray-50 rounded-[1.5rem] flex items-center justify-center text-abtrip-blue group-hover:bg-abtrip-blue group-hover:text-white transition-all shadow-sm">
                              <b.icon className="w-8 h-8" />
                           </div>
                           <div className="space-y-3">
                              <h4 className="text-xl font-black text-abtrip-blue uppercase tracking-tight group-hover:text-abtrip-orange transition-colors">{b.title}</h4>
                              <p className="text-gray-500 font-medium leading-relaxed italic">"{b.desc}"</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               <div className="space-y-12">
                  <div className="bg-gray-950 rounded-[4rem] p-12 text-white space-y-12 relative overflow-hidden">
                     <div className="absolute top-0 right-0 p-10 opacity-10">
                        <BarChart3 className="w-40 h-40" />
                     </div>
                     <div className="space-y-6 relative z-10">
                        <h4 className="text-3xl font-black uppercase tracking-tighter italic">Hệ thống <br />quản trị 4.0.</h4>
                        <p className="text-white/40 font-medium leading-relaxed">Đại lý được cấp tài khoản truy cập hệ thống quản lý đơn hàng chuyên sâu, theo dõi hoa hồng và tiến độ xử lý hồ sơ Visa theo thời gian thực.</p>
                     </div>
                     <div className="space-y-6 relative z-10">
                        {[
                           'API tích hợp website đại lý',
                           'Hỗ trợ Marketing & Tài liệu',
                           'Dòng tiền minh bạch, linh hoạt',
                           'Hỗ trợ kỹ thuật 1:1'
                        ].map((item, i) => (
                           <div key={i} className="flex items-center gap-4">
                              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                              <span className="text-[11px] font-black uppercase tracking-widest text-blue-50/70">{item}</span>
                           </div>
                        ))}
                     </div>
                     <button onClick={handleZaloRedirect} className="w-full py-6 bg-abtrip-orange text-white font-black rounded-2xl hover:bg-orange-600 transition-all uppercase text-[10px] tracking-widest shadow-xl">Yêu cầu tài khoản Demo</button>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Support Section */}
      <section className="py-40 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-20">
               <div className="flex-1 space-y-8">
                  <div className="w-24 h-24 bg-blue-50 rounded-[2.5rem] flex items-center justify-center text-abtrip-blue">
                     <LifeBuoy className="w-12 h-12" />
                  </div>
                  <h3 className="text-5xl font-black text-abtrip-blue uppercase tracking-tighter leading-[0.9]">Chúng tôi luôn <br /><span className="italic font-serif text-abtrip-orange lowercase">ở đây.</span></h3>
                  <p className="text-xl text-gray-500 font-medium max-w-lg">Phòng phát triển đại lý ABTRIP cam kết đồng hành cùng anh chị từ bước đăng ký đầu tiên cho đến khi doanh nghiệp của bạn cất cánh.</p>
               </div>
               <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-8 w-full">
                  <div className="p-10 rounded-[3.5rem] bg-gray-50 border border-gray-100 space-y-6">
                     <PhoneCall className="w-10 h-10 text-abtrip-blue" />
                     <h4 className="text-xl font-black text-abtrip-blue uppercase tracking-tight">Email Hợp tác</h4>
                     <p className="text-sm font-bold text-gray-400">partnership@abtrip.vn</p>
                  </div>
                  <div className="p-10 rounded-[3.5rem] bg-gray-50 border border-gray-100 space-y-6">
                     <MessageSquare className="w-10 h-10 text-abtrip-orange" />
                     <h4 className="text-xl font-black text-abtrip-blue uppercase tracking-tight">Zalo Hotline</h4>
                     <p className="text-sm font-bold text-gray-400">0868.320.320</p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Final CTA */}
      <section className="px-4">
         <div className="max-w-7xl mx-auto bg-gray-950 rounded-[5rem] p-12 md:p-32 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_0%,rgba(59,130,246,0.1),transparent)]" />
            <div className="relative z-10 space-y-12">
               <h2 className="text-6xl md:text-8xl font-black text-white leading-[0.85] tracking-tighter uppercase">
                  Bắt đầu kinh doanh <br /><span className="text-abtrip-orange italic font-serif lowercase">ngay hôm nay.</span>
               </h2>
               <div className="flex flex-wrap justify-center gap-10">
                  <button onClick={handleZaloRedirect} className="px-16 py-8 bg-white text-gray-950 font-black rounded-3xl hover:bg-abtrip-orange hover:text-white transition-all shadow-2xl uppercase text-[11px] tracking-widest flex items-center gap-4">
                     Trở Thành Đối Tác F2 <ArrowRight className="w-6 h-6 text-abtrip-orange" />
                  </button>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
