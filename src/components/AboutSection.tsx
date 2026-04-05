import { motion } from 'motion/react';
import { Shield, Award, Building2, Globe2, CheckCircle2 } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Abstract Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[120px] -translate-y-1/2 opacity-60" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-50 rounded-full blur-[100px] translate-y-1/2 opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 rounded-full border border-blue-100 mb-8">
              <Shield className="w-4 h-4 text-abtrip-blue" />
              <span className="text-[10px] font-black text-abtrip-blue uppercase tracking-[0.2em]">Khơi nguồn giá trị - Kết nối hành trình</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-abtrip-blue mb-8 leading-[1.1]">
              VỊ THẾ <span className="text-abtrip-orange italic">CHIẾN LƯỢC</span> <br />
              NIỀM TIN BỀN VỮNG
            </h2>

            <div className="space-y-6 text-lg text-gray-600 font-medium leading-relaxed">
              <p>
                Công ty TNHH Thương mại Du lịch và Dịch vụ Hàng không <span className="text-abtrip-blue font-black">ABTRIP</span> khẳng định vị thế là đối tác chiến lược hàng đầu trong lĩnh vực dịch vụ hàng không, lữ hành và thủ tục visa chuyên nghiệp.
              </p>
              <p>
                Với nền tảng chuyên môn sâu sắc và sự thấu hiểu môi trường vận hành đặc thù, ABTRIP tự hào là đơn vị tin cậy đồng hành cùng <span className="text-gray-900 font-bold">khối cơ quan Trung ương Đảng, Quốc hội, Chính phủ</span>, các Tổ chức Chính trị - Xã hội và hệ thống Ngân hàng, Tập đoàn kinh tế đa quốc gia.
              </p>
              <p>
                Tại ABTRIP, mỗi hành trình đều được kiến tạo dựa trên <span className="text-abtrip-blue font-bold underline decoration-abtrip-orange decoration-2 underline-offset-4">tiêu chuẩn nghiệp vụ chuẩn chỉ</span>, sự linh hoạt vượt trội và cam kết tối ưu hóa giá trị, mang lại sự an tâm tuyệt đối cho quý đối tác trên mọi phương diện.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 rounded-xl">
                  <Building2 className="w-6 h-6 text-abtrip-blue" />
                </div>
                <div>
                  <h4 className="font-black text-abtrip-blue text-sm uppercase mb-1">Hạ tầng</h4>
                  <p className="text-xs text-gray-500 font-bold">Văn phòng trực tiếp tại <br />Nhà ga T1 & T2 Nội Bài</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-50 rounded-xl">
                  <Award className="w-6 h-6 text-abtrip-orange" />
                </div>
                <div>
                  <h4 className="font-black text-abtrip-orange text-sm uppercase mb-1">Uy tín</h4>
                  <p className="text-xs text-gray-500 font-bold">Phục vụ hàng đầu <br />Khối Nhà nước & Tập đoàn</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image/Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-900/20 border-8 border-white">
              <img 
                src="/images/about-strategic.png" 
                alt="Aviation Excellence" 
                className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-abtrip-blue/40 to-transparent" />
              
              {/* Overlay Card */}
              <div className="absolute bottom-10 left-10 right-10 glass p-8 rounded-3xl border border-white/40">
                <div className="flex items-center gap-6">
                  <div className="text-5xl font-black text-white">04+</div>
                  <div className="text-sm font-bold text-white/90 leading-tight uppercase tracking-widest">
                    Năm kiến tạo <br /> & phục vụ hàng đầu
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-abtrip-orange/10 rounded-full blur-2xl animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
