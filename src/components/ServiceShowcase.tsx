import { motion } from 'motion/react';
import { Plane, ShieldCheck, Map, Smartphone, CreditCard, Headphones } from 'lucide-react';

const services = [
  {
    title: 'Chuyên gia Hàng không',
    expert: 'Tiệp',
    description: 'Tối ưu đường bay, giữ chỗ Amadeus miễn phí, xử lý rủi ro ADM tuyệt đối.',
    icon: Plane,
    color: 'bg-blue-50 text-blue-600',
    features: ['Giữ chỗ 24h-48h', 'Hỗ trợ đổi vé nhanh', 'Tư vấn hành lý']
  },
  {
    title: 'Chuyên gia Di trú & Visa',
    expert: 'Vân Anh',
    description: 'Tỷ lệ đậu Visa cao nhất, hồ sơ chuẩn xác, hỗ trợ Hộ chiếu online & eSIM.',
    icon: ShieldCheck,
    color: 'bg-emerald-50 text-emerald-600',
    features: ['Visa 5 châu', 'eSIM tốc độ cao', 'Hộ chiếu nhanh']
  },
  {
    title: 'Chuyên gia Trải nghiệm',
    expert: 'Linh',
    description: 'Thiết kế lịch trình cá nhân hóa, Tour trọn gói đẳng cấp, tối ưu chi phí.',
    icon: Map,
    color: 'bg-orange-50 text-orange-600',
    features: ['Tour Tailor-made', 'Combo khách sạn', 'Vé tham quan']
  }
];

export default function ServiceShowcase() {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-abtrip-blue uppercase tracking-[0.2em] mb-4">Hệ sinh thái abtrip</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Đội ngũ chuyên gia <span className="text-abtrip-orange">tận tâm</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 flex flex-col"
            >
              <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                <service.icon className="w-8 h-8" />
              </div>
              
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Phụ trách bởi</span>
                <span className="px-2 py-1 bg-gray-100 rounded text-[10px] font-bold text-gray-900 uppercase">{service.expert}</span>
              </div>
              
              <h4 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h4>
              <p className="text-gray-600 mb-8 leading-relaxed">{service.description}</p>
              
              <div className="mt-auto space-y-3">
                {service.features.map((feature, fIndex) => (
                  <div key={fIndex} className="flex items-center text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-abtrip-orange mr-3" />
                    {feature}
                  </div>
                ))}
              </div>
              
              <button className="mt-8 w-full py-4 border border-gray-200 rounded-xl text-sm font-bold text-gray-900 hover:bg-abtrip-blue hover:text-white hover:border-abtrip-blue transition-all">
                Kết nối với {service.expert}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
