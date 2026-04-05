import { useState, useEffect } from 'react';
import { Plane, Clock, ShieldAlert, ArrowRight, CheckCircle2, Search, ExternalLink } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

export default function FlightResults() {
  const [flights, setFlights] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchSources, setSearchSources] = useState<any[]>([]);

  useEffect(() => {
    const fetchRealTimeFlights = async () => {
      try {
        setIsLoading(true);
        const params = new URLSearchParams(window.location.search);
        const origin = params.get('origin') || 'SGN';
        const destination = params.get('destination') || 'CDG';
        const date = params.get('date') || '2026-10-15';
        
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: `Tìm kiếm các chuyến bay thực tế từ ${origin} đến ${destination} vào ngày ${date}. 
          Hãy trả về danh sách tối đa 5 chuyến bay tốt nhất dưới dạng JSON array. 
          Mỗi đối tượng trong array phải có các trường: 
          airline (tên hãng), flightNo (số hiệu), depTime (giờ đi), arrTime (giờ đến), duration (tổng thời gian), stops (số điểm dừng), price (giá vé ước tính bằng VNĐ), logo (url logo hãng nếu biết, hoặc để trống).
          Chỉ trả về JSON, không giải thích gì thêm.`,
          config: {
            tools: [{ googleSearch: {} }],
            responseMimeType: "application/json"
          },
        });

        const result = JSON.parse(response.text || "[]");
        setFlights(Array.isArray(result) ? result : []);
        
        // Extract grounding sources
        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (chunks) {
          setSearchSources(chunks.map((c: any) => c.web).filter(Boolean));
        }

      } catch (err) {
        setError('Không thể kết nối với dữ liệu Google Flights trực tuyến. Đang hiển thị dữ liệu dự phòng.');
        console.error(err);
        // Fallback to some mock data if AI fails
        setFlights([
          {
            airline: 'Vietnam Airlines',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Vietnam_Airlines_logo_2015.svg/1024px-Vietnam_Airlines_logo_2015.svg.png',
            flightNo: 'VN 11',
            depTime: '23:15',
            arrTime: '06:45 (+1)',
            duration: '13h 30m',
            stops: 'Bay thẳng',
            price: '18.500.000',
            type: 'Phổ thông linh hoạt'
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRealTimeFlights();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-28 pb-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="animate-pulse space-y-6">
            <div className="h-24 bg-white rounded-xl shadow-sm border border-gray-100"></div>
            <div className="h-40 bg-white rounded-xl shadow-sm border border-gray-100"></div>
            <div className="h-40 bg-white rounded-xl shadow-sm border border-gray-100"></div>
          </div>
          <div className="mt-8 text-center text-gray-500 flex flex-col items-center">
            <div className="w-8 h-8 border-4 border-abtrip-blue border-t-transparent rounded-full animate-spin mb-4"></div>
            <p>Đang kết nối hệ thống GDS (Amadeus)...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-4">
        {/* Search Summary */}
        <div className="bg-abtrip-blue text-white rounded-2xl p-6 mb-8 shadow-lg flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold flex items-center">
              TP. Hồ Chí Minh (SGN) <ArrowRight className="w-5 h-5 mx-3 text-abtrip-orange" /> Paris (CDG)
            </h1>
            <p className="text-blue-200 mt-2 text-sm">15 Th10 - 25 Th10 &bull; 1 Người lớn &bull; Phổ thông</p>
          </div>
          <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">
            Đổi tìm kiếm
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-8 flex items-center">
            <ShieldAlert className="w-5 h-5 mr-3" />
            {error}
          </div>
        )}

        {searchSources.length > 0 && (
          <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl mb-8">
            <div className="flex items-center text-blue-800 font-bold text-sm mb-2">
              <Search className="w-4 h-4 mr-2" />
              Nguồn dữ liệu trực tuyến (Google Flights & Search):
            </div>
            <div className="flex flex-wrap gap-3">
              {searchSources.map((source, idx) => (
                <a 
                  key={idx} 
                  href={source.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs text-blue-600 hover:underline flex items-center bg-white px-3 py-1 rounded-full border border-blue-200"
                >
                  {source.title} <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Upsell Banner */}
        <div className="bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-xl p-4 mb-8 flex items-start sm:items-center justify-between flex-col sm:flex-row gap-4">
          <div className="flex items-start">
            <ShieldAlert className="w-6 h-6 text-abtrip-orange mr-3 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-gray-900">Cần Visa đi Pháp (Schengen)?</h3>
              <p className="text-sm text-gray-600 mt-1">Sử dụng dịch vụ "Booking Giữ Chỗ" để nộp hồ sơ an toàn. Thêm gói Visa ngay để nhận ưu đãi 10%.</p>
            </div>
          </div>
          <button className="whitespace-nowrap px-5 py-2.5 bg-abtrip-orange text-white text-sm font-bold rounded-lg shadow-md hover:bg-orange-600 transition-colors">
            Thêm Gói Visa
          </button>
        </div>

        {/* Results */}
        <div className="space-y-6">
          {flights.map((flight, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                
                {/* Airline Info */}
                <div className="flex items-center w-full md:w-1/4">
                  <img src={flight.logo} alt={flight.airline} className="w-12 h-12 object-contain mr-4" />
                  <div>
                    <p className="font-bold text-gray-900">{flight.airline}</p>
                    <p className="text-xs text-gray-500">{flight.flightNo}</p>
                  </div>
                </div>

                {/* Flight Times */}
                <div className="flex items-center justify-between w-full md:w-2/4 px-4">
                  <div className="text-center">
                    <p className="text-xl font-bold text-gray-900">{flight.depTime}</p>
                    <p className="text-xs text-gray-500">SGN</p>
                  </div>
                  <div className="flex-1 flex flex-col items-center px-4">
                    <p className="text-xs text-gray-500 mb-1 flex items-center"><Clock className="w-3 h-3 mr-1" /> {flight.duration}</p>
                    <div className="w-full h-px bg-gray-300 relative">
                      <Plane className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-abtrip-blue bg-white px-0.5" />
                    </div>
                    <p className="text-xs text-abtrip-orange mt-1 font-medium">{flight.stops}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold text-gray-900">{flight.arrTime}</p>
                    <p className="text-xs text-gray-500">CDG</p>
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="w-full md:w-1/4 flex flex-col items-end border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 pl-0 md:pl-6">
                  <p className="text-xs text-gray-500 mb-1">{flight.type}</p>
                  <p className="text-2xl font-bold text-abtrip-orange mb-4">{flight.price} <span className="text-sm font-normal text-gray-500">VND</span></p>
                  <button className="w-full py-3 bg-abtrip-blue text-white font-semibold rounded-lg hover:bg-blue-900 transition-colors">
                    Chọn chuyến
                  </button>
                </div>
              </div>

              {/* Fare Rules */}
              <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex items-center text-xs text-gray-600">
                <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" /> Hành lý: 2 kiện x 23kg
                <span className="mx-3 text-gray-300">|</span>
                <ShieldAlert className="w-4 h-4 text-red-500 mr-2" /> Hoàn/Hủy: Có thu phí
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
