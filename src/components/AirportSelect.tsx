import { useState, useRef, useEffect } from 'react';
import { MapPin, Search, X, PlaneTakeoff, PlaneLanding } from 'lucide-react';
import { airports, Airport } from '../data/airports';

interface AirportSelectProps {
  label: string;
  value: Airport | null;
  onChange: (airport: Airport) => void;
  placeholder?: string;
  align?: 'left' | 'right';
  type?: 'origin' | 'destination';
}

export default function AirportSelect({ label, value, onChange, placeholder = 'Thành phố hoặc sân bay', align = 'left', type = 'origin' }: AirportSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredAirports = airports.filter(airport => {
    const searchLower = searchTerm.toLowerCase();
    return (
      airport.city.toLowerCase().includes(searchLower) ||
      airport.name.toLowerCase().includes(searchLower) ||
      airport.code.toLowerCase().includes(searchLower) ||
      airport.country.toLowerCase().includes(searchLower)
    );
  });

  const domesticAirports = filteredAirports.filter(a => a.type === 'domestic');
  const internationalAirports = filteredAirports.filter(a => a.type === 'international');

  const renderAirportGroup = (airportsList: Airport[], isInternational: boolean) => {
    const grouped = airportsList.reduce((acc, airport) => {
      if (!acc[airport.city]) {
        acc[airport.city] = [];
      }
      acc[airport.city].push(airport);
      return acc;
    }, {} as Record<string, Airport[]>);

    return Object.entries(grouped).map(([city, cityAirports]) => {
      if (cityAirports.length > 1) {
        // Find a suitable metropolitan code if possible, otherwise use a generic one
        const getMetroCode = (cityName: string) => {
          const codes: Record<string, string> = {
            'Tokyo': 'TYO',
            'Bangkok': 'BKK', // Note: BKK is often used for the metro area too
            'Seoul': 'SEL',
            'London': 'LON',
            'New York': 'NYC',
            'Paris': 'PAR',
            'Hồ Chí Minh': 'SGN',
            'Hà Nội': 'HAN'
          };
          return codes[cityName] || 'ALL';
        };

        const metroCode = getMetroCode(city);

        return (
          <div key={city} className="border-b border-gray-100 last:border-0">
            {/* "All Airports" Option */}
            <div
              className="px-4 py-3 bg-blue-50/40 hover:bg-blue-100/60 cursor-pointer flex items-center justify-between transition-colors border-b border-gray-100"
              onClick={() => {
                const allAirports: Airport = {
                  code: metroCode,
                  name: `Tất cả sân bay tại ${city}`,
                  city: city,
                  country: cityAirports[0].country,
                  type: cityAirports[0].type
                };
                onChange(allAirports);
                setIsOpen(false);
                setSearchTerm('');
              }}
            >
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-abtrip-blue/10 flex items-center justify-center mr-3">
                  <MapPin className="w-4 h-4 text-abtrip-blue" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Tất cả sân bay</div>
                  <div className="text-xs text-gray-500">{city}{isInternational ? `, ${cityAirports[0].country}` : ''}</div>
                </div>
              </div>
              <div className="text-[10px] uppercase tracking-wider text-white font-bold bg-abtrip-blue px-2 py-1 rounded shadow-sm">
                {metroCode}
              </div>
            </div>

            {/* Individual Airports */}
            {cityAirports.map(airport => (
              <div
                key={airport.code}
                className="px-4 py-2.5 pl-12 hover:bg-gray-50 cursor-pointer flex items-center justify-between transition-colors border-b border-gray-50 last:border-0"
                onClick={() => {
                  onChange(airport);
                  setIsOpen(false);
                  setSearchTerm('');
                }}
              >
                <div>
                  <div className="font-medium text-gray-700 text-sm">{airport.name}</div>
                </div>
                <div className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded border border-gray-200">
                  {airport.code}
                </div>
              </div>
            ))}
          </div>
        );
      }

      const airport = cityAirports[0];
      return (
        <div
          key={airport.code}
          className="px-4 py-3 hover:bg-blue-50 cursor-pointer flex items-center justify-between transition-colors border-b border-gray-50 last:border-0"
          onClick={() => {
            onChange(airport);
            setIsOpen(false);
            setSearchTerm('');
          }}
        >
          <div>
            <div className="font-semibold text-gray-900">{airport.city}</div>
            <div className="text-xs text-gray-500">{airport.name}{isInternational ? `, ${airport.country}` : ''}</div>
          </div>
          <div className="text-sm font-bold text-abtrip-blue bg-blue-50 px-2 py-1 rounded">
            {airport.code}
          </div>
        </div>
      );
    });
  };

  return (
    <div className={`relative w-full ${align === 'right' ? 'text-right' : 'text-left'}`} ref={wrapperRef}>
      {label && (
        <label className={`flex items-center text-xs font-medium text-gray-500 uppercase tracking-wider mb-1 ${align === 'right' ? 'justify-end' : 'justify-start'}`}>
          {type === 'origin' ? <PlaneTakeoff className="w-4 h-4 mr-1" /> : <PlaneLanding className="w-4 h-4 mr-1" />}
          {label}
        </label>
      )}
      
      <div 
        className="w-full border-b-2 border-transparent hover:border-gray-200 focus-within:border-abtrip-blue transition-colors pb-2 cursor-pointer relative"
        onClick={() => setIsOpen(true)}
      >
        {value && !isOpen ? (
          <div>
            <div className="text-3xl md:text-4xl font-bold text-gray-900 uppercase">{value.code}</div>
            <div className={`text-sm text-gray-500 mt-1 truncate ${align === 'right' ? 'ml-auto' : ''}`}>{value.city}, {value.country}</div>
          </div>
        ) : (
          <div className="relative">
            <input
              type="text"
              className={`w-full text-2xl md:text-3xl font-bold text-gray-900 bg-transparent outline-none placeholder-gray-300 ${align === 'right' ? 'text-right' : 'text-left'}`}
              placeholder={placeholder}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              autoFocus={isOpen}
            />
            {isOpen && (
              <Search className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 ${align === 'right' ? 'left-0' : 'right-0'}`} />
            )}
          </div>
        )}
      </div>

      {isOpen && (
        <div className={`absolute top-full mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 max-h-[400px] overflow-y-auto text-left w-[calc(100vw-2rem)] md:w-[400px] ${align === 'right' ? 'right-0' : 'left-0'}`}>
          {filteredAirports.length === 0 ? (
            <div className="p-4 text-center text-gray-500">Không tìm thấy sân bay phù hợp</div>
          ) : (
            <div className="py-2">
              {domesticAirports.length > 0 && (
                <div className="mb-2">
                  <div className="px-4 py-2 bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider sticky top-0 z-10 shadow-sm">
                    Việt Nam
                  </div>
                  {renderAirportGroup(domesticAirports, false)}
                </div>
              )}

              {internationalAirports.length > 0 && (
                <div>
                  <div className="px-4 py-2 bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider sticky top-0 z-10 shadow-sm">
                    Quốc tế
                  </div>
                  {renderAirportGroup(internationalAirports, true)}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
