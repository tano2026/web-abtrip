import { useState, FormEvent, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plane, FileText, Map, Search, Calendar, Users, 
  ArrowRightLeft, Smartphone, ChevronDown, Sparkles, 
  TrendingUp, CheckCircle2, ArrowRight,
  Globe, Fingerprint, Rocket, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import AirportSelect from './AirportSelect';
import { airports, Airport } from '../data/airports';
import { getUserLocation, getNearestAirport } from '../utils/geo';
import { getLunarDate } from '../utils/lunar';
import LunarCalendar from './LunarCalendar';
import PassengerMenu from './PassengerMenu';

export default function HeroSearch() {
  const [activeTab, setActiveTab] = useState<'flight' | 'tour' | 'visa' | 'esim'>('flight');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Unified Dropdown State
  const [openDropdown, setOpenDropdown] = useState<'departure' | 'return' | 'passengers' | null>(null);

  // Flight states
  const [itinerary, setItinerary] = useState<'one-way' | 'round-trip'>('round-trip');
  const [origin, setOrigin] = useState<Airport | null>(null);
  const [destination, setDestination] = useState<Airport | null>(airports.find(a => a.code === 'SGN') || null);
  const [departureDate, setDepartureDate] = useState('2026-04-08');
  const [returnDate, setReturnDate] = useState('2026-05-03');
  const [passengers, setPassengers] = useState({ adt: 1, chd: 0, inf: 0 });

  // Tour/Visa/eSIM states
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function initGeo() {
      const location = await getUserLocation();
      if (location) {
        const nearest = getNearestAirport(location.city, location.countryCode, airports);
        setOrigin(nearest);
      } else {
        setOrigin(airports.find(a => a.code === 'HAN') || null);
      }
    }
    initGeo();
  }, []);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (activeTab === 'visa') { navigate('/visa'); return; }
    if (activeTab === 'esim') { navigate('/esim'); return; }
    if (activeTab === 'tour') { navigate('/tours'); return; }

    if (!origin || !destination) return;
    setIsLoading(true);

    const formatDate = (dateStr: string) => {
      const [year, month, day] = dateStr.split('-');
      return `${day}-${month}-${year}`;
    };

    const params = new URLSearchParams({
      startPoint: origin.code,
      endPoint: destination.code,
      itinerary: itinerary === 'round-trip' ? '2' : '1',
      departDate: formatDate(departureDate),
      returnDate: itinerary === 'round-trip' ? formatDate(returnDate) : '',
      adt: passengers.adt.toString(),
      chd: passengers.chd.toString(),
      inf: passengers.inf.toString()
    });

    setTimeout(() => {
      setIsLoading(false);
      window.location.href = `https://abtrip.vn/flight/searchResult?${params.toString()}`;
    }, 600);
  };

  const tabs = [
    { id: 'flight', label: 'Vé máy bay', icon: Plane },
    { id: 'tour', label: 'Tour Du lịch', icon: Map },
    { id: 'visa', label: 'Dịch vụ Visa', icon: FileText },
    { id: 'esim', label: 'eSIM Quốc tế', icon: Smartphone },
  ] as const;

  const formatDateDisplay = (dateStr: string) => {
    const [y, m, d] = dateStr.split('-');
    return `${d}/${m}/${y}`;
  };

  return (
    <div id="search-hub" className="w-full max-w-6xl mx-auto px-4 -mt-20 relative z-30">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/95 backdrop-blur-3xl rounded-[3rem] p-1.5 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] border border-white/50"
      >
        {/* Tab Selection */}
        <div className="flex p-1 bg-gray-50/80 rounded-[2.5rem] gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 relative flex items-center justify-center gap-2 py-3 px-2 rounded-[2rem] transition-all duration-500 group ${
                activeTab === tab.id ? 'bg-abtrip-blue text-white shadow-xl' : 'text-gray-400 hover:text-abtrip-blue'
              }`}
            >
              <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-abtrip-orange' : 'group-hover:text-abtrip-orange'}`} />
              <span className="text-[10px] font-black uppercase tracking-widest hidden sm:block">{tab.label}</span>
              {activeTab === tab.id && <Sparkles className="w-3 h-3 text-abtrip-orange animate-pulse" />}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="p-4 lg:p-6">
          <form onSubmit={handleSearch}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="min-h-[80px] flex items-center"
              >
                {activeTab === 'flight' ? (
                  <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                    {/* Origin & Destination */}
                    <div className="lg:col-span-4 grid grid-cols-12 items-center gap-2 bg-gray-50/50 rounded-2xl p-2 border border-gray-100/50">
                      <div className="col-span-5">
                         <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest ml-3 mb-1 block">Từ</span>
                         <AirportSelect label="" value={origin} onChange={setOrigin} placeholder="Điểm đi" type="origin" />
                      </div>
                      <div className="col-span-2 flex justify-center">
                         <button type="button" onClick={() => { const temp = origin; setOrigin(destination); setDestination(temp); }} className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-abtrip-blue hover:text-abtrip-orange transition-colors"><ArrowRightLeft className="w-4 h-4" /></button>
                      </div>
                      <div className="col-span-5 text-right">
                         <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest mr-3 mb-1 block">Đến</span>
                         <AirportSelect label="" value={destination} onChange={setDestination} placeholder="Điểm đến" type="destination" />
                      </div>
                    </div>

                    {/* Dates & Passengers with CUSTOM DROPDOWNS */}
                    <div className="lg:col-span-6 grid grid-cols-3 gap-2 h-full">
                       {/* Departure Date */}
                       <div className="relative">
                          <div 
                            onClick={() => setOpenDropdown(openDropdown === 'departure' ? null : 'departure')}
                            className={`h-full bg-gray-50/50 rounded-2xl p-3 border border-gray-100/50 cursor-pointer hover:bg-white hover:shadow-md transition-all group ${openDropdown === 'departure' ? 'ring-2 ring-abtrip-orange/20 bg-white shadow-md' : ''}`}
                          >
                              <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1 group-hover:text-abtrip-orange">Ngày đi</span>
                              <div className="flex flex-col">
                                <span className="text-[11px] font-black text-abtrip-blue">{formatDateDisplay(departureDate)}</span>
                                <span className="text-[8px] font-bold text-gray-400">Âm: {getLunarDate(departureDate)}</span>
                              </div>
                          </div>
                          <AnimatePresence>
                            {openDropdown === 'departure' && (
                              <LunarCalendar 
                                label="Ngày khởi hành"
                                selectedDate={departureDate} 
                                onSelect={setDepartureDate} 
                                onClose={() => setOpenDropdown(null)} 
                              />
                            )}
                          </AnimatePresence>
                       </div>

                       {/* Return Date */}
                       <div className="relative">
                          <div 
                            onClick={() => itinerary === 'round-trip' && setOpenDropdown(openDropdown === 'return' ? null : 'return')}
                            className={`h-full bg-gray-50/50 rounded-2xl p-3 border border-gray-100/50 cursor-pointer hover:bg-white hover:shadow-md transition-all group ${itinerary === 'one-way' ? 'opacity-20 pointer-events-none' : ''} ${openDropdown === 'return' ? 'ring-2 ring-abtrip-orange/20 bg-white shadow-md' : ''}`}
                          >
                              <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1 group-hover:text-abtrip-orange">Ngày về</span>
                              <div className="flex flex-col">
                                <span className="text-[11px] font-black text-abtrip-blue">{itinerary === 'round-trip' ? formatDateDisplay(returnDate) : "--/--/--"}</span>
                                <span className="text-[8px] font-bold text-gray-400">Âm: {itinerary === 'round-trip' ? getLunarDate(returnDate) : "--/--"}</span>
                              </div>
                          </div>
                          <AnimatePresence>
                            {openDropdown === 'return' && (
                              <LunarCalendar 
                                label="Ngày về (Khứ hồi)"
                                selectedDate={returnDate} 
                                onSelect={setReturnDate} 
                                onClose={() => setOpenDropdown(null)} 
                              />
                            )}
                          </AnimatePresence>
                       </div>

                       {/* Passengers */}
                       <div className="relative">
                          <div 
                            className={`h-full bg-gray-50/50 rounded-2xl p-3 border border-gray-100/50 cursor-pointer hover:bg-white hover:shadow-md transition-all group ${openDropdown === 'passengers' ? 'ring-2 ring-abtrip-orange/20 bg-white shadow-md' : ''}`}
                            onClick={() => setOpenDropdown(openDropdown === 'passengers' ? null : 'passengers')}
                          >
                              <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1 group-hover:text-abtrip-orange">Khách</span>
                              <div className="flex items-center justify-between text-abtrip-blue text-[11px] font-black h-fit mt-1">
                                 {passengers.adt + passengers.chd + passengers.inf} Pax <ChevronDown className={`w-3 h-3 transition-transform ${openDropdown === 'passengers' ? 'rotate-180' : ''}`} />
                              </div>
                          </div>
                          <AnimatePresence>
                            {openDropdown === 'passengers' && (
                              <PassengerMenu 
                                passengers={passengers} 
                                onChange={setPassengers} 
                                onClose={() => setOpenDropdown(null)} 
                              />
                            )}
                          </AnimatePresence>
                       </div>
                    </div>

                    {/* Submit */}
                    <div className="lg:col-span-2 h-full">
                       <button type="submit" className="w-full h-[60px] bg-abtrip-orange hover:bg-orange-600 text-white font-black rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 uppercase text-[10px] tracking-widest group">
                          {isLoading ? "..." : "TÌM KIẾM"} <Rocket className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                       </button>
                    </div>
                  </div>
                ) : (
                  <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                    <div className="lg:col-span-7 bg-gray-50/50 rounded-2xl p-3 border border-gray-100/50 flex items-center gap-4 hover:bg-white hover:shadow-md transition-all group cursor-text" onClick={(e) => (e.currentTarget.querySelector('input') as HTMLInputElement)?.focus()}>
                       <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-abtrip-orange shadow-sm group-hover:scale-110 transition-transform">
                          {activeTab === 'tour' && <Globe className="w-5 h-5" />}
                          {activeTab === 'visa' && <Fingerprint className="w-5 h-5" />}
                          {activeTab === 'esim' && <Smartphone className="w-5 h-5" />}
                       </div>
                       <div className="flex-1">
                          <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1 group-hover:text-abtrip-orange">Bạn muốn khám phá đâu?</span>
                          <input 
                            type="text" 
                            placeholder={activeTab === 'tour' ? "Nhập điểm đến (Thái Lan, Hàn Quốc...)" : "Nhập quốc gia cần tư vấn..."}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-transparent outline-none text-[13px] font-black text-abtrip-blue placeholder:text-gray-300"
                          />
                       </div>
                    </div>
                    <div className="lg:col-span-3 h-full flex flex-col justify-center px-4">
                       <span className="text-[10px] font-black text-abtrip-blue uppercase tracking-tighter">Hỗ trợ chuyên sâu</span>
                       <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest leading-none">Minh bạch - Đúng quy định</span>
                    </div>
                    <button type="submit" className="lg:col-span-2 h-full bg-abtrip-blue hover:bg-gray-950 text-white font-black rounded-2xl transition-all shadow-xl py-4 uppercase text-[10px] tracking-widest group">
                       TƯ VẤN NGAY <ArrowRight className="w-3 h-3 inline-block ml-1 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
