import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, Plane, Map, FileText, Sparkles, Star, 
  ShieldCheck, MessageSquare, ArrowRight, Quote,
  ChevronRight, BadgeCheck, Zap, Activity,
  Camera, Utensils, Info, MapPin, Users, Calendar,
  Building2, Palmtree, Mountain, Coffee, Wand2, Smartphone
} from 'lucide-react';
import { destinations } from '../data/destinations';
import { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

export default function DestinationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Basic State
  const [activeTab, setActiveTab] = useState('handbook');
  const [activeSubTab, setActiveSubTab] = useState('places');
  const [aiSuggestion, setAiSuggestion] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Planner State
  const [guests, setGuests] = useState(2);
  const [nights, setNights] = useState(4);
  const [hotelLevel, setHotelLevel] = useState<'threeStar' | 'fourStar' | 'fiveStar'>('fourStar');
  const [vibe, setVibe] = useState('relax');
  const [smartItinerary, setSmartItinerary] = useState<string>('');
  const [isGeneratingItinerary, setIsGeneratingItinerary] = useState(false);

  const destination = destinations.find(d => d.id === id);

  const [currentTime, setCurrentTime] = useState('');

  const getTimezoneOffset = (destId: string) => {
    const offsets: Record<string, number> = {
      'paris': 2, 'tokyo': 9, 'seoul': 9, 'bali': 8, 'bangkok': 7, 
      'phu-quoc': 7, 'singapore': 8, 'new-york': -4
    };
    return offsets[destId] || 7;
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const destTime = new Date(utc + (3600000 * getTimezoneOffset(id || '')));
      setCurrentTime(destTime.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', hour12: false }));
    }, 60000);
    
    // Initial set
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const destTime = new Date(utc + (3600000 * getTimezoneOffset(id || '')));
    setCurrentTime(destTime.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', hour12: false }));

    return () => clearInterval(timer);
  }, [id]);

  useEffect(() => {
    if (destination) {
      generateAiSuggestion();
    }
    window.scrollTo(0, 0);
  }, [destination]);

  const generateAiSuggestion = async () => {
    setIsGenerating(true);
    try {
      const apiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || '';
      if (!apiKey) throw new Error('API Key missing');
      const ai = new GoogleGenAI(apiKey);
      const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(`Bạn là một chuyên gia du lịch của abtrip cho hành trình: ${destination?.name}. Hãy đưa ra 3 lời khuyên "Bí mật địa phương" ngắn gọn, độc đáo. Phong cách: Thân thiện.`);
      const response = await result.response;
      setAiSuggestion(response.text() || '');
    } catch (error) {
      setAiSuggestion('Tận hưởng hành trình đáng nhớ tại ' + destination?.name + ' cùng abtrip.');
    } finally {
      setIsGenerating(false);
    }
  };

  const generateSmartItinerary = async () => {
    if (!destination) return;
    setIsGeneratingItinerary(true);
    try {
      const apiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || '';
      if (!apiKey) {
        setSmartItinerary('Bản kế hoạch của bạn đang được các chuyên gia chuẩn bị. Hãy nhắn Zalo để nhận ngay bản PDF chi tiết!');
        return;
      }
      const ai = new GoogleGenAI(apiKey);
      const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
      const prompt = `Bạn là "Kiến trúc sư hành trình" của abtrip. Hãy thiết kế một lịch trình thông minh tóm tắt cho ${destination.name}: Khách: ${guests}, Ngày: ${nights+1}, Khách sạn: ${hotelLevel}, Style: ${vibe}. Yêu cầu: 1. Tên hành trình kêu. 2. Tóm tắt hoạt động từng ngày cực súc tích. 3. Một "bí mật địa phương". Ngôn ngữ: Tiếng Việt.`;
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      setSmartItinerary(response.text() || '');
    } catch (error) {
      setSmartItinerary('Bản kế hoạch của bạn đang được các chuyên gia chuẩn bị. Hãy nhắn Zalo để nhận ngay bản PDF chi tiết!');
    } finally {
      setIsGeneratingItinerary(false);
    }
  };

  const calculateTotal = () => {
    if (!destination?.pricingMatrix) return 0;
    const { baseFlight, hotelNightly, dailyExpense, visaFee } = destination.pricingMatrix;
    const flightTotal = baseFlight * guests;
    const hotelTotal = hotelNightly[hotelLevel] * nights * Math.ceil(guests / 2);
    const expenseTotal = dailyExpense * (nights + 1) * guests;
    const visaTotal = visaFee * guests;
    return flightTotal + hotelTotal + expenseTotal + visaTotal;
  };

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(num);
  };

  const handleZaloRedirect = (specialist?: string) => {
    let phone = "0868320320"; // General
    if (specialist === 'Tiệp') phone = "0788320320";
    if (specialist === 'Vân Anh') phone = "0528320320";
    if (specialist === 'Linh') phone = "0868320320";
    
    // Construct message including smart plan
    const total = calculateTotal();
    const planSummary = `Chào abtrip, mình muốn tư vấn hành trình ${destination?.name}:
- Người: ${guests} | Ngày: ${nights+1}
- Hạng: ${hotelLevel} | Style: ${vibe}
- Dự toán: ${formatPrice(total)}`;
    
    const encodedMsg = encodeURIComponent(planSummary);
    const zaloLink = `https://zalo.me/${phone}?text=${encodedMsg}`;
    window.open(zaloLink, '_blank');
  };

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-black text-gray-900">Đang cập nhật hành trình...</h2>
      </div>
    );
  }

  const subTabs = [
    { id: 'places', label: 'Điểm phải ghé', icon: MapPin, color: 'text-orange-500', bgColor: 'bg-orange-50' },
    { id: 'food', label: 'Món phải thử', icon: Utensils, color: 'text-emerald-500', bgColor: 'bg-emerald-50' },
    { id: 'photos', label: 'Góc sống ảo', icon: Camera, color: 'text-pink-500', bgColor: 'bg-pink-50' },
    { id: 'notes', label: 'Cần lưu ý', icon: Info, color: 'text-blue-500', bgColor: 'bg-blue-50' },
  ];

  // Mocked Quick Stats for Premium look
  const getQuickStats = () => {
    const stats: Record<string, any> = {
      'paris': { time: '12h 30m', visa: 'Schengen', weather: '15-22°C', moon: 'Tháng 4-6' },
      'tokyo': { time: '6h 15m', visa: 'E-Visa', weather: '18-25°C', moon: 'Tháng 10-11' },
      'seoul': { time: '5h 30m', visa: 'C-3-9', weather: '12-20°C', moon: 'Tháng 3-5' },
      'bali': { time: '4h 50m', visa: 'Miễn phí', weather: '27-30°C', moon: 'Tháng 5-9' },
      'bangkok': { time: '1h 50m', visa: 'Miễn phí', weather: '28-33°C', moon: 'Quanh năm' },
      'phu-quoc': { time: '1h 05m', visa: 'Nội địa', weather: '26-29°C', moon: 'Tháng 11-4' },
      'singapore': { time: '3h 20m', visa: 'Miễn phí', weather: '26-31°C', moon: 'Quanh năm' },
    };
    return stats[id || ''] || { time: '---', visa: 'Tư vấn', weather: '---', moon: 'Liên hệ' };
  };

  const quickStats = getQuickStats();

  // Helper for budget breakdown
  const getBudgetBreakdown = () => {
    if (!destination?.pricingMatrix) return [];
    const { baseFlight, hotelNightly, dailyExpense, visaFee } = destination.pricingMatrix;
    const flight = baseFlight * guests;
    const hotel = hotelNightly[hotelLevel] * nights * Math.ceil(guests / 2);
    const expense = dailyExpense * (nights + 1) * guests;
    const visa = visaFee * guests;
    const total = flight + hotel + expense + visa;
    
    return [
      { label: 'Hàng không & Visa', value: flight + visa, color: 'bg-blue-500', icon: Plane },
      { label: 'Lưu trú (Hotel)', value: hotel, color: 'bg-orange-500', icon: Building2 },
      { label: 'Chi tiêu dự phòng', value: expense, color: 'bg-emerald-500', icon: Utensils }
    ].map(item => ({ ...item, percent: (item.value / total) * 100 }));
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden">
      
      {/* Visual Header / Hero */}
      <div className="relative h-[85vh] w-full group overflow-hidden bg-black">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 15, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
          src={destination.image} 
          alt={destination.name} 
          className="w-full h-full object-cover opacity-90"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-black/30" />
        
        {/* Navigation Bar overlay */}
        <div className="absolute top-8 left-0 right-0 z-30 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <button 
              onClick={() => navigate('/')}
              className="group flex items-center gap-3 px-6 py-3 bg-white/20 backdrop-blur-3xl rounded-2xl text-white hover:bg-white hover:text-abtrip-blue transition-all border border-white/20"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-extrabold uppercase text-[10px] tracking-widest">Trở về</span>
            </button>
            <div className="flex items-center gap-4">
              <span className="px-4 py-1.5 bg-abtrip-orange/90 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg shadow-orange-500/30">
                {destination.tag}
              </span>
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="absolute bottom-24 left-0 right-0 z-20 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="max-w-4xl"
              >
                <div className="flex items-center gap-3 mb-8">
                   <div className="px-4 py-1.5 bg-white/10 backdrop-blur-3xl border border-white/20 rounded-full flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                      <span className="text-[10px] font-black text-white uppercase tracking-widest">Live: Đang có 12 người cùng xem</span>
                   </div>
                   <div className="px-4 py-1.5 bg-abtrip-orange text-white rounded-full text-[10px] font-black uppercase tracking-widest">
                      {destination.tag}
                   </div>
                </div>
                
                <h1 className="text-6xl md:text-11xl font-black text-white mb-8 tracking-tighter leading-[0.8] uppercase drop-shadow-2xl">
                  {destination.name.split(',')[0]} <br />
                  <span className="text-abtrip-orange/90 italic font-medium lowercase tracking-normal text-4xl md:text-8xl">{destination.name.split(',')[1] || ''}</span>
                </h1>
                
                <p className="text-xl md:text-3xl font-medium text-white/80 tracking-tight max-w-2xl leading-tight drop-shadow-lg font-display">
                  {destination.marketingHook || 'Khám phá hành trình đầy cảm hứng cùng abtrip.'}
                </p>
              </motion.div>

              {/* Quick Glance Stats Bar */}
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-black/40 backdrop-blur-3xl border border-white/10 rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10 min-w-[280px] lg:min-w-[650px] shadow-2xl"
              >
                {[
                  { label: 'Local Time', val: currentTime, icon: Calendar, sub: 'Bây giờ' },
                  { label: 'Thị thực', val: quickStats.visa, icon: FileText, sub: 'Hỗ trợ A-Z' },
                  { label: 'Mùa đẹp', val: quickStats.moon, icon: Star, sub: 'Best Time' },
                  { label: 'Thời tiết', val: quickStats.weather, icon: Activity, sub: 'Hiện tại' }
                ].map((s, i) => (
                  <div key={i} className="space-y-1 md:space-y-2">
                    <div className="flex items-center gap-2 text-white/40">
                      <s.icon className="w-3.5 h-3.5" />
                      <span className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em]">{s.label}</span>
                    </div>
                    <div>
                      <p className="text-white font-black text-sm md:text-base uppercase tracking-tight">{s.val}</p>
                      <p className="text-[7px] md:text-[8px] font-bold text-white/30 uppercase tracking-widest mt-0.5">{s.sub}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Interaction Bar */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-3xl border-b border-gray-100 py-5 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex gap-10 items-center">
            {[
              { id: 'handbook', label: 'Cẩm nang hành trình' },
              { id: 'experts', label: 'Gặp gỡ chuyên gia' },
              { id: 'booking', label: 'Smart Trip Planner' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-[11px] font-black uppercase tracking-widest transition-all relative py-2 ${activeTab === tab.id ? 'text-abtrip-blue' : 'text-gray-400 hover:text-gray-900'}`}
              >
                {tab.label}
                {activeTab === tab.id && <motion.div layoutId="underline" className="absolute -bottom-1 left-0 right-0 h-1 bg-abtrip-blue rounded-full" />}
              </button>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Có 8 người cũng đang xem trang này</span>
            </div>
            <button onClick={() => handleZaloRedirect()} className="bg-abtrip-blue text-white px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-800 transition-all shadow-xl shadow-blue-500/10">
              Nhắn tin tư vấn ngay
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-24 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          
          {/* Main Body */}
          <div className="lg:col-span-12">
            
            <AnimatePresence mode="wait">
              {/* Handbook Section */}
              {activeTab === 'handbook' && (
                <motion.section 
                  key="handbook"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-16"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                    <div className="lg:col-span-8 space-y-24">
                      {/* Magazine Intro */}
                      <div className="max-w-3xl space-y-10">
                        <div className="flex items-center gap-4">
                           <div className="h-px w-12 bg-abtrip-orange" />
                           <span className="text-[10px] font-black text-abtrip-orange uppercase tracking-[0.3em]">Editor's Choice</span>
                        </div>
                        <h2 className="text-5xl md:text-8xl font-black text-abtrip-blue uppercase leading-[0.9] tracking-tighter">Hành trình mang <br />đậm dấu ấn cá nhân</h2>
                        <p className="text-gray-500 font-medium text-lg md:text-2xl leading-relaxed first-letter:text-6xl md:first-letter:text-7xl first-letter:font-black first-letter:text-abtrip-blue first-letter:mr-3 first-letter:float-left">
                          {destination.description}
                        </p>
                      </div>

                      {/* AI Secrets Section - Magazine Style */}
                      <div className="relative p-12 md:p-20 bg-gray-950 rounded-[4rem] text-white overflow-hidden group">
                         <div className="absolute top-0 right-0 w-96 h-96 bg-abtrip-orange/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
                         <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-12">
                               <Wand2 className="w-6 h-6 text-abtrip-orange animate-pulse" />
                               <h3 className="text-xs font-black uppercase tracking-[0.4em] text-abtrip-orange/80">Local Secrets by AI</h3>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-1 gap-12">
                               {isGenerating ? (
                                 <div className="space-y-4 animate-pulse">
                                    <div className="h-4 bg-white/10 rounded w-3/4" />
                                    <div className="h-4 bg-white/10 rounded w-1/2" />
                                 </div>
                               ) : (
                                 <div className="text-2xl md:text-3xl font-medium leading-snug italic text-blue-50/90 whitespace-pre-line font-display">
                                    "{aiSuggestion}"
                                 </div>
                               )}
                            </div>
                            
                            <div className="mt-16 pt-8 border-t border-white/10 flex items-center gap-6">
                               <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center"><Sparkles className="w-5 h-5 text-abtrip-orange" /></div>
                               <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Gợi ý được cá nhân hóa bởi Gemini 1.5 Flash</p>
                            </div>
                         </div>
                      </div>

                      {/* Explore Tabs - Redesigned */}
                      <div className="space-y-12">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-8">
                           <h3 className="text-3xl font-black text-abtrip-blue uppercase tracking-tighter">Khám phá {destination.name.split(',')[0]}</h3>
                           <div className="flex gap-4">
                              {subTabs.map((tab) => (
                                <button
                                  key={tab.id}
                                  onClick={() => setActiveSubTab(tab.id)}
                                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                                    activeSubTab === tab.id 
                                    ? 'bg-abtrip-blue text-white shadow-xl shadow-blue-500/20 scale-110' 
                                    : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                                  }`}
                                >
                                  <tab.icon className="w-5 h-5" />
                                </button>
                              ))}
                           </div>
                        </div>

                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeSubTab}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-10"
                          >
                             {activeSubTab === 'places' && destination.mustVisit?.map((item, i) => (
                                <div key={i} className="group cursor-default">
                                   <div className="relative mb-6 overflow-hidden rounded-3xl aspect-[4/3] bg-gray-100">
                                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                                      <div className="absolute inset-0 flex items-center justify-center text-8xl font-black text-gray-200 group-hover:text-white/20 transition-colors">0{i+1}</div>
                                   </div>
                                   <h4 className="text-xl font-black text-gray-950 uppercase tracking-tight mb-2 group-hover:text-abtrip-orange transition-colors">{item}</h4>
                                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Must Visit Destination</p>
                                </div>
                             ))}
                             {activeSubTab === 'food' && destination.mustEat?.map((item, i) => (
                                <div key={i} className="flex items-start gap-6 p-8 bg-gray-50 rounded-[2.5rem] hover:bg-white hover:shadow-xl transition-all">
                                   <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 shadow-sm"><Utensils className="w-6 h-6" /></div>
                                   <div>
                                      <h4 className="text-lg font-black text-gray-950 uppercase tracking-tight mb-1">{item}</h4>
                                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Culinary Excellence</p>
                                   </div>
                                </div>
                             ))}
                             {activeSubTab === 'photos' && destination.photoSpots?.map((item, i) => (
                                <div key={i} className="flex items-center gap-6 group">
                                   <div className="w-20 h-20 rounded-full border-2 border-dashed border-gray-200 flex items-center justify-center group-hover:border-pink-300 transition-colors shrink-0">
                                      <Camera className="w-6 h-6 text-gray-300 group-hover:text-pink-500 transition-colors" />
                                   </div>
                                   <span className="text-lg font-black text-gray-950 uppercase tracking-tight">{item}</span>
                                </div>
                             ))}
                             {activeSubTab === 'notes' && (
                                <div className="col-span-2 space-y-6">
                                   {destination.travelNotes?.map((item, i) => (
                                     <div key={i} className="flex items-center gap-6 p-6 border-b border-gray-100 last:border-0 hover:bg-blue-50/30 transition-colors rounded-2xl">
                                        <div className="w-2 h-2 rounded-full bg-abtrip-blue" />
                                        <p className="text-sm font-bold text-gray-600 uppercase tracking-tight">{item}</p>
                                     </div>
                                   ))}
                                </div>
                             )}
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      {/* Travel Essentials Integration */}
                      <div className="mt-20">
                         <div className="flex items-center gap-4 mb-10">
                           <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Hành trang của bạn</h3>
                           <div className="h-px flex-1 bg-gray-100" />
                         </div>
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                              { title: 'eSIM Du Lịch', desc: `Kết nối 4G/5G tại ${destination.name.split(',')[0]}`, icon: Smartphone, link: '/esim', cta: 'Mua ngay' },
                              { title: 'Tư vấn Visa', desc: `Thủ tục ${quickStats.visa} nhanh chóng`, icon: ShieldCheck, link: '/visa', cta: 'Tìm hiểu' },
                              { title: 'Bảo hiểm du lịch', desc: 'An tâm 24/7 trên mọi nẻo đường', icon: BadgeCheck, link: '#', cta: 'Liên hệ' }
                            ].map((s, i) => (
                              <div key={i} className="p-8 rounded-[2.5rem] bg-white border border-gray-100 hover:shadow-2xl hover:shadow-blue-900/5 transition-all group">
                                 <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-abtrip-blue group-hover:text-white transition-all"><s.icon className="w-6 h-6 text-abtrip-blue group-hover:text-white" /></div>
                                 <h4 className="font-black text-gray-900 uppercase tracking-tighter mb-2">{s.title}</h4>
                                 <p className="text-xs text-gray-400 font-bold mb-8">{s.desc}</p>
                                 <button onClick={() => navigate(s.link)} className="text-[10px] font-black uppercase tracking-[0.2em] text-abtrip-blue hover:text-abtrip-orange flex items-center gap-2 transition-colors">
                                    {s.cta} <ArrowRight className="w-3 h-3" />
                                 </button>
                              </div>
                            ))}
                         </div>
                      </div>
                    </div>
                    
                    {/* Sidebar Area */}
                    <div className="lg:col-span-4 space-y-12">
                       <div className="bg-gray-50 rounded-[3rem] p-10 border border-gray-100">
                          <h3 className="text-xl font-black mb-8 uppercase tracking-tighter">Liên hệ trực tiếp</h3>
                          <div className="space-y-6">
                             <button onClick={() => handleZaloRedirect()} className="w-full flex items-center justify-between p-6 bg-white rounded-3xl border border-gray-100 hover:border-abtrip-blue transition-all group">
                                <div className="flex items-center gap-4">
                                   <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-abtrip-blue group-hover:bg-abtrip-blue group-hover:text-white transition-all">
                                      <MessageSquare className="w-6 h-6" />
                                   </div>
                                   <div className="text-left">
                                      <p className="text-xs font-black uppercase text-gray-400">Trò chuyện</p>
                                      <p className="font-bold text-gray-900">Zalo Tư Vấn</p>
                                   </div>
                                </div>
                                <ArrowRight className="w-5 h-5 text-gray-300" />
                             </button>
                          </div>
                       </div>
                    </div>
                  </div>
                </motion.section>
              )}

              {/* Smart Planner Section */}
              {activeTab === 'booking' && (
                <motion.section 
                  key="planner"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  className="space-y-16"
                >
                  <div className="flex flex-col items-center text-center max-w-3xl mx-auto gap-6 mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-2xl text-abtrip-blue">
                      <Wand2 className="w-5 h-5 animate-bounce" />
                      <span className="text-xs font-black uppercase tracking-widest">Smart Planner v2.0</span>
                    </div>
                    <h2 className="text-6xl font-black text-abtrip-blue uppercase tracking-tighter leading-tight">Thiết kế hành trình <br />theo phong cách riêng</h2>
                    <p className="text-gray-500 font-medium text-lg">Tự tay thiết kế dự kiến chi tiết và nhận lịch trình thông minh từ AI chỉ trong nháy mắt.</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Interactive Controls */}
                    <div className="lg:col-span-7 space-y-10">
                      <div className="bg-white rounded-[3.5rem] p-12 border border-gray-100 shadow-2xl shadow-blue-900/5 space-y-14">
                        
                        {/* Guests & Nights */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                           <div className="space-y-6">
                             <div className="flex items-center gap-3">
                               <Users className="w-5 h-5 text-abtrip-blue" />
                               <span className="text-sm font-black uppercase tracking-widest">Số khách du lịch: {guests}</span>
                             </div>
                             <input 
                               type="range" min="1" max="10" 
                               value={guests} 
                               onChange={(e) => setGuests(parseInt(e.target.value))}
                               className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-abtrip-blue" 
                             />
                           </div>
                           <div className="space-y-6">
                             <div className="flex items-center gap-3">
                               <Calendar className="w-5 h-5 text-abtrip-blue" />
                               <span className="text-sm font-black uppercase tracking-widest">Số đêm lưu trú: {nights}</span>
                             </div>
                             <input 
                               type="range" min="1" max="15" 
                               value={nights} 
                               onChange={(e) => setNights(parseInt(e.target.value))}
                               className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-abtrip-blue" 
                             />
                           </div>
                        </div>

                        {/* Hotel Selection */}
                        <div className="space-y-8">
                           <div className="flex items-center gap-3">
                             <Building2 className="w-5 h-5 text-abtrip-blue" />
                             <span className="text-sm font-black uppercase tracking-widest">Tiêu chuẩn khách sạn / resort:</span>
                           </div>
                           <div className="grid grid-cols-3 gap-4">
                              {[
                                { id: 'threeStar', label: '3 SAO', desc: 'Tiết kiệm & ấm cúng' },
                                { id: 'fourStar', label: '4 SAO', desc: 'Cao cấp & Tiện nghi' },
                                { id: 'fiveStar', label: '5 SAO', desc: 'Sang trọng & Tuyệt mỹ' }
                              ].map((h) => (
                                <button
                                  key={h.id}
                                  onClick={() => setHotelLevel(h.id as any)}
                                  className={`p-6 rounded-3xl border-2 transition-all text-center group ${hotelLevel === h.id ? 'border-abtrip-blue bg-blue-50' : 'border-gray-50 bg-gray-50 hover:border-gray-200'}`}
                                >
                                   <p className={`font-black text-xs uppercase mb-1 ${hotelLevel === h.id ? 'text-abtrip-blue' : 'text-gray-400'}`}>{h.label}</p>
                                   <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">{h.desc}</p>
                                </button>
                              ))}
                           </div>
                        </div>

                        {/* Trip Vibe */}
                        <div className="space-y-8">
                           <div className="flex items-center gap-3">
                             <Zap className="w-5 h-5 text-abtrip-blue" />
                             <span className="text-sm font-black uppercase tracking-widest">Phong cách hành trình:</span>
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              {[
                                { id: 'relax', label: 'Nghỉ dưỡng', icon: Palmtree },
                                { id: 'adventure', label: 'Khám phá', icon: Mountain },
                                { id: 'business', label: 'Yên tĩnh', icon: Coffee }
                              ].map((v) => (
                                <button
                                  key={v.id}
                                  onClick={() => setVibe(v.id)}
                                  className={`flex items-center gap-4 p-5 rounded-3xl border-2 transition-all group ${vibe === v.id ? 'border-abtrip-orange bg-orange-50' : 'border-gray-50 bg-gray-50 hover:border-gray-200'}`}
                                >
                                   <v.icon className={`w-5 h-5 ${vibe === v.id ? 'text-abtrip-orange' : 'text-gray-400'}`} />
                                   <span className={`font-black text-[10px] uppercase tracking-widest ${vibe === v.id ? 'text-abtrip-orange' : 'text-gray-400'}`}>{v.label}</span>
                                </button>
                              ))}
                           </div>
                        </div>
                      </div>

                      {/* AI Itinerary Box */}
                      <div className="bg-gray-900 rounded-[3.5rem] p-12 text-white relative overflow-hidden">
                         <div className="absolute top-0 right-0 p-8">
                            <Sparkles className="w-8 h-8 text-abtrip-orange opacity-20" />
                         </div>
                         <div className="relative z-10 space-y-8">
                            <div className="flex items-center justify-between">
                               <h3 className="text-2xl font-black uppercase tracking-tighter italic">Lịch trình Magic gợi ý bởi AI</h3>
                               <button 
                                 onClick={generateSmartItinerary}
                                 disabled={isGeneratingItinerary}
                                 className="px-6 py-2.5 bg-abtrip-orange text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all disabled:opacity-50"
                               >
                                 {isGeneratingItinerary ? 'Đang phác thảo...' : 'Tạo lịch trình ngay'}
                               </button>
                            </div>
                            
                            {smartItinerary ? (
                              <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-sm text-blue-50/80 leading-relaxed font-medium whitespace-pre-line border-t border-white/10 pt-8"
                              >
                                {smartItinerary}
                              </motion.div>
                            ) : (
                              <div className="h-[200px] flex flex-col items-center justify-center text-center opacity-30">
                                 <Wand2 className="w-12 h-12 mb-4" />
                                 <p className="text-xs uppercase font-black tracking-widest">Nhấn nút "Tạo lịch trình" để nhận ý tưởng từ chuyên gia AI</p>
                              </div>
                            )}
                         </div>
                      </div>
                    </div>

                    {/* Result Card */}
                    <div className="lg:col-span-5">
                       <div className="sticky top-40 space-y-8">
                          <div className="bg-white rounded-[3.5rem] p-12 border border-gray-100 shadow-2xl shadow-blue-900/5 relative overflow-hidden group">
                             <div className="flex items-center gap-3 mb-10">
                                <Activity className="w-5 h-5 text-abtrip-blue" />
                                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Dự toán cá nhân hóa</h4>
                             </div>
                             
                             <div className="space-y-10 mb-12">
                                <div>
                                   <div className="flex items-baseline gap-2">
                                      <p className="text-6xl font-black tracking-tighter text-abtrip-blue">{formatPrice(calculateTotal()).split('đ')[0]}</p>
                                      <span className="text-2xl font-black text-abtrip-blue/30 italic">VND</span>
                                   </div>
                                   <p className="text-[10px] font-bold uppercase text-gray-400 tracking-widest mt-2 italic">Tổng chi phí dự kiến ({guests} khách • {nights + 1} ngày)</p>
                                </div>
                                
                                {/* Budget Visualization */}
                                <div className="space-y-6">
                                   <div className="h-3 w-full bg-gray-50 rounded-full overflow-hidden flex">
                                      {getBudgetBreakdown().map((item, i) => (
                                        <div key={i} className={`${item.color} h-full transition-all duration-1000`} style={{ width: `${item.percent}%` }} />
                                      ))}
                                   </div>
                                   <div className="grid grid-cols-1 gap-4">
                                      {getBudgetBreakdown().map((item, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100/50">
                                           <div className="flex items-center gap-3">
                                              <div className={`w-8 h-8 rounded-xl ${item.color} flex items-center justify-center text-white`}><item.icon className="w-4 h-4" /></div>
                                              <div>
                                                 <p className="text-[9px] font-black uppercase tracking-tight text-gray-500">{item.label}</p>
                                                 <p className="text-xs font-bold text-gray-950">{formatPrice(item.value)}</p>
                                              </div>
                                           </div>
                                           <span className="text-[10px] font-black text-gray-400">{Math.round(item.percent)}%</span>
                                        </div>
                                      ))}
                                   </div>
                                </div>
                             </div>

                             <button 
                               onClick={() => handleZaloRedirect()}
                               className="w-full py-6 bg-abtrip-blue text-white font-black rounded-3xl hover:bg-abtrip-orange transition-all flex items-center justify-center gap-3 shadow-2xl shadow-blue-500/20 uppercase text-xs tracking-widest"
                             >
                               <MessageSquare className="w-5 h-5" /> Gửi cấu hình báo giá chi tiết
                             </button>
                             
                             <div className="mt-8 flex items-center justify-center gap-4">
                                <div className="flex -space-x-3">
                                   {[1,2,3].map(i => (
                                     <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200" />
                                   ))}
                                </div>
                                <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">6 khách hàng vừa nhận dự toán này</p>
                             </div>
                          </div>
                       </div>
                    </div>
                  </div>
                </motion.section>
              )}

              {/* Experts Section */}
              {activeTab === 'experts' && (
                <motion.section 
                  key="experts"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-16"
                >
                  <div className="text-center md:text-left">
                    <h3 className="text-6xl font-black text-abtrip-blue uppercase tracking-tighter mb-6">Đội ngũ luôn <br />sẵn sàng hỗ trợ</h3>
                    <p className="text-gray-400 font-bold uppercase text-xs tracking-widest">Không phải robot, chúng mình là những người bạn am hiểu</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[
                      { name: 'Tiệp', role: 'Chuyên viên Hàng không', desc: destination.advice.tiep, icon: Plane, color: 'blue' },
                      { name: 'Linh', role: 'Cố vấn Trải nghiệm', desc: destination.advice.linh, icon: Map, color: 'orange' },
                      { name: 'Vân Anh', role: 'Hỗ trợ Visa & Thủ tục', desc: destination.advice.vanAnh, icon: ShieldCheck, color: 'emerald' }
                    ].map((expert) => (
                      <motion.div
                        key={expert.name}
                        whileHover={{ y: -8 }}
                        className="p-10 rounded-[3.5rem] bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-2xl hover:shadow-blue-900/5 transition-all text-center group"
                      >
                        <div className={`w-20 h-20 rounded-3xl bg-${expert.color}-100 flex items-center justify-center mb-10 mx-auto group-hover:scale-110 transition-transform`}>
                          <expert.icon className={`w-10 h-10 text-${expert.color}-600`} />
                        </div>
                        <h4 className="text-3xl font-black text-gray-950 mb-2">{expert.name}</h4>
                        <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-8">{expert.role}</p>
                        <p className="text-[15px] text-gray-600 font-bold leading-relaxed mb-10 min-h-[120px]">
                          "{expert.desc}"
                        </p>
                        <button 
                          onClick={() => handleZaloRedirect(expert.name)}
                          className="w-full py-5 bg-white border-2 border-gray-100 text-gray-900 font-extrabold rounded-3xl hover:bg-abtrip-blue hover:text-white hover:border-abtrip-blue transition-all flex items-center justify-center gap-3 text-[11px] uppercase tracking-widest shadow-sm"
                        >
                          <MessageSquare className="w-5 h-5" /> Trò chuyện cùng {expert.name}
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </motion.section>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Sticky Booking/CTA Bar - Refined & Contextual */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 md:bottom-8 left-0 md:left-1/2 md:-translate-x-1/2 z-50 w-full max-w-4xl px-0 md:px-4"
      >
        <div className="bg-gray-900/95 md:bg-gray-900/90 backdrop-blur-3xl rounded-none md:rounded-[3rem] p-4 md:p-6 border-t md:border border-white/10 shadow-2xl flex items-center justify-between gap-4 md:gap-6">
          <div className="flex items-center gap-4 md:gap-10 pl-4 md:pl-8">
            <div>
              <p className="text-[8px] md:text-[9px] font-black uppercase text-white/40 tracking-widest mb-1">
                {activeTab === 'booking' ? 'ƯỚC TÍNH' : 'GIÁ TỪ'}
              </p>
              <div className="flex items-baseline gap-2">
                <p className="text-xl md:text-3xl font-black text-white tracking-tighter">
                  {activeTab === 'booking' ? formatPrice(calculateTotal()).split('đ')[0] : destination.price.split('đ')[0]}
                </p>
                <span className="text-[10px] font-black text-white/20 italic">VND</span>
              </div>
            </div>
            
            <div className="hidden sm:block h-10 w-px bg-white/10" />
            
            <div className="hidden sm:flex items-center gap-4 text-white/60">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold tracking-tight uppercase">Live Advice</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pr-2 md:pr-0">
             <button 
               onClick={() => setActiveTab('booking')}
               className="hidden md:block px-6 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full font-black text-[10px] uppercase tracking-widest transition-all"
             >
                Tùy chỉnh
             </button>
             <button 
               onClick={() => handleZaloRedirect()}
               className="flex-1 md:flex-none flex items-center justify-center gap-3 py-4 md:py-5 px-8 md:px-12 bg-abtrip-orange text-white rounded-2xl md:rounded-full font-black text-[11px] md:text-xs uppercase tracking-widest hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20"
             >
               Tư vấn ngay <ArrowRight className="w-4 h-4" />
             </button>
          </div>
        </div>
      </motion.div>

    </div>
  );
}
