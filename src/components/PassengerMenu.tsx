import { useState, useRef, useEffect } from 'react';
import { 
  Plus, Minus, User, Baby, Users, 
  ChevronDown, X, Check 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PassengerMenuProps {
  passengers: { adt: number; chd: number; inf: number };
  onChange: (passengers: { adt: number; chd: number; inf: number }) => void;
  onClose: () => void;
}

export default function PassengerMenu({ passengers, onChange, onClose }: PassengerMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const updateCount = (type: 'adt' | 'chd' | 'inf', delta: number) => {
    const newCount = Math.max(0, passengers[type] + delta);
    // Logic: At least 1 adult if there are children/infants
    if (type === 'adt' && newCount === 0 && (passengers.chd > 0 || passengers.inf > 0)) return;
    // Total max passengers (e.g., 9)
    if (passengers.adt + passengers.chd + passengers.inf + delta > 9) return;
    
    onChange({ ...passengers, [type]: newCount });
  };

  const passengerTypes = [
    { id: 'adt', label: 'Người lớn', sub: '> 12 tuổi', icon: User, count: passengers.adt },
    { id: 'chd', label: 'Trẻ em', sub: '2 - 12 tuổi', icon: Users, count: passengers.chd },
    { id: 'inf', label: 'Em bé', sub: '< 2 tuổi', icon: Baby, count: passengers.inf },
  ] as const;

  return (
    <motion.div
      ref={menuRef}
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      className="absolute top-full right-0 mt-4 w-72 bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 p-6 z-50 origin-top-right"
    >
      <div className="flex items-center justify-between mb-6 pb-4 border-bottom border-gray-50">
        <h4 className="text-xs font-black text-abtrip-blue uppercase tracking-widest">Chọn hành khách</h4>
        <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition-colors text-gray-400"><X className="w-4 h-4" /></button>
      </div>

      <div className="space-y-6">
        {passengerTypes.map((type) => (
          <div key={type.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-abtrip-blue">
                 <type.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-black text-abtrip-blue uppercase">{type.label}</p>
                <p className="text-[9px] text-gray-400 font-bold uppercase">{type.sub}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                type="button"
                onClick={() => updateCount(type.id, -1)}
                className="w-8 h-8 rounded-lg border border-gray-100 flex items-center justify-center text-gray-400 hover:border-abtrip-orange hover:text-abtrip-orange transition-all disabled:opacity-20"
                disabled={type.id === 'adt' ? type.count <= 1 : type.count <= 0}
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-4 text-center text-xs font-black text-abtrip-blue">{type.count}</span>
              <button 
                type="button"
                onClick={() => updateCount(type.id, 1)}
                className="w-8 h-8 rounded-lg border border-gray-100 flex items-center justify-center text-gray-400 hover:border-abtrip-orange hover:text-abtrip-orange transition-all"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button 
        type="button"
        onClick={onClose}
        className="w-full mt-8 py-4 bg-abtrip-blue text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-abtrip-orange transition-all flex items-center justify-center gap-2"
      >
        XÁC NHẬN <Check className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
