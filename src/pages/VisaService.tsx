import { useState } from 'react';
import { Globe2, FileCheck, PlaneTakeoff, CheckCircle2, ArrowRight } from 'lucide-react';

export default function VisaService() {
  const [country, setCountry] = useState('Schengen');
  const [step, setStep] = useState(1);

  const steps = [
    { id: 1, title: 'Đánh giá hồ sơ', icon: FileCheck, desc: 'Phân tích điểm mạnh/yếu 1:1' },
    { id: 2, title: 'Nhận Booking chờ', icon: PlaneTakeoff, desc: 'Giữ chỗ vé máy bay an toàn' },
    { id: 3, title: 'Nộp Lãnh sự', icon: Globe2, desc: 'Hoàn thiện & nộp hồ sơ chuẩn xác' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-abtrip-blue mb-4">Dịch Vụ Visa Chuyên Nghiệp</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Tối ưu tỷ lệ đậu với quy trình chuẩn hóa. Không cam kết ảo, chỉ cam kết chất lượng.
          </p>
        </div>

        {/* Country Selector */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-12">
          <label className="block text-sm font-semibold text-gray-700 mb-3">Chọn quốc gia bạn muốn đến</label>
          <div className="relative">
            <Globe2 className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-abtrip-blue" />
            <select 
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full pl-14 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-abtrip-orange focus:border-abtrip-orange outline-none font-bold text-gray-900 text-lg appearance-none cursor-pointer"
            >
              <option value="Schengen">Châu Âu (Khối Schengen)</option>
              <option value="US">Hoa Kỳ (Mỹ)</option>
              <option value="AUS">Úc / New Zealand</option>
              <option value="CAN">Canada</option>
              <option value="JP">Nhật Bản / Hàn Quốc</option>
            </select>
          </div>

          <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
            <h3 className="font-bold text-abtrip-blue mb-2 flex items-center">
              <CheckCircle2 className="w-5 h-5 mr-2 text-abtrip-orange" />
              Gói Visa {country} Bao Gồm:
            </h3>
            <ul className="space-y-2 text-gray-700 mt-4">
              <li className="flex items-start"><span className="text-green-500 mr-2">✓</span> Tư vấn lộ trình cá nhân hóa</li>
              <li className="flex items-start"><span className="text-green-500 mr-2">✓</span> Dịch thuật công chứng hồ sơ</li>
              <li className="flex items-start"><span className="text-green-500 mr-2">✓</span> Booking vé máy bay giữ chỗ (Không rủi ro)</li>
              <li className="flex items-start"><span className="text-green-500 mr-2">✓</span> Luyện phỏng vấn mô phỏng (Nếu có)</li>
            </ul>
            <button className="mt-6 w-full py-4 bg-abtrip-orange text-white font-bold rounded-xl hover:bg-orange-600 transition-colors shadow-lg shadow-abtrip-orange/20">
              Bắt đầu đánh giá hồ sơ
            </button>
          </div>
        </div>

        {/* Progress Tracker */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Quy Trình 3 Bước Tinh Gọn</h2>
          <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 rounded-full hidden md:block"></div>
            <div className="absolute top-1/2 left-0 w-1/3 h-1 bg-abtrip-orange -translate-y-1/2 rounded-full hidden md:block transition-all duration-500"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {steps.map((s) => (
                <div 
                  key={s.id} 
                  className={`flex flex-col items-center text-center p-6 rounded-2xl transition-all cursor-pointer ${
                    step === s.id ? 'bg-white shadow-lg border-2 border-abtrip-orange scale-105' : 'bg-white/50 border border-gray-200 hover:bg-white'
                  }`}
                  onClick={() => setStep(s.id)}
                >
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                    step === s.id ? 'bg-abtrip-orange text-white shadow-md' : 'bg-gray-100 text-gray-400'
                  }`}>
                    <s.icon className="w-8 h-8" />
                  </div>
                  <h3 className={`font-bold text-lg mb-2 ${step === s.id ? 'text-abtrip-blue' : 'text-gray-600'}`}>
                    Bước {s.id}: {s.title}
                  </h3>
                  <p className="text-sm text-gray-500">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
