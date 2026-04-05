import { motion } from 'motion/react';
import { ShieldCheck, Landmark, Building, Briefcase, Globe, Smartphone, Landmark as Bank, CreditCard, Wallet, Smartphone as App } from 'lucide-react';

export default function PartnerTrust() {
  const traditionalClients = [
    { name: 'Cơ quan Nhà nước', desc: 'Khối Đảng, Quốc hội, Chính phủ', icon: Landmark, color: 'bg-blue-600' },
    { name: 'Tập đoàn - Tổng Cty', desc: 'Các tập đoàn kinh tế trọng điểm', icon: Building, color: 'bg-abtrip-orange' },
    { name: 'Công ty Nước ngoài', desc: 'FDI & Doanh nghiệp quốc tế', icon: Globe, color: 'bg-blue-400' },
    { name: 'Công ty Du lịch', desc: 'Đại lý lữ hành liên kết', icon: Briefcase, color: 'bg-indigo-500' },
  ];

  const fintechPartners = [
    { name: 'Ngân hàng MB', icon: Bank, color: 'text-blue-600', bgColor: 'bg-blue-50', glowColor: 'shadow-blue-500/20' },
    { name: 'Bản Việt (BVB)', icon: Bank, color: 'text-red-600', bgColor: 'bg-red-50', glowColor: 'shadow-red-500/20' },
    { name: 'Ngân hàng SCB', icon: Bank, color: 'text-red-700', bgColor: 'bg-red-50', glowColor: 'shadow-red-700/20' },
    { name: 'Ví VTC Pay', icon: Wallet, color: 'text-blue-500', bgColor: 'bg-blue-50', glowColor: 'shadow-blue-400/20' },
    { name: 'Vimo', icon: CreditCard, color: 'text-pink-500', bgColor: 'bg-pink-50', glowColor: 'shadow-pink-500/20' },
    { name: 'Appota', icon: App, color: 'text-orange-500', bgColor: 'bg-orange-50', glowColor: 'shadow-orange-500/20' },
    { name: 'Gate.vn', icon: Smartphone, color: 'text-green-600', bgColor: 'bg-green-50', glowColor: 'shadow-green-600/20' },
    { name: 'Itel', icon: Smartphone, color: 'text-blue-400', bgColor: 'bg-blue-50', glowColor: 'shadow-blue-300/20' },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#00468C_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 rounded-full border border-blue-100 mb-8"
          >
            <ShieldCheck className="w-4 h-4 text-abtrip-blue" />
            <span className="text-[10px] font-black text-abtrip-blue uppercase tracking-[0.2em]">Hợp tác chiến lược - Kết nối tầm cỡ</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-black text-abtrip-blue mb-8 leading-[1.1] uppercase">
            HỆ SINH THÁI ĐỐI TÁC <br />
            <span className="text-abtrip-orange italic">TẦM CỠ & TIN CẬY</span>
          </h2>
          <p className="text-gray-500 font-medium text-lg leading-relaxed max-w-3xl mx-auto">
            ABTRIP tự hào là đơn vị cung ứng hạ tầng dịch vụ hàng không cốt lõi cho các đối tác chiến lược, hệ thống ngân hàng và khối cơ quan công quyền đầu não.
          </p>
        </div>

        {/* Row 1: Traditional Clients */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
            <span className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] px-4 whitespace-nowrap">KHỐI CƠ QUAN & TẬP ĐOÀN</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {traditionalClients.map((client, idx) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 text-center flex flex-col items-center"
              >
                <div className={`w-16 h-16 rounded-2xl ${client.color} text-white flex items-center justify-center mb-6 shadow-lg shadow-blue-500/10 group-hover:scale-110 transition-transform duration-500`}>
                  <client.icon className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-black text-abtrip-blue mb-2 transition-colors uppercase tracking-tight">{client.name}</h4>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest leading-relaxed">{client.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Row 2: Fintech Partners */}
        <div className="relative">
          <div className="absolute inset-0 bg-blue-50/50 rounded-[3rem] -inner shadow-inner pointer-events-none" />
          <div className="relative z-10 p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6 text-center md:text-left">
              <div>
                <h3 className="text-xl font-black text-abtrip-blue uppercase tracking-tighter mb-2">Đối tác Tài chính & Thanh toán</h3>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Hệ thống kết nối an toàn, bảo mật tuyệt đối</p>
              </div>
              <div className="h-px flex-1 bg-gray-200 hidden md:block mx-8" />
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4 text-abtrip-blue" />
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6">
              {fintechPartners.map((partner, idx) => (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -5 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className={`group relative flex flex-col items-center justify-center p-6 rounded-[2rem] bg-white border border-gray-100 hover:border-abtrip-blue hover:shadow-2xl ${partner.glowColor} transition-all duration-300 cursor-pointer overflow-hidden`}
                >
                  {/* Glassmorphism highlight effect on hover */}
                  <div className={`absolute inset-0 ${partner.bgColor} opacity-0 group-hover:opacity-40 transition-opacity`} />
                  
                  <div className={`relative z-10 w-14 h-14 flex items-center justify-center mb-4 ${partner.bgColor} rounded-2xl group-hover:scale-110 transition-all duration-500 shadow-sm border border-white`}>
                     <partner.icon className={`w-8 h-8 ${partner.color} opacity-80 group-hover:opacity-100 transition-all duration-500`} />
                  </div>
                  <span className="relative z-10 text-[10px] font-black uppercase text-center tracking-tight leading-tight text-gray-500 group-hover:text-abtrip-blue transition-colors max-w-[85px]">
                    {partner.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Banking Description */}
        <div className="mt-24 bg-gradient-to-br from-abtrip-blue to-blue-900 rounded-[3rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-blue-900/40">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-2/3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full mb-6 border border-white/10">
                <Smartphone className="w-3 h-3 text-abtrip-orange" />
                <span className="text-[8px] font-black uppercase tracking-widest">Tích hợp In-App đa nền tảng</span>
              </div>
              <h3 className="text-3xl font-black mb-6 uppercase tracking-tighter italic">Nền tảng công nghệ cho Banking & Fintech</h3>
              <p className="text-blue-100 font-medium text-lg leading-relaxed">
                Hệ thống API của abtrip hiện đang vận hành ổn định trên các siêu ứng dụng tài chính lớn nhất Việt Nam. Chúng tôi cung cấp giải pháp đặt vé liền mạch, bảo mật tuyệt đối và trải nghiệm người dùng tối ưu ngay trong ứng dụng ngân hàng và ví điện tử của đối tác.
              </p>
            </div>
            <div className="md:w-1/3 flex justify-center">
              <div className="relative group">
                <div className="absolute inset-0 bg-abtrip-orange/40 blur-3xl rounded-full group-hover:bg-abtrip-orange/60 transition-colors" />
                <img 
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=400" 
                  alt="Banking App Integration" 
                  className="w-52 h-auto rounded-[2.5rem] shadow-2xl relative z-10 rotate-6 group-hover:rotate-0 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
