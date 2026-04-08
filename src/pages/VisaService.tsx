import { useState } from 'react';
import { 
  Globe2, FileCheck, PlaneTakeoff, CheckCircle2, 
  ArrowRight, ShieldCheck, Star, CreditCard, 
  UserCheck, ClipboardList, Timer, Search,
  Fingerprint, Sparkles, AlertCircle, Info,
  BadgeCheck, MessageSquare, Image, HelpCircle,
  FileSearch, Send, Stamp, ShieldAlert, Laptop,
  Camera, Shield, MapPin, PhoneCall, Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SEO from '../components/SEO';

export default function VisaService() {
  const [mainTab, setMainTab] = useState<'visa' | 'passport'>('visa');

  const visaSteps = [
    { id: 1, title: 'Thẩm định hồ sơ', icon: FileSearch, desc: 'Phân tích điểm mạnh/yếu 1:1 bởi chuyên viên Vân Anh. Xác định tỷ lệ đậu thực tế.' },
    { id: 2, title: 'Xây dựng lộ trình', icon: ClipboardList, desc: 'Chuẩn bị hồ sơ chứng minh tài chính, công việc & Booking GDS chuẩn xác.' },
    { id: 3, title: 'Nộp & Phỏng vấn', icon: Send, desc: 'Hỗ trợ đặt lịch hẹn, nộp hồ sơ & luyện phỏng vấn chuyên sâu (nếu có).' },
    { id: 4, title: 'Nhận kết quả', icon: Stamp, desc: 'Theo dõi tiến độ và nhận Visa tận tay. Cam kết minh bạch kết quả.' }
  ];

  const passportFeatures = [
    { title: "Hỗ trợ nộp hồ sơ chuẩn 4.0", desc: "Khai báo Cổng dịch vụ công Quốc gia nhanh chóng, bypass các lỗi treo hệ thống phổ biến.", icon: Laptop },
    { title: "Định danh điện tử VNeID", desc: "Hướng dẫn xác thực tài khoản Mức 2 và liên kết dữ liệu dân cư để làm hộ chiếu online.", icon: Fingerprint },
    { title: "Ảnh định danh ICAO", desc: "Phòng lab kiểm tra ảnh bằng phần mềm chuyên dụng, đảm bảo 100% ảnh được hệ thống chấp nhận.", icon: Camera },
    { title: "Giao nhận tận tay", desc: "Hợp tác cùng Bưu điện Việt Nam để giao hộ chiếu đến đúng địa chỉ đăng ký của anh chị.", icon: MapPin }
  ];

  const handleZaloRedirect = (service: string) => {
    window.open('https://zalo.me/0868320320', '_blank');
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <SEO 
        title={mainTab === 'visa' ? "Dịch vụ Visa Quốc Tế | ABTRIP" : "Tư vấn Hộ chiếu 4.0 | ABTRIP"}
        description="Chuyên gia tư vấn di trú Vân Anh và đội ngũ ABTRIP hỗ trợ Visa, Hộ chiếu chuyên nghiệp, bảo mật và đúng pháp luật."
      />

      {/* Modern Hero Section */}
      <section className="relative pt-40 pb-32 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-950/60 to-white" />
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(251,146,60,0.1),transparent)]" />
           <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1 space-y-10"
            >
              <div className="inline-flex p-1.5 bg-white/5 backdrop-blur-3xl rounded-[2rem] border border-white/10 shadow-2xl">
                <button 
                  onClick={() => setMainTab('visa')}
                  className={`px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${mainTab === 'visa' ? 'bg-abtrip-orange text-white shadow-xl shadow-orange-500/20' : 'text-white/40 hover:text-white'}`}
                >
                  Dịch vụ Visa
                </button>
                <button 
                  onClick={() => setMainTab('passport')}
                  className={`px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${mainTab === 'passport' ? 'bg-abtrip-orange text-white shadow-xl shadow-orange-500/20' : 'text-white/40 hover:text-white'}`}
                >
                  Dịch vụ Hộ chiếu
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={mainTab}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-6"
                >
                  <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.85] tracking-tighter uppercase">
                     {mainTab === 'visa' ? (
                        <>Tự tin bước ra <br /><span className="text-abtrip-orange italic font-serif lowercase">thế giới.</span></>
                     ) : (
                        <>Hộ chiếu 4.0 <br /><span className="text-abtrip-orange italic font-serif lowercase">tại nhà.</span></>
                     )}
                  </h1>
                  <p className="text-xl text-white/50 font-medium max-w-xl leading-relaxed">
                     {mainTab === 'visa' 
                       ? "Chúng tôi không chỉ là đại lý vé máy bay, chúng tôi là chuyên gia kiến tạo lộ trình di trú an toàn và tối ưu tỷ lệ đậu cho bạn."
                       : "Hỗ trợ tư vấn thủ tục nộp hồ sơ hộ chiếu trực tuyến đúng quy định pháp luật. Nhanh gọn, minh bạch, bảo mật thông tin tuyệt đối."}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-8 pt-4">
                 <button onClick={() => handleZaloRedirect(mainTab)} className="px-12 py-6 bg-white text-gray-950 font-black rounded-3xl hover:bg-abtrip-orange hover:text-white transition-all shadow-2xl uppercase text-[10px] tracking-widest flex items-center gap-3 group">
                    Bắt đầu tư vấn <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                 </button>
                 <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                       {[1,2,3].map(i => (
                         <div key={i} className="w-12 h-12 rounded-full border-4 border-gray-950 bg-gray-800 overflow-hidden shadow-xl">
                           <img src={`https://i.pravatar.cc/100?img=${i+20}`} alt="Expert" className="w-full h-full object-cover" />
                         </div>
                       ))}
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-1">Chủ nhiệm hỗ trợ</p>
                       <p className="text-xs font-bold text-white uppercase">Chuyên gia Vân Anh</p>
                    </div>
                 </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="hidden lg:block flex-1 relative"
            >
               <div className="absolute inset-0 bg-orange-500/20 blur-[120px] rounded-full animate-pulse" />
               <div className="relative p-12 rounded-[4rem] bg-white/5 backdrop-blur-3xl border border-white/10 shadow-2xl group overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-48 h-48 bg-abtrip-orange/10 rounded-full blur-3xl" />
                  <div className="space-y-12">
                     <div className="flex items-center gap-8">
                        <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center text-abtrip-orange group-hover:rotate-12 transition-transform">
                           <ShieldCheck className="w-10 h-10" />
                        </div>
                        <div>
                           <h4 className="text-3xl font-black text-white uppercase tracking-tighter">Bảo mật thông tin</h4>
                           <p className="text-abtrip-orange font-black text-lg">Mã hóa dữ liệu 256-bit</p>
                        </div>
                     </div>
                     <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-2">
                           <div className="text-4xl font-black text-white tracking-widest">24/7</div>
                           <div className="text-[9px] font-black text-white/30 uppercase tracking-widest">Support Line</div>
                        </div>
                        <div className="space-y-2">
                           <div className="text-4xl font-black text-white tracking-widest">Express</div>
                           <div className="text-[9px] font-black text-white/30 uppercase tracking-widest">Processing</div>
                        </div>
                     </div>
                  </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        {mainTab === 'passport' ? (
          <motion.div
            key="passport-landing"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 space-y-20"
          >
            {/* Passport Showcase */}
            <div className="bg-white rounded-[4rem] shadow-2xl p-10 md:p-20 border border-gray-100 grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-10">
                <div className="inline-block px-6 py-2 bg-blue-50 text-abtrip-blue text-[10px] font-black uppercase tracking-widest rounded-full">
                  Dịch vụ hỗ trợ chuyên sâu
                </div>
                <h2 className="text-5xl font-black text-abtrip-blue leading-[0.9] tracking-tighter uppercase">
                  Tư vấn hộ chiếu <br /><span className="text-abtrip-orange italic font-serif lowercase">đúng chuẩn 4.0.</span>
                </h2>
                <div className="grid gap-8">
                  {passportFeatures.map((f, i) => (
                    <div key={i} className="flex gap-6 group">
                      <div className="w-14 h-14 shrink-0 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-abtrip-blue group-hover:text-white transition-all shadow-sm">
                        <f.icon className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-lg font-black text-abtrip-blue uppercase tracking-tight">{f.title}</h4>
                        <p className="text-sm text-gray-400 font-medium leading-relaxed">{f.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full" />
                <div className="relative p-12 bg-gray-50 rounded-[3rem] border border-gray-100 shadow-inner">
                  <div className="space-y-8">
                    <div className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100 space-y-4">
                      <div className="flex items-center gap-4 text-abtrip-orange">
                         <Zap className="w-6 h-6" />
                         <span className="text-xs font-black uppercase tracking-widest italic text-abtrip-blue">Trường hợp ưu tiên</span>
                      </div>
                      <h5 className="text-xl font-black text-abtrip-blue uppercase tracking-tight">Cần hộ chiếu khẩn?</h5>
                      <p className="text-sm text-gray-500 font-medium">Bộ phận chuyên trách của ABTRIP hỗ trợ tư vấn hồ sơ ưu tiên xử lý trong vòng 1-3 ngày làm việc (Theo đúng quy định nộp khẩn của cơ quan nhà nước).</p>
                    </div>

                    <div className="p-8 bg-abtrip-blue rounded-3xl shadow-xl text-white space-y-4 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-8 -mt-8 blur-2xl" />
                      <h5 className="text-xl font-black uppercase tracking-tight relative z-10">Tư vấn miễn phí</h5>
                      <p className="text-sm text-blue-100/70 font-medium relative z-10">Chuyên viên hỗ trợ kiểm tra tài khoản VNeID và ảnh định danh hoàn toàn miễn phí trước khi nộp.</p>
                      <button onClick={() => handleZaloRedirect('passport')} className="w-full py-4 bg-abtrip-orange hover:bg-white hover:text-abtrip-blue text-white font-black rounded-xl text-[10px] uppercase tracking-widest transition-all relative z-10">
                        Chat với Vân Anh ngay
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Passport Detail Packages */}
            <div className="grid md:grid-cols-3 gap-8">
               {[
                 { title: "Cấp mới hộ chiếu", icon: BadgeCheck, tags: ["Lần đầu", "Gắn chip"] },
                 { title: "Gia hạn / Đổi mới", icon: ArrowRightLeft, tags: ["Hết hạn", "Hết trang"] },
                 { title: "Báo mất / Hỏng", icon: ShieldAlert, tags: ["Mất cắp", "Hư hại"] }
               ].map((p, i) => (
                 <div key={i} className="p-10 bg-white rounded-[3rem] border border-gray-100 hover:border-abtrip-orange transition-all hover:-translate-y-2 shadow-sm hover:shadow-2xl text-center group">
                    <div className="w-20 h-20 bg-gray-50 rounded-[2rem] flex items-center justify-center text-gray-300 mx-auto mb-8 group-hover:bg-orange-50 group-hover:text-abtrip-orange transition-all">
                       <p.icon className="w-10 h-10" />
                    </div>
                    <h4 className="text-2xl font-black text-abtrip-blue uppercase tracking-tight mb-4">{p.title}</h4>
                    <div className="flex justify-center gap-2">
                       {p.tags.map(t => <span key={t} className="px-3 py-1 bg-gray-100 text-[8px] font-black text-gray-400 uppercase tracking-widest rounded-lg group-hover:bg-white">{t}</span>)}
                    </div>
                 </div>
               ))}
            </div>
          </motion.div>
        ) : (
          /* Visa Content - Existing Refined Structure */
          <motion.div
            key="visa-landing"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 space-y-20"
          >
             <div className="bg-white rounded-[4rem] shadow-2xl p-10 md:p-20 border border-gray-100">
                <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
                   <h2 className="text-sm font-black text-abtrip-orange uppercase tracking-[0.3em]">Hệ thống vận hành</h2>
                   <h3 className="text-5xl font-black text-abtrip-blue uppercase tracking-tighter leading-[0.9]">Quy trình <br /><span className="italic font-serif text-abtrip-orange lowercase">tư vấn tận tâm.</span></h3>
                   <p className="text-lg text-gray-400 font-medium">Bảo mật thông tin khách hàng là ưu tiên tuyệt đối tại ABTRIP.</p>
                </div>

                <div className="grid md:grid-cols-4 gap-8">
                   {visaSteps.map((step, i) => (
                     <div key={i} className="relative group">
                        <div className="text-9xl font-black text-gray-50 absolute -top-12 -left-6 group-hover:text-blue-50 transition-colors">0{step.id}</div>
                        <div className="relative p-10 bg-white rounded-[3rem] border border-gray-100 shadow-xl shadow-blue-900/5 group-hover:shadow-blue-900/15 transition-all h-full space-y-6">
                           <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-abtrip-blue group-hover:bg-abtrip-orange group-hover:text-white transition-all">
                              <step.icon className="w-8 h-8" />
                           </div>
                           <h4 className="text-xl font-black text-abtrip-blue tracking-tight uppercase">{step.title}</h4>
                           <p className="text-gray-500 font-medium leading-relaxed text-sm">{step.desc}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Inquiry Section */}
      <section className="mt-32 px-4">
         <div className="max-w-7xl mx-auto bg-gray-950 rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_0%,rgba(251,146,60,0.15),transparent)]" />
            <div className="relative z-10 space-y-10">
               <h2 className="text-4xl md:text-7xl font-black text-white leading-[0.85] tracking-tighter uppercase">
                  Mọi hành trình <br /><span className="text-abtrip-orange italic font-serif lowercase">bắt đầu từ hồ sơ chuẩn.</span>
               </h2>
               <div className="flex flex-col md:flex-row justify-center items-center gap-6">
                  <button onClick={() => handleZaloRedirect(mainTab)} className="px-16 py-8 bg-abtrip-orange text-white font-black rounded-3xl hover:bg-orange-600 transition-all shadow-2xl shadow-orange-500/30 uppercase text-xs tracking-[0.2em] flex items-center gap-4">
                     Gửi Hồ Sơ Thẩm Định <PhoneCall className="w-5 h-5" />
                  </button>
                  <p className="text-white/40 font-black text-[10px] uppercase tracking-widest max-w-[200px] text-left">Hỗ trợ 24/7 qua Zalo & Hotline chính thức.</p>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
