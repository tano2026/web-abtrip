import { Plane, ShieldAlert, CheckCircle } from 'lucide-react';

export default function Combo() {
  return (
    <section id="combo" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-navy rounded-3xl overflow-hidden shadow-2xl relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold opacity-10 rounded-full blur-3xl -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 opacity-10 rounded-full blur-3xl -ml-20 -mb-20" />
          
          <div className="grid md:grid-cols-2 items-center relative z-10">
            <div className="p-10 md:p-16 text-white">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-gold/20 text-gold text-sm font-semibold mb-6">
                <Plane className="w-4 h-4 mr-2" /> Gói Tích Hợp Đặc Biệt
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Hỗ Trợ Booking Vé Khứ Hồi Chuẩn IATA
              </h2>
              <p className="text-gray-300 mb-8 text-lg">
                Đại sứ quán luôn yêu cầu vé máy bay khứ hồi khi nộp hồ sơ Visa. Đừng mạo hiểm mua vé thật khi chưa có kết quả!
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-gold mr-3 shrink-0" />
                  <span>Giữ chỗ (Hold booking) trên hệ thống Amadeus/GDS toàn cầu.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-gold mr-3 shrink-0" />
                  <span>Hành trình chuẩn xác, logic với lịch trình du lịch.</span>
                </li>
                <li className="flex items-start">
                  <ShieldAlert className="w-6 h-6 text-gold mr-3 shrink-0" />
                  <span>Tránh rủi ro mất tiền vé nếu trượt Visa.</span>
                </li>
              </ul>
              
              <a href="#lead-form" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-lg text-navy bg-gold hover:bg-yellow-500 transition-all">
                Đăng ký Gói Combo
              </a>
            </div>
            
            <div className="hidden md:block p-10">
              <img 
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=800" 
                alt="Airplane wing" 
                className="rounded-2xl shadow-lg border-4 border-white/10"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
