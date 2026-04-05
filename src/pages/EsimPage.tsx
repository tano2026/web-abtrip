import { Wifi, Globe, Smartphone, Zap, Check, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function EsimPage() {
  const packages = [
    { country: 'Châu Âu (33 Nước)', data: '10GB', duration: '15 Ngày', price: '450,000đ', popular: true },
    { country: 'Nhật Bản', data: '5GB', duration: '7 Ngày', price: '250,000đ', popular: false },
    { country: 'Hàn Quốc', data: 'Không giới hạn', duration: '5 Ngày', price: '320,000đ', popular: true },
    { country: 'Thái Lan', data: '15GB', duration: '8 Ngày', price: '150,000đ', popular: false },
    { country: 'Mỹ & Canada', data: '10GB', duration: '30 Ngày', price: '650,000đ', popular: false },
    { country: 'Toàn Cầu (130 Nước)', data: '5GB', duration: '15 Ngày', price: '850,000đ', popular: false },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-abtrip-blue overflow-hidden text-white">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6 font-bold text-xs text-blue-100 uppercase tracking-widest">
                <Zap className="w-4 h-4 text-abtrip-orange" />
                Kết nối ngay - Không lo chuyển vùng
              </div>
              <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
                eSIM Du Lịch <br />
                <span className="text-abtrip-orange">Giao QR Tức Thì</span>
              </h1>
              <p className="text-xl text-blue-100 mb-8 font-medium opacity-90">
                Giải pháp internet quốc tế ổn định bậc nhất. Quét mã QR, kích hoạt trong 30 giây và tận hưởng 4G/5G tốc độ cao tại hơn 130 quốc gia.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-abtrip-orange text-white font-bold rounded-2xl hover:bg-orange-600 transition-all shadow-lg shadow-orange-900/20">
                  Chọn gói cước ngay
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-abtrip-orange rounded-full blur-[120px] opacity-10 animate-pulse" />
              <div className="relative bg-white/5 backdrop-blur-xl p-8 rounded-[40px] border border-white/10 shadow-2xl">
                <img 
                  src="/abtrip_esim_convenience_real.png" 
                  alt="eSIM Convenience" 
                  className="rounded-3xl shadow-xl w-full"
                />
                <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-abtrip-orange">1</div>
                    <div className="text-[10px] text-blue-100 uppercase font-bold">Phút nhận mã</div>
                  </div>
                  <div className="border-x border-white/10">
                    <div className="text-2xl font-bold text-abtrip-orange">130+</div>
                    <div className="text-[10px] text-blue-100 uppercase font-bold">Quốc gia</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-abtrip-orange">4G/5G</div>
                    <div className="text-[10px] text-blue-100 uppercase font-bold">Tốc độ cao</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Packages Area */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-abtrip-orange uppercase tracking-[0.2em] mb-4">Mọi điểm đến - Một giải pháp</h2>
          <h3 className="text-4xl font-bold text-gray-900">Gói cước <span className="text-abtrip-blue font-serif italic">ưu đãi</span> nhất</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ y: -10 }}
              className={`bg-white rounded-[40px] p-10 border-2 transition-all shadow-sm relative overflow-hidden flex flex-col ${pkg.popular ? 'border-abtrip-orange shadow-xl shadow-orange-500/5' : 'border-gray-50'}`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-abtrip-orange text-white text-[10px] font-black px-4 py-2 rounded-bl-2xl uppercase tracking-widest">
                  Best Seller
                </div>
              )}
              <div className="mb-6 flex items-center justify-between">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <Globe className="w-6 h-6 text-abtrip-blue" />
                </div>
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-6">{pkg.country}</h3>
              
              <div className="flex items-baseline gap-1 mb-10">
                <span className="text-4xl font-black text-abtrip-orange">{pkg.price}</span>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                <div className="flex items-center text-gray-700 font-medium">
                  <div className="w-6 h-6 bg-green-50 rounded-full flex items-center justify-center mr-3">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  Dung lượng: <strong className="ml-1">{pkg.data}</strong>
                </div>
                <div className="flex items-center text-gray-700 font-medium">
                  <div className="w-6 h-6 bg-green-50 rounded-full flex items-center justify-center mr-3">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  Thời hạn: <strong className="ml-1">{pkg.duration}</strong>
                </div>
                <div className="flex items-center text-gray-700 font-medium">
                  <div className="w-6 h-6 bg-green-50 rounded-full flex items-center justify-center mr-3">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  Hỗ trợ: 24/7 (Vân Anh & Tiệp)
                </div>
              </div>

              <button className={`w-full py-4 font-bold rounded-2xl transition-all flex items-center justify-center gap-2 ${pkg.popular ? 'bg-abtrip-orange text-white shadow-lg shadow-orange-500/20' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}`}>
                Mua eSIM Ngay <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-gray-50 rounded-[60px] mx-4 mb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-black text-abtrip-blue mb-8 leading-tight">
                Không còn nỗi lo <br /> về chi phí chuyển vùng
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Tạm biệt việc tìm kiếm SIM tại sân bay hay lo lắng về phí Data chuyển vùng đắt đỏ. Với ABTRIP eSIM, Anh/Chị luôn chủ động kết nối ngay từ khi bánh xe máy bay chạm đường băng.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-abtrip-orange shrink-0" />
                  <span className="font-bold text-gray-900">Thanh toán an toàn</span>
                </div>
                <div className="flex items-start gap-3">
                  <Zap className="w-6 h-6 text-abtrip-orange shrink-0" />
                  <span className="font-bold text-gray-900">QR Code gửi ngay lập tức</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="aspect-square bg-white rounded-[40px] shadow-xl p-8 flex flex-col justify-center items-center text-center">
                <div className="text-4xl font-black text-abtrip-orange mb-2">99%</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Độ phủ sóng</div>
              </div>
              <div className="aspect-square bg-abtrip-blue rounded-[40px] shadow-xl p-8 flex flex-col justify-center items-center text-center text-white">
                <div className="text-4xl font-black text-abtrip-orange mb-2">5+</div>
                <div className="text-xs font-bold text-blue-100 uppercase tracking-widest">Triệu người dùng</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
