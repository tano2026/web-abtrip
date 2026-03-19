import { Shield, Target, Smartphone, Zap, Clock, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';

const props = [
  {
    icon: Shield,
    title: 'Booking Giữ Chỗ IATA',
    desc: 'Giữ chỗ (Hold Booking) chuẩn IATA trên hệ thống Amadeus. An toàn tuyệt đối, không rủi ro đọng vốn hay phạt ADM.',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50'
  },
  {
    icon: Target,
    title: 'Tối Ưu Tỷ Lệ Đậu Visa',
    desc: 'Phân tích hồ sơ 1:1 bởi chuyên gia. Không hứa hẹn "bao đậu" ảo, cam kết chuẩn bị hồ sơ tối ưu nhất theo barem LSQ.',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50'
  },
  {
    icon: Smartphone,
    title: 'eSIM Toàn Cầu',
    desc: 'Kết nối internet tốc độ cao tại hơn 150 quốc gia. Quét mã QR và sử dụng ngay trong 1 phút, không cần tháo sim vật lý.',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50'
  },
  {
    icon: Zap,
    title: 'Xử Lý Tức Thì',
    desc: 'Hệ thống kết nối trực tiếp với các hãng hàng không, đảm bảo vé được xuất ngay lập tức sau khi thanh toán.',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50'
  },
  {
    icon: Clock,
    title: 'Hỗ Trợ 24/7',
    desc: 'Đội ngũ chuyên viên Tiệp, Vân Anh, Linh luôn sẵn sàng hỗ trợ bạn trong mọi tình huống khẩn cấp.',
    color: 'text-rose-600',
    bgColor: 'bg-rose-50'
  },
  {
    icon: HeartHandshake,
    title: 'Quản Trị Rủi Ro',
    desc: 'Chúng tôi không chỉ bán vé, chúng tôi quản trị rủi ro cho hành trình của bạn từ Visa đến bảo hiểm du lịch.',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50'
  }
];

export default function ValueProps() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8">
          <div className="max-w-2xl text-center md:text-left">
            <h2 className="text-sm font-bold text-abtrip-blue uppercase tracking-[0.3em] mb-4">Giá trị cốt lõi</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight leading-tight">
              Tại sao hàng ngàn khách hàng <br /> tin dùng <span className="text-abtrip-blue">abtrip</span>?
            </h3>
          </div>
          <div className="h-px flex-1 bg-gray-100 hidden md:block mx-12" />
          <p className="text-gray-500 max-w-xs text-center md:text-left italic">
            "Chúng tôi không chỉ cung cấp dịch vụ, chúng tôi kiến tạo những hành trình không lo âu."
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {props.map((prop, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="flex gap-6">
                <div className={`shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center ${prop.bgColor} ${prop.color} group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm`}>
                  <prop.icon className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-abtrip-blue transition-colors">{prop.title}</h4>
                  <p className="text-gray-500 leading-relaxed text-sm">{prop.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
