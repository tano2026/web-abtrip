import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Plane, Map, FileText, Sparkles, Star, Calendar, ShieldCheck, MessageSquare, ArrowRight } from 'lucide-react';
import { destinations } from '../data/destinations';
import { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

export default function DestinationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [aiSuggestion, setAiSuggestion] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const destination = destinations.find(d => d.id === id);

  useEffect(() => {
    if (destination) {
      generateAiSuggestion();
    }
  }, [destination]);

  const generateAiSuggestion = async () => {
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Bạn là chuyên gia tư vấn du lịch kỳ cựu của abtrip với hơn 10 năm kinh nghiệm. 
        Hãy đưa ra những lưu ý "xương máu" và gợi ý tinh tế cho điểm đến: ${destination?.name}. 
        Yêu cầu:
        1. Tuyệt đối không xưng là AI. Hãy xưng là "Đội ngũ abtrip".
        2. Trình bày dưới dạng các gạch đầu dòng ngắn gọn, súc tích.
        3. Nội dung bao gồm: Thời điểm vàng, Trải nghiệm độc bản, và Bí kíp tiết kiệm/văn hóa.
        4. Giọng văn đẳng cấp, am hiểu, đáng tin cậy.`,
      });
      setAiSuggestion(response.text || '');
    } catch (error) {
      console.error('Error generating AI suggestion:', error);
      setAiSuggestion('Đội ngũ abtrip đang tổng hợp những kinh nghiệm mới nhất cho hành trình này. Vui lòng liên hệ trực tiếp để nhận tư vấn chuyên sâu.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleZaloRedirect = (specialist?: string) => {
    // Mock Zalo redirect - in production use real Zalo OA or personal links
    const zaloLink = "https://zalo.me/0901234567"; // Replace with actual abtrip Zalo
    window.open(zaloLink, '_blank');
  };

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Map className="w-10 h-10 text-gray-400" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Không tìm thấy địa điểm</h2>
          <p className="text-gray-500 mb-8">Hành trình này có thể đã thay đổi hoặc đang được cập nhật.</p>
          <button onClick={() => navigate('/')} className="px-8 py-3 bg-abtrip-blue text-white font-bold rounded-xl flex items-center gap-2 mx-auto">
            <ArrowLeft className="w-5 h-5" /> Quay lại trang chủ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Refined */}
      <div className="relative h-[70vh] overflow-hidden">
        <img 
          src={destination.image} 
          alt={destination.name} 
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-white" />
        
        <div className="absolute top-8 left-8 z-20">
          <button 
            onClick={() => navigate('/')}
            className="group p-3 bg-white/20 backdrop-blur-xl rounded-full text-white hover:bg-white hover:text-abtrip-blue transition-all border border-white/30"
          >
            <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="absolute bottom-20 left-8 right-8 z-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-4 py-1.5 bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-white/30">
                {destination.tag}
              </span>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-black/20 backdrop-blur-md rounded-full text-yellow-400 font-bold text-sm border border-white/10">
                <Star className="w-4 h-4 fill-yellow-400" />
                {destination.rating} / 5.0
              </div>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-gray-900 mb-8 tracking-tighter leading-[0.85]">
              {destination.name.split(',')[0]} <br />
              <span className="text-abtrip-orange">{destination.name.split(',')[1]}</span>
            </h1>
          </div>
        </div>
      </div>

      {/* Main Content - Clean Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Insights & Specialists */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* Description */}
            <div className="max-w-3xl">
              <p className="text-2xl text-gray-600 leading-relaxed font-medium">
                {destination.description}
              </p>
            </div>

            {/* Expert Insights Box */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gray-900 rounded-[3rem] p-10 md:p-14 text-white relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 right-0 p-12 opacity-10">
                <Sparkles className="w-48 h-48 text-abtrip-orange" />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-14 h-14 bg-abtrip-orange rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/20">
                    <Star className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black leading-none uppercase tracking-tighter">Kinh nghiệm từ abtrip</h2>
                    <p className="text-abtrip-orange font-bold text-xs uppercase tracking-[0.3em] mt-2">Hơn 10 năm đồng hành cùng du khách</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {isGenerating ? (
                    <div className="space-y-4 animate-pulse">
                      <div className="h-4 bg-white/10 rounded w-3/4"></div>
                      <div className="h-4 bg-white/10 rounded w-full"></div>
                      <div className="h-4 bg-white/10 rounded w-5/6"></div>
                    </div>
                  ) : (
                    <div className="text-xl text-gray-300 leading-relaxed whitespace-pre-line font-medium">
                      {aiSuggestion}
                    </div>
                  )}
                </div>

                <div className="mt-12 pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
                  <p className="text-gray-400 text-sm italic">
                    * Thông tin được cập nhật liên tục dựa trên phản hồi thực tế từ khách hàng.
                  </p>
                  <button 
                    onClick={() => handleZaloRedirect()}
                    className="px-10 py-5 bg-white text-gray-900 font-black rounded-2xl hover:bg-abtrip-orange hover:text-white transition-all shadow-xl flex items-center gap-3"
                  >
                    CHỐT LỊCH TRÌNH QUA ZALO <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Specialists Section */}
            <div>
              <div className="mb-12">
                <h3 className="text-4xl font-black text-gray-900 tracking-tighter uppercase mb-4">Đội ngũ chuyên gia hỗ trợ</h3>
                <div className="h-1.5 w-24 bg-abtrip-blue rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Tiệp */}
                <div className="group">
                  <div className="bg-gray-50 rounded-[2.5rem] p-8 border border-transparent hover:border-abtrip-blue hover:bg-white hover:shadow-2xl transition-all duration-500">
                    <div className="w-20 h-20 rounded-3xl bg-blue-100 flex items-center justify-center mb-8 group-hover:bg-abtrip-blue transition-colors">
                      <Plane className="w-10 h-10 text-abtrip-blue group-hover:text-white transition-colors" />
                    </div>
                    <h4 className="text-2xl font-black text-gray-900 mb-2">Tiệp</h4>
                    <p className="text-xs text-blue-600 font-bold uppercase tracking-widest mb-6">Chuyên gia Hàng không</p>
                    <p className="text-gray-600 leading-relaxed mb-8 min-h-[80px]">
                      {destination.advice.tiep}
                    </p>
                    <button 
                      onClick={() => handleZaloRedirect('Tiệp')}
                      className="w-full py-4 bg-white border-2 border-gray-200 text-gray-900 font-bold rounded-2xl hover:bg-abtrip-blue hover:border-abtrip-blue hover:text-white transition-all flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-5 h-5" /> Chat Zalo với Tiệp
                    </button>
                  </div>
                </div>

                {/* Linh */}
                <div className="group">
                  <div className="bg-gray-50 rounded-[2.5rem] p-8 border border-transparent hover:border-abtrip-orange hover:bg-white hover:shadow-2xl transition-all duration-500">
                    <div className="w-20 h-20 rounded-3xl bg-orange-100 flex items-center justify-center mb-8 group-hover:bg-abtrip-orange transition-colors">
                      <Map className="w-10 h-10 text-abtrip-orange group-hover:text-white transition-colors" />
                    </div>
                    <h4 className="text-2xl font-black text-gray-900 mb-2">Linh</h4>
                    <p className="text-xs text-orange-600 font-bold uppercase tracking-widest mb-6">Chuyên gia Trải nghiệm</p>
                    <p className="text-gray-600 leading-relaxed mb-8 min-h-[80px]">
                      {destination.advice.linh}
                    </p>
                    <button 
                      onClick={() => handleZaloRedirect('Linh')}
                      className="w-full py-4 bg-white border-2 border-gray-200 text-gray-900 font-bold rounded-2xl hover:bg-abtrip-orange hover:border-abtrip-orange hover:text-white transition-all flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-5 h-5" /> Chat Zalo với Linh
                    </button>
                  </div>
                </div>

                {/* Vân Anh */}
                <div className="group">
                  <div className="bg-gray-50 rounded-[2.5rem] p-8 border border-transparent hover:border-emerald-600 hover:bg-white hover:shadow-2xl transition-all duration-500">
                    <div className="w-20 h-20 rounded-3xl bg-emerald-100 flex items-center justify-center mb-8 group-hover:bg-emerald-600 transition-colors">
                      <FileText className="w-10 h-10 text-emerald-600 group-hover:text-white transition-colors" />
                    </div>
                    <h4 className="text-2xl font-black text-gray-900 mb-2">Vân Anh</h4>
                    <p className="text-xs text-emerald-600 font-bold uppercase tracking-widest mb-6">Chuyên gia Di trú</p>
                    <p className="text-gray-600 leading-relaxed mb-8 min-h-[80px]">
                      {destination.advice.vanAnh}
                    </p>
                    <button 
                      onClick={() => handleZaloRedirect('Vân Anh')}
                      className="w-full py-4 bg-white border-2 border-gray-200 text-gray-900 font-bold rounded-2xl hover:bg-emerald-600 hover:border-emerald-600 hover:text-white transition-all flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-5 h-5" /> Chat Zalo với Vân Anh
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Booking Sidebar - Fixed & Functional */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-8">
              <div className="bg-gray-900 rounded-[3rem] p-10 text-white shadow-2xl border border-white/5">
                <h3 className="text-3xl font-black mb-10 tracking-tighter uppercase">Thông tin chuyến đi</h3>
                
                <div className="space-y-8 mb-12">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-white/5 flex items-center justify-center border border-white/10">
                      <Calendar className="w-8 h-8 text-abtrip-orange" />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-1">Giá vé từ</p>
                      <p className="text-4xl font-black text-abtrip-orange tracking-tighter">{destination.price}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-white/5 flex items-center justify-center border border-white/10">
                      <ShieldCheck className="w-8 h-8 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-1">Bảo hiểm du lịch</p>
                      <p className="text-lg font-bold text-gray-200">Đã bao gồm trọn gói</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={() => handleZaloRedirect()}
                    className="w-full py-6 bg-abtrip-orange text-white font-black rounded-2xl hover:bg-orange-600 transition-all shadow-xl shadow-orange-900/40 text-lg tracking-widest uppercase"
                  >
                    ĐẶT CHUYẾN ĐI NGAY
                  </button>
                  <button 
                    onClick={() => handleZaloRedirect()}
                    className="w-full py-6 bg-white/5 text-white font-black rounded-2xl hover:bg-white/10 transition-all border border-white/10 text-lg tracking-widest uppercase"
                  >
                    NHẬN TƯ VẤN MIỄN PHÍ
                  </button>
                </div>

                <div className="mt-10 flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping" />
                  </div>
                  <p className="text-xs text-gray-400 font-medium">
                    <span className="text-white font-bold">3 chuyên viên</span> đang trực tuyến để hỗ trợ bạn chốt lịch trình nhanh nhất.
                  </p>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100 flex items-center gap-6">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                  <Star className="w-8 h-8 text-abtrip-orange" />
                </div>
                <div>
                  <h4 className="font-black text-gray-900 leading-none mb-1">Cam kết abtrip</h4>
                  <p className="text-xs text-gray-500">Tư vấn tận tâm, quản trị rủi ro tuyệt đối cho mọi hành trình.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
