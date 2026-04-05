import { motion } from 'motion/react';
import { BadgeCheck, MessageSquare, Phone, Globe, Shield } from 'lucide-react';

const experts = [
  {
    name: "Tiệp",
    role: "Senior Flight Analytics & GDS Expert",
    description: "Chuyên gia tối ưu hóa hành trình bay, xử lý các booking GDS phức tạp (Amadeus/Sabre). Đảm bảo giá vé tốt nhất và quản trị rủi ro hàng không.",
    image: "https://i.pravatar.cc/300?img=11",
    specialties: ["GDS Amadeus", "Sabre", "Ticketing", "Risk Management"],
    color: "from-blue-600 to-sky-400",
    zalo: "0788320320"
  },
  {
    name: "Vân Anh",
    role: "Global Visa & Immigration Director",
    description: "Cố vấn định cư và di trú với 10 năm kinh nghiệm. Chuyên sâu hồ sơ Visa khó, bảo lãnh và các thủ tục pháp lý quốc tế chuẩn xác.",
    image: "https://i.pravatar.cc/300?img=5",
    specialties: ["Visa US/EU", "Immigration", "Legal Advice", "Document Cleanup"],
    color: "from-abtrip-orange to-orange-400",
    zalo: "0528320320"
  },
  {
    name: "Linh",
    role: "Lifestyle & Luxury Travel Specialist",
    description: "Thiết kế những trải nghiệm du lịch cá nhân hóa, quản lý eSIM toàn cầu và các đặc quyền Hội viên Gold cao cấp nhất.",
    image: "https://i.pravatar.cc/300?img=26",
    specialties: ["Luxury Tours", "eSIM Global", "Membership", "Concierge"],
    color: "from-purple-600 to-indigo-400",
    zalo: "0528320320"
  }
];

export default function ExpertCards() {
  return (
    <section className="py-24 bg-abtrip-gray-bg relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] bg-blue-100/50 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-100/30 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-white rounded-full border border-gray-100 shadow-sm mb-6"
          >
            <Shield className="w-4 h-4 text-abtrip-blue" />
            <span className="text-[10px] font-black text-abtrip-blue uppercase tracking-[0.2em]">Đội ngũ đồng hành tin cậy</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-abtrip-blue mb-6">
            CHUYÊN GIA <span className="text-abtrip-orange">ĐỒNG HÀNH</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-500 font-medium leading-relaxed">
            Tại ABTRIP, chúng tôi tin rằng công nghệ chỉ là công cụ. Trái tim của mọi hành trình chính là sự tận tâm và am hiểu chuyên sâu của con người.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experts.map((expert, i) => (
            <motion.div 
              key={expert.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group glass p-4 rounded-[2.5rem] border border-white/50 shadow-2xl shadow-blue-900/5"
            >
              <div className="bg-white rounded-[2rem] overflow-hidden p-6 h-full flex flex-col">
                {/* Profile Header */}
                <div className="relative mb-8 pt-4">
                  <div className={`absolute -top-4 -left-4 w-28 h-28 bg-gradient-to-br ${expert.color} rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity`} />
                  <div className="relative flex items-center gap-5">
                    <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-4 border-white shadow-xl">
                      <img src={expert.image} alt={expert.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-2xl font-black text-abtrip-blue">{expert.name}</h3>
                        <BadgeCheck className="w-5 h-5 text-blue-500 fill-blue-50" />
                      </div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{expert.role}</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-500 text-sm font-medium leading-relaxed mb-8 flex-grow">
                  {expert.description}
                </p>

                {/* Specialties */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {expert.specialties.map(spec => (
                    <span key={spec} className="px-3 py-1 bg-gray-50 rounded-lg text-[9px] font-black text-gray-500 uppercase tracking-wider border border-gray-100">
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Contact CTA */}
                <div className="flex items-center gap-3 pt-6 border-t border-gray-50">
                   <a 
                    href={`https://zalo.me/${expert.zalo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-grow flex items-center justify-center gap-2 py-3.5 bg-abtrip-blue hover:bg-black text-white rounded-xl text-xs font-black transition-all group-hover:shadow-lg shadow-blue-900/10"
                   >
                    <MessageSquare className="w-4 h-4 text-abtrip-orange" /> TƯ VẤN ZALO
                   </a>
                   <a 
                    href={`tel:${expert.zalo}`}
                    className="w-12 h-12 flex items-center justify-center border border-gray-100 rounded-xl hover:bg-abtrip-orange hover:text-white transition-all text-gray-400"
                   >
                    <Phone className="w-4 h-4" />
                   </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
