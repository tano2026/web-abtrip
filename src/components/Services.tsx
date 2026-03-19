import { Book, Globe2, Check } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Dịch Vụ Cốt Lõi</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Giải pháp toàn diện cho mọi nhu cầu xuất nhập cảnh của bạn.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Passport Card */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
              <Book className="w-8 h-8 text-navy" />
            </div>
            <h3 className="text-2xl font-bold text-navy mb-4">Hộ Chiếu Online</h3>
            <p className="text-gray-600 mb-6">Làm hộ chiếu ngay tại nhà, không cần xếp hàng chờ đợi. Chúng tôi lo trọn gói từ A-Z.</p>
            <ul className="space-y-3 mb-8">
              {['Xử lý ảnh thẻ đúng chuẩn ICAO', 'Khai báo thông tin Cổng Dịch vụ công', 'Theo dõi tiến độ liên tục', 'Giao nhận hộ chiếu tận nhà'].map((item, i) => (
                <li key={i} className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-3 shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            <a href="#lead-form" className="block w-full text-center px-6 py-3 border-2 border-navy text-navy font-semibold rounded-lg hover:bg-navy hover:text-white transition-colors">
              Tư vấn Hộ chiếu
            </a>
          </div>

          {/* Visa Card */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gold text-navy text-xs font-bold px-3 py-1 rounded-bl-lg">
              BEST SELLER
            </div>
            <div className="w-14 h-14 bg-yellow-50 rounded-xl flex items-center justify-center mb-6">
              <Globe2 className="w-8 h-8 text-gold" />
            </div>
            <h3 className="text-2xl font-bold text-navy mb-4">Visa Toàn Cầu</h3>
            <p className="text-gray-600 mb-6">Chuyên xử lý hồ sơ khó, từng trượt. Cam kết tỷ lệ đậu cao nhất cho các nước phát triển.</p>
            <ul className="space-y-3 mb-8">
              {['Phân tích điểm mạnh/yếu hồ sơ 1:1', 'Hỗ trợ chứng minh tài chính/công việc', 'Luyện phỏng vấn mô phỏng thực tế', 'Dịch thuật công chứng chuẩn xác'].map((item, i) => (
                <li key={i} className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-3 shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            <a href="#lead-form" className="block w-full text-center px-6 py-3 bg-navy text-white font-semibold rounded-lg hover:bg-blue-900 transition-colors">
              Tư vấn Visa
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
