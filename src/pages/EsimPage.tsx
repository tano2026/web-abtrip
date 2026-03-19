import { Wifi, Globe, Smartphone, Zap, Check } from 'lucide-react';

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
    <div className="min-h-screen bg-gray-50 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-2xl mb-6">
            <Wifi className="w-8 h-8" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-abtrip-blue mb-4">eSIM Du Lịch Toàn Cầu</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Quét mã QR và kết nối internet tốc độ cao ngay khi hạ cánh. Không cần tháo lắp SIM vật lý.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start">
            <Zap className="w-8 h-8 text-abtrip-orange mr-4 shrink-0" />
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Kích hoạt tức thì</h3>
              <p className="text-sm text-gray-600">Nhận mã QR qua email trong 1 phút sau khi thanh toán.</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start">
            <Globe className="w-8 h-8 text-abtrip-orange mr-4 shrink-0" />
            <div>
              <h3 className="font-bold text-gray-900">Phủ sóng rộng</h3>
              <p className="text-sm text-gray-600">Kết nối ổn định với các nhà mạng hàng đầu tại điểm đến.</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start">
            <Smartphone className="w-8 h-8 text-abtrip-orange mr-4 shrink-0" />
            <div>
              <h3 className="font-bold text-gray-900">Giữ số gốc</h3>
              <p className="text-sm text-gray-600">Vẫn nhận được tin nhắn OTP và cuộc gọi từ SIM chính.</p>
            </div>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Gói cước phổ biến</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg, idx) => (
              <div key={idx} className={`bg-white rounded-2xl p-6 border-2 transition-all hover:shadow-lg relative overflow-hidden ${pkg.popular ? 'border-abtrip-orange shadow-md' : 'border-gray-100'}`}>
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-abtrip-orange text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                    HOT
                  </div>
                )}
                <h3 className="text-xl font-bold text-abtrip-blue mb-4">{pkg.country}</h3>
                <div className="flex items-end mb-6">
                  <span className="text-3xl font-black text-gray-900">{pkg.price}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-gray-700">
                    <Check className="w-5 h-5 text-green-500 mr-2" /> Dung lượng: <strong className="ml-1">{pkg.data}</strong>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <Check className="w-5 h-5 text-green-500 mr-2" /> Thời hạn: <strong className="ml-1">{pkg.duration}</strong>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <Check className="w-5 h-5 text-green-500 mr-2" /> Tốc độ: 4G/5G
                  </li>
                </ul>
                <button className={`w-full py-3 font-bold rounded-xl transition-colors ${pkg.popular ? 'bg-abtrip-orange text-white hover:bg-orange-600' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                  Mua & Nhận QR ngay
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
