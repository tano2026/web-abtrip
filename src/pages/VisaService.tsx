import { useState } from 'react';
import { 
  Globe2, FileCheck, PlaneTakeoff, CheckCircle2, 
  ArrowRight, ShieldCheck, Star, CreditCard, 
  UserCheck, ClipboardList, Timer, Search,
  Fingerprint, Sparkles, AlertCircle, Info,
  BadgeCheck, MessageSquare, Image, HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function VisaService() {
  const [mainTab, setMainTab] = useState<'visa' | 'passport'>('visa');
  const [country, setCountry] = useState('Schengen');
  const [passportType, setPassportType] = useState('new');

  const visaSteps = [
    { id: 1, title: 'Đánh giá hồ sơ', icon: FileCheck, desc: 'Phân tích điểm mạnh/yếu 1:1 bởi chuyên viên Vân Anh' },
    { id: 2, title: 'Nhận Booking chờ', icon: PlaneTakeoff, desc: 'Giữ chỗ vé máy bay chuẩn IATA để nộp hồ sơ' },
    { id: 3, title: 'Nộp Lãnh sự', icon: Globe2, desc: 'Hoàn thiện & nộp hồ sơ chuẩn xác, tối ưu lịch hẹn' }
  ];

  const passportSteps = [
    { id: 1, title: 'Khai báo Online', icon: ClipboardList, desc: 'Hỗ trợ đăng ký trên Cổng dịch vụ công Quốc gia' },
    { id: 2, title: 'Ảnh định danh', icon: Image, desc: 'Kiểm tra ảnh chuẩn ICAO, không lo bị trả hồ sơ' },
    { id: 3, title: 'Theo dõi & Nhận', icon: Search, desc: 'Giám sát tiến độ, hỗ trợ nhận hộ chiếu tại nhà' }
  ];

  const visaServices = [
    "Khai form DS-160/Schengen chuẩn xác",
    "Sắp xếp hồ sơ khoa học, logic",
    "Dịch thuật công chứng chuẩn tư pháp",
    "Booking vé máy bay giữ chỗ GDS",
    "Booking khách sạn bảo đảm",
    "Bảo hiểm du lịch quốc tế chuyên sâu"
  ];

  const passportServices = [
    "Hỗ trợ làm CCCD/Hộ chiếu gắn chip lần đầu",
    "Đổi hộ chiếu cũ sang hộ chiếu gắn chip",
    "Cấp lại hộ chiếu bị mất/hỏng nhanh chóng",
    "Dịch vụ lấy nhanh (Fast-track) cho việc gấp",
    "Hỗ trợ thủ tục cho trẻ em, người ngoại tỉnh",
    "Tư vấn hồ sơ định danh điện tử Mức 2"
  ];

  const handleZaloRedirect = (service: string) => {
    window.open('https://zalo.me/0868320320', '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Dynamic Header / Hero */}
      <section className="relative pt-32 pb-40 bg-abtrip-blue overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.3),transparent)]" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1 space-y-8"
            >
              {/* Service Toggle */}
              <div className="inline-flex p-1.5 bg-white/10 backdrop-blur-3xl rounded-3xl border border-white/10">
                <button 
                  onClick={() => setMainTab('visa')}
                  className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${mainTab === 'visa' ? 'bg-white text-abtrip-blue shadow-xl' : 'text-white/60 hover:text-white'}`}
                >
                  Dịch vụ Visa
                </button>
                <button 
                  onClick={() => setMainTab('passport')}
                  className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${mainTab === 'passport' ? 'bg-white text-abtrip-blue shadow-xl' : 'text-white/60 hover:text-white'}`}
                >
                  Dịch vụ Hộ chiếu
                </button>
              </div>

              <div className="space-y-6">
                <h1 className="text-5xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter uppercase">
                  {mainTab === 'visa' ? (
                     <>Hành trình chạm ngõ <br /><span className="text-abtrip-orange">Thế giới.</span></>
                  ) : (
                     <>Hộ chiếu 4.0 <br /><span className="text-abtrip-orange">Đúng chuẩn.</span></>
                  )}
                </h1>
                <p className="text-xl text-blue-100/80 font-medium max-w-xl">
                  {mainTab === 'visa' 
                    ? "Tối ưu tỷ lệ đậu cho các quốc gia 'khó tính' (Schengen, Mỹ, Úc...). Quy trình minh bạch, hỗ trợ hồ sơ yếu."
                    : "Hỗ trợ nộp hồ sơ Online Cổng dịch vụ công, đổi hộ chiếu gắn chip nhanh chóng, không cần chờ đợi xếp hàng."}
                </p>
              </div>

              <div className="flex items-center gap-6">
                 <button onClick={() => handleZaloRedirect(mainTab)} className="px-10 py-5 bg-abtrip-orange text-white font-black rounded-3xl hover:bg-orange-600 transition-all shadow-2xl shadow-orange-500/20 uppercase text-xs tracking-widest">
                    Tư vấn miễn phí ngay
                 </button>
                 <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i+20}`} alt="Expert" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    <div className="pl-6">
                       <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Đang trực tuyến</p>
                       <p className="text-xs font-bold text-white uppercase">Vân Anh & Tiệp</p>
                    </div>
                 </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="hidden lg:block flex-1 relative"
            >
              <div className="absolute inset-0 bg-blue-500/20 blur-[120px] rounded-full" />
              <div className="relative glass p-10 rounded-[3rem] border border-white/20 shadow-2xl overflow-hidden group">
                 <div className="absolute top-0 right-0 p-8">
                    <Sparkles className="w-10 h-10 text-abtrip-orange/40 animate-pulse" />
                 </div>
                 <div className="space-y-10 relative z-10">
                    <div className="flex items-center gap-6">
                       <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center text-white">
                          {mainTab === 'visa' ? <Globe2 className="w-8 h-8" /> : <Fingerprint className="w-8 h-8" />}
                       </div>
                       <div>
                          <h4 className="text-2xl font-black text-white uppercase tracking-tighter">
                            {mainTab === 'visa' ? 'Visa Success Rate' : 'Online Approval'}
                          </h4>
                          <p className="text-abtrip-orange font-black text-lg">98.5% Highly Reliable</p>
                       </div>
                    </div>
                    <div className="space-y-4">
                       <div className="flex justify-between text-[10px] font-black text-white/40 uppercase tracking-widest">
                          <span>Processing Speed</span>
                          <span>Express Service</span>
                       </div>
                       <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '85%' }}
                            transition={{ duration: 2 }}
                            className="h-full bg-abtrip-orange" 
                          />
                       </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Feature Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-[3.5rem] p-10 md:p-16 shadow-2xl shadow-blue-900/5 border border-gray-100">
               <div className="flex items-center justify-between mb-12">
                  <div>
                    <h2 className="text-3xl font-black text-abtrip-blue uppercase tracking-tighter">
                       {mainTab === 'visa' ? 'Danh mục Visa ưu tiên' : 'Dịch vụ Hộ chiếu định danh'}
                    </h2>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-2 italic">
                       Professional & Secure Travel Documents
                    </p>
                  </div>
                  <HelpCircle className="w-6 h-6 text-gray-300 hidden md:block" />
               </div>

               {mainTab === 'visa' ? (
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
                   {['Schengen', 'Hoa Kỳ', 'Úc / NZ', 'Canada', 'Nhật Bản', 'Hàn Quốc'].map((c) => (
                     <button
                       key={c}
                       onClick={() => setCountry(c)}
                       className={`p-6 rounded-[2rem] font-black uppercase text-[10px] tracking-widest transition-all border-2 ${
                         country === c 
                           ? 'bg-abtrip-blue text-white border-abtrip-blue shadow-2xl scale-105' 
                           : 'bg-gray-50 text-gray-400 border-gray-50 hover:border-gray-200 hover:text-abtrip-blue'
                       }`}
                     >
                       {c}
                     </button>
                   ))}
                 </div>
               ) : (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                   {[
                     { id: 'new', label: 'Cấp mới Hộ chiếu', icon: CreditCard },
                     { id: 'lost', label: 'Cấp lại Hộ chiếu mất', icon: AlertCircle },
                     { id: 'fast', label: 'Lấy nhanh trong tuần', icon: Timer },
                     { id: 'renew', label: 'Đổi hộ chiếu gắn chip', icon: Fingerprint }
                   ].map((p) => (
                     <button
                       key={p.id}
                       onClick={() => setPassportType(p.id)}
                       className={`flex items-center gap-4 p-6 rounded-[2rem] transition-all border-2 ${
                         passportType === p.id 
                           ? 'bg-abtrip-blue text-white border-abtrip-blue shadow-2xl scale-105' 
                           : 'bg-gray-50 text-gray-400 border-gray-50 hover:border-gray-200 hover:text-abtrip-blue'
                       }`}
                     >
                       <p.icon className="w-5 h-5 shrink-0" />
                       <span className="font-black uppercase text-[10px] tracking-widest">{p.label}</span>
                     </button>
                   ))}
                 </div>
               )}

               <div className="p-10 bg-gray-950 rounded-[3rem] text-white">
                  <div className="flex items-center gap-3 mb-8">
                     <BadgeCheck className="w-6 h-6 text-abtrip-orange" />
                     <h3 className="text-xl font-black uppercase tracking-tighter">
                        Chi tiết dịch vụ {mainTab === 'visa' ? country : 'Hỗ trợ'}
                     </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {(mainTab === 'visa' ? visaServices : passportServices).map((item, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span className="text-blue-50/70 font-medium text-sm leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
               </div>
            </div>

            {/* Process Steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {(mainTab === 'visa' ? visaSteps : passportSteps).map((s, i) => (
                 <div key={i} className="p-10 rounded-[3rem] bg-white border border-gray-100 hover:shadow-2xl hover:shadow-blue-900/5 transition-all text-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
                       <s.icon className="w-8 h-8 text-abtrip-blue" />
                    </div>
                    <p className="text-[10px] font-black uppercase text-gray-400 tracking-[0.3em] mb-2 leading-none">Bước 0{s.id}</p>
                    <h4 className="text-xl font-black text-abtrip-blue mb-4 uppercase tracking-tighter">{s.title}</h4>
                    <p className="text-xs text-gray-500 font-bold uppercase leading-relaxed tracking-tight">{s.desc}</p>
                 </div>
               ))}
            </div>
          </div>

          {/* Right Side: Sticky Expert Card */}
          <div className="lg:col-span-4">
             <div className="sticky top-32 space-y-6">
                <div className="bg-abtrip-blue p-10 rounded-[3.5rem] text-white relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-abtrip-orange/20 rounded-full -mr-16 -mt-16 blur-3xl opacity-50 group-hover:scale-125 transition-transform" />
                   <div className="relative z-10 space-y-8">
                      <div className="w-16 h-16 rounded-full border-4 border-white/20 overflow-hidden">
                         <img src="https://i.pravatar.cc/100?img=15" alt="Vân Anh" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-2">Vân Anh Online.</h3>
                        <p className="text-blue-100/60 font-medium leading-relaxed italic">
                          "Anh chị lo lắng hồ sơ yếu? Đừng ngại liên hệ Vân Anh. Một phương án nhỏ từ chuyên gia có thể thay đổi toàn bộ kết quả của bạn."
                        </p>
                      </div>
                      
                      <div className="space-y-4 pt-4 border-t border-white/10">
                         <button 
                           onClick={() => handleZaloRedirect(mainTab)}
                           className="w-full py-5 bg-white text-abtrip-blue font-black rounded-3xl hover:bg-abtrip-orange hover:text-white transition-all flex items-center justify-center gap-3 shadow-2xl uppercase text-[10px] tracking-widest"
                         >
                            <MessageSquare className="w-5 h-5" /> Zalo chuyên viên hồ sơ
                         </button>
                         <p className="text-center text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Response time: ~5 mins</p>
                      </div>
                   </div>
                </div>

                <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-xl shadow-blue-900/5">
                   <div className="flex items-center gap-4 mb-6">
                      <div className="w-10 h-10 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                         <ShieldCheck className="w-5 h-5" />
                      </div>
                      <h4 className="font-extrabold uppercase text-[10px] tracking-widest text-gray-500">Security Guarantee</h4>
                   </div>
                   <p className="text-[10px] text-gray-400 font-bold uppercase leading-relaxed">
                      Thông tin cá nhân & dữ liệu định danh của quý khách được mã hóa 256-bit và cam kết chỉ sử dụng cho mục đích nộp hồ sơ chính thống.
                   </p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Trust & Policy Section */}
      <section className="py-32 bg-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="md:col-span-1">
                 <h3 className="text-5xl font-black text-abtrip-blue uppercase tracking-tighter leading-[0.8] mb-6">Zero <br /><span className="text-abtrip-orange">Risk.</span></h3>
                 <p className="text-xs font-black text-gray-400 uppercase tracking-widest leading-relaxed">Cam kết dịch vụ chuyên nghiệp & minh bạch 100%.</p>
              </div>
              {[
                { title: "Đánh giá thật", desc: "Chúng tôi chỉ nhận hồ sơ khi thấy có khả năng đậu. Tuyệt đối không nhận bừa để lấy phí hồ sơ.", icon: UserCheck },
                { title: "GDS Booking", desc: "Mã đặt chỗ vé máy bay thật từ hệ thống GDS, đảm bảo an toàn khi nộp Lãnh sự quán.", icon: PlaneTakeoff },
                { title: "Bảo mật", desc: "Hồ sơ được số hóa và bảo quản nghiêm ngặt. Cam kết không rò rỉ dữ liệu khách hàng.", icon: ShieldCheck }
              ].map((item, i) => (
                <div key={i} className="space-y-4">
                   <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-abtrip-blue shadow-sm">
                      <item.icon className="w-6 h-6" />
                   </div>
                   <h4 className="text-lg font-black text-gray-900 uppercase tracking-tight">{item.title}</h4>
                   <p className="text-sm font-bold text-gray-500 leading-relaxed italic">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
}
