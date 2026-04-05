import { useState, FormEvent, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, FileText, Map, Search, Calendar, Users, ArrowRightLeft, Smartphone, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import AirportSelect from './AirportSelect';
import { airports, Airport } from '../data/airports';
import { getUserLocation, getNearestAirport } from '../utils/geo';

export default function HeroSearch() {
  const [activeTab, setActiveTab] = useState<'flight' | 'tour' | 'visa' | 'esim'>('flight');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const [itinerary, setItinerary] = useState<'one-way' | 'round-trip' | 'multi-city'>('round-trip');
  const [origin, setOrigin] = useState<Airport | null>(null);
  const [destination, setDestination] = useState<Airport | null>(airports.find(a => a.code === 'SGN') || null);
  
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

  const [departureDate, setDepartureDate] = useState('2026-04-08');
  const [returnDate, setReturnDate] = useState('2026-05-03');
  const [showPassengerMenu, setShowPassengerMenu] = useState(false);
  const [passengers, setPassengers] = useState({ adt: 1, chd: 0, inf: 0 });

  const departureInputRef = useRef<HTMLInputElement>(null);
  const returnInputRef = useRef<HTMLInputElement>(null);

  const getLunarDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    return `${day + 5}/${month + 1}`;
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!origin || !destination) return;

    setIsLoading(true);

    // Format date from YYYY-MM-DD to DD-MM-YYYY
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

    const redirectUrl = `https://abtrip.vn/flight/searchResult?${params.toString()}`;

    setTimeout(() => {
      setIsLoading(false);
      window.location.href = redirectUrl;
    }, 600);
  };

  const tabs = [
    { id: 'flight', label: 'Vé máy bay', icon: Plane },
    { id: 'tour', label: 'Tour Du lịch', icon: Map },
    { id: 'visa', label: 'Dịch vụ Visa', icon: FileText },
    { id: 'esim', label: 'eSIM Quốc tế', icon: Smartphone },
  ] as const;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 -mt-24 relative z-30">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="glass rounded-[2rem] p-2 shadow-2xl shadow-blue-900/20 border border-white/40"
      >
        {/* Modern Tab Bar */}
        <div className="flex flex-wrap gap-2 p-2 mb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-6 py-3.5 rounded-2xl text-sm font-black transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-abtrip-blue text-white shadow-lg shadow-blue-900/20'
                  : 'text-gray-500 hover:bg-white/50 hover:text-abtrip-blue'
              }`}
            >
              <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-abtrip-orange' : 'text-gray-400'}`} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-white/60 backdrop-blur-md rounded-[1.8rem] p-6 lg:p-8">
          <form onSubmit={handleSearch}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
              >
                {activeTab === 'flight' ? (
                  <div className="space-y-6">
                    {/* Trip Type & Options */}
                    <div className="flex flex-wrap items-center gap-6 pb-2 border-b border-gray-100">
                      <div className="flex items-center gap-4">
                        {[
                          { id: 'one-way', label: 'Một chiều' },
                          { id: 'round-trip', label: 'Khứ hồi' },
                          { id: 'multi-city', label: 'Nhiều chặng' }
                        ].map((type) => (
                          <label key={type.id} className="flex items-center gap-2 cursor-pointer group">
                            <input 
                              type="radio" 
                              checked={itinerary === type.id} 
                              onChange={() => setItinerary(type.id as any)}
                              className="w-4 h-4 accent-abtrip-orange"
                            />
                            <span className={`text-xs font-bold uppercase tracking-wider transition-colors ${itinerary === type.id ? 'text-abtrip-blue' : 'text-gray-400 group-hover:text-gray-600'}`}>
                              {type.label}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Main Search Row */}
                    <div className="grid grid-cols-1 lg:grid-cols-10 gap-4">
                      {/* From/To */}
                      <div className="lg:col-span-4 grid grid-cols-9 items-center gap-2">
                        <div className="col-span-4 bg-gray-50/80 rounded-2xl p-4 border border-gray-100 focus-within:border-abtrip-orange focus-within:bg-white transition-all">
                          <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 leading-none">Khởi hành</div>
                          <AirportSelect label="" value={origin} onChange={setOrigin} placeholder="Điểm đi" type="origin" />
                        </div>
                        
                        <div className="col-span-1 flex justify-center">
                          <button type="button" className="w-10 h-10 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center hover:rotate-180 hover:bg-abtrip-orange hover:text-white transition-all duration-500">
                            <ArrowRightLeft className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="col-span-4 bg-gray-50/80 rounded-2xl p-4 border border-gray-100 focus-within:border-abtrip-orange focus-within:bg-white transition-all">
                          <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 leading-none">Điểm đến</div>
                          <AirportSelect label="" value={destination} onChange={setDestination} placeholder="Đi điểm" type="destination" />
                        </div>
                      </div>

                      {/* Dates */}
                      <div className="lg:col-span-4 grid grid-cols-2 gap-4">
                        <div 
                          className="bg-gray-50/80 rounded-2xl p-4 border border-gray-100 focus-within:border-abtrip-orange focus-within:bg-white transition-all relative cursor-pointer group"
                          onClick={() => {
                            try { (departureInputRef.current as any)?.showPicker(); } catch(e) { departureInputRef.current?.focus(); }
                          }}
                        >
                          <div className="flex justify-between items-start mb-1 pointer-events-none">
                            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none group-hover:text-abtrip-orange transition-colors">Ngày đi</div>
                            <span className="text-[9px] font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded-md">Âm: {getLunarDate(departureDate)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-abtrip-blue group-hover:text-abtrip-orange transition-colors pointer-events-none" />
                            <input 
                              type="date" 
                              ref={departureInputRef}
                              value={departureDate} 
                              onChange={(e) => setDepartureDate(e.target.value)}
                              className="w-full text-sm font-black text-abtrip-blue bg-transparent outline-none cursor-pointer" 
                              required
                            />
                          </div>
                        </div>

                        <div 
                          className={`bg-gray-50/80 rounded-2xl p-4 border border-gray-100 focus-within:border-abtrip-orange focus-within:bg-white transition-all relative cursor-pointer group ${itinerary === 'one-way' ? 'opacity-40 grayscale pointer-events-none' : ''}`}
                          onClick={() => {
                            if (itinerary !== 'one-way') {
                              try { (returnInputRef.current as any)?.showPicker(); } catch(e) { returnInputRef.current?.focus(); }
                            }
                          }}
                        >
                          <div className="flex justify-between items-start mb-1 pointer-events-none">
                            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none group-hover:text-abtrip-orange transition-colors">Ngày về</div>
                            <span className="text-[9px] font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded-md">Âm: {getLunarDate(returnDate)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-abtrip-blue group-hover:text-abtrip-orange transition-colors pointer-events-none" />
                            <input 
                              type="date" 
                              ref={returnInputRef}
                              value={returnDate} 
                              disabled={itinerary === 'one-way'}
                              onChange={(e) => setReturnDate(e.target.value)}
                              className="w-full text-sm font-black text-abtrip-blue bg-transparent outline-none cursor-pointer" 
                            />
                          </div>
                        </div>
                      </div>

                      {/* Passengers & CTA */}
                      <div className="lg:col-span-2 flex flex-col sm:flex-row lg:flex-col gap-4">
                        <div 
                          className="flex-grow bg-gray-50/80 rounded-2xl p-4 border border-gray-100 cursor-pointer hover:bg-white hover:border-abtrip-orange transition-all relative"
                          onClick={() => setShowPassengerMenu(!showPassengerMenu)}
                        >
                          <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 leading-none">Hành khách</div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4 text-abtrip-blue" />
                              <span className="text-sm font-black text-abtrip-blue">{passengers.adt + passengers.chd + passengers.inf} Khách</span>
                            </div>
                            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showPassengerMenu ? 'rotate-180' : ''}`} />
                          </div>

                          {showPassengerMenu && (
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl p-4 z-50 border border-gray-100"
                            >
                              {[
                                { label: 'Người lớn', key: 'adt', desc: '12+ tuổi' },
                                { label: 'Trẻ em', key: 'chd', desc: '2-12 tuổi' },
                                { label: 'Em bé', key: 'inf', desc: '0-2 tuổi' }
                              ].map(item => (
                                <div key={item.key} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0" onClick={(e) => e.stopPropagation()}>
                                  <div>
                                    <div className="text-xs font-black text-abtrip-blue">{item.label}</div>
                                    <div className="text-[10px] text-gray-400 font-bold">{item.desc}</div>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <button type="button" onClick={() => setPassengers({...passengers, [item.key]: Math.max(0, passengers[item.key as keyof typeof passengers] - 1)})} className="w-6 h-6 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-black hover:bg-abtrip-orange hover:text-white">-</button>
                                    <span className="text-xs font-black w-4 text-center">{passengers[item.key as keyof typeof passengers]}</span>
                                    <button type="button" onClick={() => setPassengers({...passengers, [item.key]: passengers[item.key as keyof typeof passengers] + 1})} className="w-6 h-6 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-black hover:bg-abtrip-orange hover:text-white">+</button>
                                  </div>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                       <button 
                         type="submit" 
                         disabled={isLoading}
                         className="w-full lg:w-auto px-12 py-5 bg-abtrip-blue hover:bg-black text-white font-black rounded-2xl transition-all shadow-xl shadow-blue-900/20 flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                       >
                         {isLoading ? (
                           <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                         ) : (
                           <>
                             <Search className="w-6 h-6 text-abtrip-orange" />
                             TÌM KIẾM HÀNH TRÌNH
                           </>
                         )}
                       </button>
                    </div>
                  </div>
                ) : (
                  <div className="py-20 text-center">
                    <div className="inline-flex p-4 rounded-full bg-orange-50 mb-6">
                      {(() => {
                        const TabIcon = tabs.find(t => t.id === activeTab)?.icon || Plane;
                        return <TabIcon className="w-10 h-10 text-abtrip-orange" />;
                      })()}
                    </div>
                    <h3 className="text-2xl font-black text-abtrip-blue mb-2">Đang hoàn thiện dịch vụ</h3>
                    <p className="text-gray-500 max-w-md mx-auto">
                      Dịch vụ {tabs.find(t => t.id === activeTab)?.label} đang được cập nhật dữ liệu thời gian thực. Vui lòng quay lại sau ít phút hoặc liên hệ hotline để được hỗ trợ.
                    </p>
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
