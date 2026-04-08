import { Wifi, Globe, Smartphone, Zap, Check, ShieldCheck, ArrowRight, Sparkles, Filter, Info, CreditCard, Laptop, Tablet, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import SEO from '../components/SEO';

export default function EsimPage() {
  const [selectedRegion, setSelectedRegion] = useState('Phổ biến');

  const regions = ['Phổ biến', 'Châu Âu', 'Châu Á', 'Châu Mỹ', 'Toàn Cầu'];

  const packages = [
    { country: 'Châu Âu (33 Nước)', data: '10GB', duration: '15 Ngày', price: '450,000đ', popular: true, region: 'Châu Âu', speed: '5G Ready' },
    { country: 'Nhật Bản Pro', data: '5GB', duration: '7 Ngày', price: '250,000đ', popular: false, region: 'Châu Á', speed: '4G/5G' },
    { country: 'Hàn Quốc Unlimited', data: 'Không giới hạn', duration: '5 Ngày', price: '320,000đ', popular: true, region: 'Châu Á', speed: '5G' },
    { country: 'Thái Lan 5G', data: '15GB', duration: '8 Ngày', price: '150,000đ', popular: false, region: 'Châu Á', speed: '5G' },
    { country: 'Mỹ & Canada', data: '10GB', duration: '30 Ngày', price: '650,000đ', popular: false, region: 'Châu Mỹ', speed: '4G/LTE' },
    { country: 'Toàn Cầu (130 Nước)', data: '5GB', duration: '15 Ngày', price: '850,000đ', popular: false, region: 'Toàn Cầu', speed: 'Roaming+' },
  ];

  const filteredPackages = selectedRegion === 'Phổ biến' 
    ? packages.filter(p => p.popular) 
    : packages.filter(p => p.region === selectedRegion);

  const handleZaloRedirect = (pkgName?: string) => {
    const message = pkgName ? `Chào ABTRIP, tôi muốn mua eSIM: ${pkgName}` : '';
    window.open(`https://zalo.me/0868320320?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <SEO 
        title="eSIM Quốc tế | Kết nối không giới hạn cùng ABTRIP"
        description="Giải pháp eSIM du lịch toàn cầu. Nhận mã QR tức thì, internet 4G/5G tốc độ cao tại hơn 130 quốc gia. Không phí chuyển vùng, không cần sim vật lý."
      />

      {/* Cinematic Hero Section */}
      <section className="relative pt-48 pb-40 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-950/40 to-white" />
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.2),transparent)]" />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-white/5 rounded-full" />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-white/5 rounded-full" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1 space-y-10 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 backdrop-blur-3xl rounded-full border border-white/10 shadow-2xl">
                <Zap className="w-5 h-5 text-abtrip-orange animate-pulse" />
                <span className="text-[10px] font-black text-white/70 uppercase tracking-[0.4em]">INSTANT CONNECTIVITY 2026</span>
              </div>
              <h1 className="text-7xl md:text-9xl font-black text-white leading-[0.8] tracking-tighter uppercase">
                 Tạm biệt <br /><span className="text-abtrip-orange italic font-serif lowercase">sim vật lý.</span>
              </h1>
              <p className="text-xl text-white/40 font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Quét mã QR - Kết nối 5G tức thì tại 180+ quốc gia. <br />Đẳng cấp kết nối cho những hành khách thông minh nhất.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-8 pt-6">
                 <button onClick={() => handleZaloRedirect()} className="px-14 py-7 bg-abtrip-orange text-white font-black rounded-3xl hover:bg-orange-600 transition-all shadow-2xl shadow-orange-500/30 uppercase text-xs tracking-widest flex items-center gap-4 group">
                    Mua eSIM Ngay <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition-transform" />
                 </button>
                 <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                       <div key={i} className="w-14 h-14 rounded-full border-4 border-gray-950 bg-gray-800 overflow-hidden shadow-2xl">
                          <img src={`https://i.pravatar.cc/100?img=${i+40}`} alt="User" />
                       </div>
                    ))}
                    <div className="pl-6 flex flex-col justify-center">
                       <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Active Sellers</p>
                       <p className="text-xs font-bold text-white uppercase tracking-widest">1,200+ Today</p>
                    </div>
                 </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="hidden lg:block flex-1 relative"
            >
               <div className="relative p-12 rounded-[5rem] bg-white/5 backdrop-blur-3xl border border-white/10 shadow-3xl overflow-hidden group">
                  <div className="absolute top-0 right-0 p-10 opacity-20">
                     <Wifi className="w-32 h-32 text-abtrip-orange" />
                  </div>
                  <div className="space-y-12 relative z-10">
                     <div className="space-y-4">
                        <h4 className="text-2xl font-black text-white uppercase tracking-tighter italic leading-none">Instant QR.</h4>
                        <p className="text-abtrip-orange font-black text-lg uppercase tracking-widest">Cài đặt trong 30 giây</p>
                     </div>
                     <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
                        <div className="space-y-2">
                           <ShieldCheck className="w-8 h-8 text-white/40" />
                           <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em]">Data Security</p>
                           <p className="text-xs font-bold text-white uppercase">Mã hóa 256-bit</p>
                        </div>
                        <div className="space-y-2">
                           <Globe className="w-8 h-8 text-white/40" />
                           <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em]">Coverage</p>
                           <p className="text-xs font-bold text-white uppercase">180+ Quốc gia</p>
                        </div>
                     </div>
                  </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Marketplace & Filters */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="bg-white rounded-[4rem] shadow-[0_48px_80px_-24px_rgba(0,0,0,0.1)] p-8 md:p-20 border border-gray-100">
           {/* Header Area */}
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
              <div className="space-y-6">
                 <h2 className="text-sm font-black text-abtrip-orange uppercase tracking-[0.3em]">eSIM Collection</h2>
                 <h3 className="text-5xl font-black text-abtrip-blue uppercase tracking-tighter leading-[0.9]">Gói cước <br /><span className="italic font-serif text-abtrip-orange lowercase">Phổ biến nhất.</span></h3>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                 {regions.map(region => (
                   <button
                     key={region}
                     onClick={() => setSelectedRegion(region)}
                     className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                       selectedRegion === region
                         ? 'bg-abtrip-blue text-white shadow-xl shadow-blue-900/20 scale-105'
                         : 'bg-gray-50 text-gray-400 hover:bg-white hover:text-abtrip-blue hover:shadow-lg hover:shadow-blue-900/5'
                     }`}
                   >
                     {region}
                   </button>
                 ))}
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <AnimatePresence mode="popLayout">
              {filteredPackages.map((pkg, idx) => (
                <motion.div 
                  key={pkg.country}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`group relative flex flex-col p-12 rounded-[4rem] border-2 transition-all duration-500 cursor-pointer ${pkg.popular ? 'border-abtrip-orange/30 bg-orange-50/10 shadow-2xl shadow-orange-950/5' : 'border-gray-50 bg-white hover:border-abtrip-blue/20 hover:shadow-2xl hover:shadow-blue-950/5'}`}
                  onClick={() => handleZaloRedirect(pkg.country)}
                >
                  {pkg.popular && (
                    <div className="absolute top-0 right-0 bg-abtrip-orange text-white text-[10px] font-black px-8 py-3 rounded-bl-3xl uppercase tracking-widest shadow-xl">
                       Bestseller
                    </div>
                  )}

                  <div className="mb-12 flex items-center justify-between">
                    <div className="w-20 h-20 bg-gray-50 rounded-[2rem] flex items-center justify-center group-hover:bg-abtrip-blue group-hover:text-white transition-all duration-500 shadow-inner">
                      <Globe className="w-10 h-10" />
                    </div>
                    <div className="text-right">
                       <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">{pkg.speed}</span>
                       <span className="text-xs font-black text-abtrip-orange uppercase tracking-tighter">Fast Connect</span>
                    </div>
                  </div>

                  <h3 className="text-3xl font-black text-abtrip-blue mb-2 group-hover:text-abtrip-orange transition-colors">{pkg.country}</h3>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-12">Global High Speed Roaming</p>
                  
                  <div className="space-y-6 mb-16 flex-grow">
                    {[
                       { label: 'Dung lượng', val: pkg.data, icon: Zap, color: 'text-abtrip-orange' },
                       { label: 'Thời hạn', val: pkg.duration, icon: CheckCircle2, color: 'text-green-500' }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center justify-between p-6 bg-white rounded-[2rem] border border-gray-100 shadow-sm group-hover:shadow-md transition-shadow">
                          <div className="flex items-center gap-4">
                             <item.icon className={`w-5 h-5 ${item.color}`} />
                             <span className="text-[11px] font-black text-abtrip-blue uppercase tracking-widest">{item.label}</span>
                          </div>
                          <span className="text-sm font-black text-gray-900">{item.val}</span>
                       </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-10 border-t border-gray-100 flex items-end justify-between overflow-hidden">
                     <div className="relative">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Giá trọn gói</span>
                        <div className="text-4xl font-black text-abtrip-blue group-hover:scale-110 transition-transform origin-left">{pkg.price}</div>
                     </div>
                     <button className="w-16 h-16 rounded-[2rem] bg-gray-950 text-white flex items-center justify-center hover:bg-abtrip-orange transition-all shadow-2xl group-hover:-rotate-12">
                        <ArrowRight className="w-7 h-7" />
                     </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
           </div>
        </div>
      </section>

      {/* Device Support Section - New */}
      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-10 text-center lg:text-left">
               <div className="inline-flex items-center gap-3 px-5 py-2 bg-blue-50 rounded-full">
                  <Smartphone className="w-5 h-5 text-abtrip-blue" />
                  <span className="text-[10px] font-black text-abtrip-blue uppercase tracking-widest">Device Compatibility</span>
               </div>
               <h3 className="text-5xl font-black text-abtrip-blue uppercase tracking-tighter leading-[0.9]">Máy của tôi có <br /><span className="italic font-serif text-abtrip-orange lowercase">hỗ trợ không?</span></h3>
               <p className="text-lg text-gray-500 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Hầu hết các thiết bị từ 2019 trở đi đều tích hợp công nghệ eSIM. Hãy kiểm tra danh sách nhanh của các hãng dưới đây.
               </p>
               <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                  <button onClick={() => handleZaloRedirect()} className="px-10 py-5 bg-gray-950 text-white font-black rounded-2xl hover:bg-abtrip-blue transition-all uppercase text-[10px] tracking-widest">Tra cứu chuyên sâu</button>
               </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
               {[
                 { brand: 'iPhone', models: 'XS, XR, 11/12/13/14/15/16', icon: Smartphone, color: 'bg-gray-50' },
                 { brand: 'Samsung', models: 'S20/21/22/23/24, Flip/Fold', icon: Tablet, color: 'bg-blue-50/50' },
                 { brand: 'Khác', models: 'Pixel 4+, iPad Air 3+, Surface Pro', icon: Laptop, color: 'bg-gray-50' }
               ].map((item, i) => (
                  <div key={i} className={`p-10 rounded-[3rem] ${item.color} space-y-6 border border-gray-100 hover:shadow-2xl hover:shadow-blue-900/5 transition-all text-center`}>
                     <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm text-abtrip-blue">
                        <item.icon className="w-8 h-8" />
                     </div>
                     <div>
                        <h4 className="text-xl font-black text-abtrip-blue uppercase tracking-tight">{item.brand}</h4>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-2">{item.models}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* 3 Steps Guide - Glass Card */}
      <section className="py-32 bg-gray-950 rounded-[5rem] mx-4 mb-32 overflow-hidden relative">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(251,146,60,0.1),transparent)]" />
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="max-w-3xl mx-auto mb-20 space-y-6">
               <h2 className="text-sm font-black text-abtrip-orange uppercase tracking-[0.3em]">Modern Setup</h2>
               <h3 className="text-6xl font-black text-white uppercase tracking-tighter leading-[0.9]">Kích hoạt tức thì <br /><span className="italic font-serif text-abtrip-orange lowercase text-5xl">chỉ với 3 bước.</span></h3>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
               {[
                 { step: "01", title: "Cá nhân hóa", desc: "Chọn quốc gia và gói dung lượng phù hợp với hành trình của bạn.", icon: Filter },
                 { step: "02", title: "Giao mã QR", desc: "Mã QR được gửi tức thì qua Email & Zalo ngay sau khi thanh toán.", icon: Zap },
                 { step: "03", title: "Kết nối 5G", desc: "Quét mã trong phần cài đặt và tận hưởng internet ngay khi hạ cánh.", icon: Wifi }
               ].map((item, i) => (
                 <div key={i} className="relative group">
                    <div className="text-9xl font-black text-white/5 absolute -top-12 -left-6 group-hover:text-white/10 transition-colors">0{item.step}</div>
                    <div className="relative p-12 bg-white/5 backdrop-blur-3xl rounded-[3.5rem] border border-white/10 shadow-2xl h-full flex flex-col items-center space-y-8">
                       <div className="w-20 h-20 rounded-[2.5rem] bg-abtrip-orange/10 text-abtrip-orange flex items-center justify-center group-hover:scale-110 transition-transform">
                          <item.icon className="w-10 h-10" />
                       </div>
                       <h4 className="text-2xl font-black text-white uppercase tracking-tight">{item.title}</h4>
                       <p className="text-white/40 font-medium leading-relaxed italic">"{item.desc}"</p>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Policy & Support Section */}
      <section className="pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="bg-abtrip-blue rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden shadow-3xl shadow-blue-950/40">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-400/10 to-transparent" />
            <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
               <div className="space-y-10">
                  <h3 className="text-5xl md:text-7xl font-black uppercase leading-[0.85] tracking-tighter">
                     An tâm tuyệt đối <br /><span className="text-abtrip-orange italic font-serif lowercase">với chính sách hoàn phí.</span>
                  </h3>
                  <div className="space-y-8 pt-4">
                     {[
                        "Hoàn trả 100% nếu không kích hoạt được do lỗi hệ thống.",
                        "Hỗ trợ kỹ thuật 24/7 trực tiếp từ chuyên viên Vân Anh.",
                        "Giá trọn gói, cam kết không phát sinh phí ẩn, phí chuyển vùng."
                     ].map((text, idx) => (
                        <div key={idx} className="flex gap-4">
                           <div className="w-6 h-6 rounded-full bg-abtrip-orange/20 flex items-center justify-center text-abtrip-orange shrink-0 mt-1">
                              <Check className="w-4 h-4" />
                           </div>
                           <p className="text-blue-100 font-medium leading-relaxed">{text}</p>
                        </div>
                     ))}
                  </div>
               </div>
               <div className="bg-white/5 backdrop-blur-3xl p-12 rounded-[4rem] border border-white/10 space-y-10 text-center">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto shadow-2xl">
                     <ShieldCheck className="w-12 h-12 text-abtrip-blue" />
                  </div>
                  <h4 className="text-2xl font-black uppercase tracking-tight">Cần hỗ trợ gấp?</h4>
                  <p className="text-white/40 font-medium italic leading-relaxed">
                     Đội ngũ kỹ thuật của chúng tôi luôn trực tuyến để xử lý các vấn đề cài đặt ngay lập tức cho bạn.
                  </p>
                  <button onClick={() => handleZaloRedirect()} className="w-full py-7 bg-white text-gray-950 font-black rounded-2xl hover:bg-abtrip-orange hover:text-white transition-all shadow-2xl uppercase text-[11px] tracking-widest flex items-center justify-center gap-4">
                     Chat Với Chuyên Viên <ArrowRight className="w-6 h-6 text-abtrip-orange" />
                  </button>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
