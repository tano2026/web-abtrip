import { ArrowRight, CheckCircle2, ShieldCheck, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-navy text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/80 to-navy" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Hộ Chiếu Trao Tay - <span className="text-gold">Visa Bao Đậu</span>.<br />
            Khởi đầu hành trình ngay hôm nay.
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
            Dịch vụ chuyên nghiệp, thủ tục tinh gọn, tiết kiệm 80% thời gian chờ đợi. Hỗ trợ booking vé máy bay nộp hồ sơ chuẩn xác.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <a href="#lead-form" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-lg text-navy bg-gold hover:bg-yellow-500 transition-all shadow-lg shadow-gold/20">
              Nhận Đánh Giá Hồ Sơ Miễn Phí
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-6 mb-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
              <span className="font-bold text-sm tracking-wider">IATA</span>
              <span className="text-xs">CERTIFIED</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
              <span className="font-bold text-sm tracking-wider">SCHENGEN</span>
              <span className="text-xs">EXPERT</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
              <span className="font-bold text-sm tracking-wider">US/UK/AUS</span>
              <span className="text-xs">SPECIALIST</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
              <ShieldCheck className="w-8 h-8 text-gold mb-4" />
              <h3 className="font-semibold text-lg mb-2">Hồ sơ phức tạp?</h3>
              <p className="text-gray-400 text-sm">Chúng tôi đơn giản hóa mọi thủ tục, chuẩn hóa giấy tờ theo đúng yêu cầu Đại sứ quán.</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
              <CheckCircle2 className="w-8 h-8 text-gold mb-4" />
              <h3 className="font-semibold text-lg mb-2">Sợ trượt tốn tiền?</h3>
              <p className="text-gray-400 text-sm">Phân tích hồ sơ 1:1, tối ưu tỷ lệ đậu cao nhất. Không nhận hồ sơ nếu không khả thi.</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
              <Clock className="w-8 h-8 text-gold mb-4" />
              <h3 className="font-semibold text-lg mb-2">Không có thời gian?</h3>
              <p className="text-gray-400 text-sm">Xử lý online 100% cho hộ chiếu, giao nhận tận nhà. Tiết kiệm tối đa thời gian đi lại.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
