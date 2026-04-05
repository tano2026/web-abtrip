import AboutSection from '../components/AboutSection';
import SEO from '../components/SEO';
import { motion } from 'motion/react';
import { Target, Users2, Rocket } from 'lucide-react';

export default function AboutUs() {
  const values = [
    { icon: Target, title: 'Tầm nhìn', text: 'Trở thành biểu tượng tin cậy hàng đầu trong hệ sinh thái dịch vụ hàng không và di trú tại Việt Nam.' },
    { icon: Users2, title: 'Sứ mệnh', text: 'Kiến tạo những hành trình an tâm, chuyên nghiệp và tối ưu cho mọi đối tác và khách hàng.' },
    { icon: Rocket, title: 'Giá trị cốt lõi', text: 'Chuẩn chỉ trong nghiệp vụ - Linh hoạt trong giải pháp - Tận tâm trong phục vụ.' }
  ];

  return (
    <div className="bg-white min-h-screen">
      <SEO 
        title="Về chúng tôi | ABTRIP - Hệ sinh thái Hàng không chuyên nghiệp" 
        description="Tìm hiểu về ABTRIP - Đối tác chiến lược hàng đầu của các cơ quan Đảng, Chính phủ và các tập đoàn kinh tế lớn."
      />
      
      {/* Hero Header */}
      <div className="pt-32 pb-20 bg-abtrip-blue text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6"
          >
            VỀ CHÚNG TÔI
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
            className="text-blue-100 text-lg max-w-2xl mx-auto font-medium"
          >
            Hành trình 04 năm vươn tầm khẳng định vị thế đối tác chiến lược hàng đầu.
          </motion.p>
        </div>
      </div>

      <AboutSection />

      {/* Core Values Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-blue-900/5 text-center group hover:-translate-y-2 transition-transform border border-gray-100"
              >
                <div className="w-16 h-16 bg-blue-50 text-abtrip-blue rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-abtrip-blue group-hover:text-white transition-colors">
                  <v.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-4 uppercase tracking-wide">{v.title}</h3>
                <p className="text-gray-500 font-medium leading-relaxed">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Quote */}
      <section className="py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-6xl text-blue-100 font-serif mb-8 leading-none">“</div>
          <p className="text-2xl md:text-3xl font-black text-abtrip-blue leading-tight mb-8 italic">
            Chúng tôi không chỉ bán vé, chúng tôi kiến tạo niềm tin thông qua chuẩn mực nghiệp vụ cao nhất.
          </p>
          <div className="h-1 w-20 bg-abtrip-orange mx-auto rounded-full" />
        </div>
      </section>
    </div>
  );
}
