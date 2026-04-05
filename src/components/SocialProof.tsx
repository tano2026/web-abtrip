import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Nguyễn Văn Hùng",
    role: "Doanh nhân",
    content: "Dịch vụ Visa của ABTRIP thực sự chuyên nghiệp. Em Vân Anh tư vấn rất kỹ về rủi ro, không hứa suông bao đậu nhưng hồ sơ ra cực nhanh.",
    avatar: "https://i.pravatar.cc/150?u=hung"
  },
  {
    name: "Lê Thị Lan",
    role: "Khách du lịch tự túc",
    content: "Mình rất an tâm khi đặt vé tại đây. Hệ thống GDS thật nên check được mã đặt chỗ ngay lập tức trên hãng, không sợ vé ảo.",
    avatar: "https://i.pravatar.cc/150?u=lan"
  },
  {
    name: "Trần Minh Đức",
    role: "Quản lý dự án",
    content: "Dùng eSIM của ABTRIP khi đi công tác Mỹ rất tiện. Vừa hạ cánh là có mạng ngay, giá lại rẻ hơn mua tại sân bay nhiều.",
    avatar: "https://i.pravatar.cc/150?u=duc"
  }
];

export default function SocialProof() {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-abtrip-orange uppercase tracking-[0.2em] mb-4">Lòng tin từ khách hàng</h2>
          <h3 className="text-4xl font-bold text-gray-900">Câu chuyện từ <span className="text-abtrip-blue font-serif italic">người thật</span></h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 relative group hover:shadow-xl transition-all duration-500"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-gray-100 group-hover:text-abtrip-orange/10 transition-colors" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, star) => (
                  <Star key={star} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-8 italic leading-relaxed">"{item.content}"</p>
              <div className="flex items-center gap-4">
                <img src={item.avatar} alt={item.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="font-bold text-gray-900">{item.name}</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
