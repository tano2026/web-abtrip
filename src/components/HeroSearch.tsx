import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, FileText, Map, Search, Calendar, Users, ArrowRightLeft, Smartphone, Star, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import AirportSelect from './AirportSelect';
import { airports, Airport } from '../data/airports';

export default function HeroSearch() {
  const [activeTab, setActiveTab] = useState<'flight' | 'tour' | 'visa' | 'esim'>('flight');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const [itinerary, setItinerary] = useState<'one-way' | 'round-trip' | 'multi-city'>('round-trip');
  const [origin, setOrigin] = useState<Airport | null>(airports.find(a => a.code === 'HAN') || null);
  const [destination, setDestination] = useState<Airport | null>(airports.find(a => a.code === 'SGN') || null);
  const [departureDate, setDepartureDate] = useState('2026-04-08');
  const [returnDate, setReturnDate] = useState('2026-05-03');
  const [showPassengerMenu, setShowPassengerMenu] = useState(false);
  const [passengers, setPassengers] = useState({ adt: 1, chd: 0, inf: 0 });

  const getLunarDate = (dateString: string) => {
    // Mock lunar date function - in production, use a real library like 'lunar-calendar'
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    return `${day + 5}/${month + 1}`; // Simplified mock
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const tabs = [
    { id: 'flight', label: 'Vé máy bay', icon: Plane },
    { id: 'tour', label: 'Du lịch', icon: Map },
    { id: 'visa', label: 'Visa', icon: FileText },
    { id: 'esim', label: 'eSIM', icon: Smartphone },
  ] as const;

  return (
    <div className="relative bg-abtrip-blue pt-24 pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-b from-abtrip-blue/90 to-abtrip-blue" />
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="max-w-6xl mx-auto">
          {/* Search Card - Classic Professional Design */}
          <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
            {/* Tab Switcher */}
            <div className="flex border-b border-gray-200 bg-gray-50">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-8 py-4 text-sm font-bold flex items-center transition-all duration-200 border-b-2 ${
                    activeTab === tab.id
                      ? 'border-abtrip-orange text-abtrip-blue bg-white'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSearch} className="p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === 'flight' && (
                    <>
                      <div className="flex items-center gap-6 mb-6 text-sm text-gray-700 font-medium">
                        <label className="flex items-center cursor-pointer"><input type="radio" name="tripType" checked={itinerary === 'one-way'} onChange={() => setItinerary('one-way')} className="mr-2 accent-abtrip-orange" /> Một chiều</label>
                        <label className="flex items-center cursor-pointer"><input type="radio" name="tripType" checked={itinerary === 'round-trip'} onChange={() => setItinerary('round-trip')} className="mr-2 accent-abtrip-orange" /> Khứ hồi</label>
                        <label className="flex items-center cursor-pointer"><input type="radio" name="tripType" checked={itinerary === 'multi-city'} onChange={() => setItinerary('multi-city')} className="mr-2 accent-abtrip-orange" /> Nhiều chặng</label>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {/* Origin/Destination */}
                        <div className="flex items-center border border-gray-300 rounded-md p-3 hover:border-abtrip-blue transition-all">
                          <div className="flex-1">
                            <AirportSelect label="" value={origin} onChange={setOrigin} placeholder="Điểm đi" type="origin" />
                          </div>
                          <button type="button" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 mx-2"><ArrowRightLeft className="w-4 h-4 text-gray-500" /></button>
                          <div className="flex-1">
                            <AirportSelect label="" value={destination} onChange={setDestination} placeholder="Điểm đến" type="destination" />
                          </div>
                        </div>

                        {/* Dates & Passengers - Integrated */}
                        <div className="grid grid-cols-3 gap-2">
                          <div className="border border-gray-300 rounded-md p-3 hover:border-abtrip-blue transition-all">
                            <div className="text-[10px] text-gray-500 uppercase font-semibold">Ngày đi</div>
                            <input type="date" value={departureDate} min={new Date().toISOString().split('T')[0]} onChange={(e) => {
                                setDepartureDate(e.target.value);
                                if (returnDate < e.target.value) setReturnDate(e.target.value);
                            }} className="w-full text-sm font-bold text-gray-900 outline-none bg-transparent" />
                            <div className="flex items-center gap-1 mt-1">
                              <span className="text-[9px] text-gray-400 uppercase">Âm lịch:</span>
                              <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded-md">{getLunarDate(departureDate)}</span>
                            </div>
                          </div>
                          
                          <div className="border border-gray-300 rounded-md p-3 hover:border-abtrip-blue transition-all">
                            <div className="text-[10px] text-gray-500 uppercase font-semibold">Ngày về</div>
                            <input type="date" value={returnDate} min={departureDate} onChange={(e) => setReturnDate(e.target.value)} className="w-full text-sm font-bold text-gray-900 outline-none bg-transparent" disabled={itinerary === 'one-way'} />
                            <div className="flex items-center gap-1 mt-1">
                              <span className="text-[9px] text-gray-400 uppercase">Âm lịch:</span>
                              <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded-md">{getLunarDate(returnDate)}</span>
                            </div>
                          </div>

                          <div className="border border-gray-300 rounded-md p-3 relative hover:border-abtrip-blue transition-all cursor-pointer" onClick={() => setShowPassengerMenu(!showPassengerMenu)}>
                            <div className="text-[10px] text-gray-500 uppercase font-semibold">Hành khách</div>
                            <div className="flex items-center justify-between mt-1">
                              <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-gray-400" />
                                <span className="text-sm font-bold text-gray-900">{passengers.adt + passengers.chd + passengers.inf}</span>
                              </div>
                              <ChevronDown className="w-4 h-4 text-gray-400" />
                            </div>
                            
                            {showPassengerMenu && (
                              <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-sm shadow-xl p-4 z-20 w-64">
                                {[
                                  { label: 'Người lớn', key: 'adt', desc: '(12+ tuổi)' },
                                  { label: 'Trẻ em', key: 'chd', desc: '(2 - 12 tuổi)' },
                                  { label: 'Em bé', key: 'inf', desc: '(0 - 2 tuổi)' }
                                ].map(item => (
                                  <div key={item.key} className="flex items-center justify-between mb-3 last:mb-0">
                                    <div>
                                      <div className="text-sm font-bold">{item.label}</div>
                                      <div className="text-[10px] text-gray-400">{item.desc}</div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                      <button type="button" onClick={(e) => { e.stopPropagation(); setPassengers({...passengers, [item.key]: Math.max(0, passengers[item.key as keyof typeof passengers] - 1)})}} className="w-7 h-7 rounded-full border flex items-center justify-center font-bold">-</button>
                                      <span className="font-bold w-4 text-center">{passengers[item.key as keyof typeof passengers]}</span>
                                      <button type="button" onClick={(e) => { e.stopPropagation(); setPassengers({...passengers, [item.key]: passengers[item.key as keyof typeof passengers] + 1})}} className="w-7 h-7 rounded-full border flex items-center justify-center font-bold">+</button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button type="submit" className="px-10 py-4 bg-abtrip-orange text-white font-bold rounded-sm hover:bg-orange-600 transition-all flex items-center justify-center shadow-md text-lg"><Search className="w-5 h-5 mr-2" /> Tìm kiếm</button>
                      </div>
                    </>
                  )}
                  {activeTab !== 'flight' && (
                    <div className="p-8 text-center text-gray-500">
                      Tính năng {tabs.find(t => t.id === activeTab)?.label} đang được cập nhật.
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
