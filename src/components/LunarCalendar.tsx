import { useState, useRef, useEffect } from 'react';
import { 
  ChevronLeft, ChevronRight, X, Calendar as CalendarIcon,
  Check, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  format, addMonths, subMonths, startOfMonth, 
  endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, 
  isSameMonth, isSameDay, isToday, addDays, isBefore,
  parseISO, isAfter
} from 'date-fns';
import { Lunar } from 'lunar-typescript';

interface LunarCalendarProps {
  selectedDate: string; // YYYY-MM-DD
  onSelect: (date: string) => void;
  onClose: () => void;
  minDate?: Date;
  label?: string;
}

export default function LunarCalendar({ selectedDate, onSelect, onClose, minDate = new Date(), label }: LunarCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(parseISO(selectedDate) || new Date());
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(currentMonth)),
    end: endOfWeek(endOfMonth(currentMonth)),
  });

  const getLunarDay = (date: Date) => {
    const lunar = Lunar.fromDate(date);
    const day = lunar.getDay();
    // If it's the 1st day of lunar month, show the month too
    if (day === 1) return `${lunar.getMonth()}m`;
    return day;
  };

  const isSelected = (date: Date) => isSameDay(date, parseISO(selectedDate));
  const isDisabled = (date: Date) => isBefore(date, startOfMonth(new Date())) && !isToday(date);

  return (
    <motion.div
      ref={calendarRef}
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      className="absolute top-full left-0 mt-4 bg-white rounded-[2.5rem] shadow-[0_32px_64px_-20px_rgba(0,0,0,0.2)] border border-gray-100 p-8 z-50 origin-top-left min-w-[380px]"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
           <h4 className="text-[10px] font-black text-abtrip-orange uppercase tracking-[0.3em] mb-1">{label || "Chọn ngày"}</h4>
           <p className="text-xl font-black text-abtrip-blue uppercase tracking-tighter">{format(currentMonth, 'MMMM yyyy')}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={prevMonth} className="p-3 hover:bg-gray-50 rounded-xl transition-all border border-gray-50"><ChevronLeft className="w-5 h-5 text-abtrip-blue" /></button>
          <button onClick={nextMonth} className="p-3 hover:bg-gray-50 rounded-xl transition-all border border-gray-50"><ChevronRight className="w-5 h-5 text-abtrip-blue" /></button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map((day, i) => (
          <div key={day} className={`text-center text-[10px] font-black tracking-widest uppercase mb-4 ${i === 0 ? 'text-red-400' : 'text-gray-300'}`}>
            {day}
          </div>
        ))}
        {days.map((day, idx) => {
          const lunarDay = getLunarDay(day);
          const isCurrentMonth = isSameMonth(day, currentMonth);
          const isSel = isSelected(day);
          const isDis = isDisabled(day);
          const isTodayDate = isToday(day);

          return (
            <button
              key={idx}
              disabled={isDis}
              onClick={() => {
                onSelect(format(day, 'yyyy-MM-dd'));
                onClose();
              }}
              className={`
                relative h-14 w-full flex flex-col items-center justify-center rounded-2xl transition-all group
                ${!isCurrentMonth ? 'opacity-20 cursor-default' : 'cursor-pointer'}
                ${isSel ? 'bg-abtrip-blue text-white shadow-xl scale-110' : 'hover:bg-gray-50'}
                ${isDis ? 'opacity-10 cursor-not-allowed pointer-events-none' : ''}
              `}
            >
              {isTodayDate && !isSel && <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-abtrip-orange rounded-full" />}
              <span className={`text-[13px] font-black ${isSel ? 'text-white' : isCurrentMonth ? 'text-abtrip-blue' : 'text-gray-400'}`}>
                {format(day, 'd')}
              </span>
              <span className={`text-[8px] font-bold ${isSel ? 'text-white/60' : 'text-gray-300'} transition-colors group-hover:text-abtrip-orange`}>
                {lunarDay}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 pt-8 border-t border-gray-50 flex items-center justify-between">
         <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-abtrip-orange"><Sparkles className="w-4 h-4" /></div>
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{isSelected(new Date()) ? "Hôm nay là ngày tốt" : "Chọn ngày khởi hành"}</p>
         </div>
         <button onClick={onClose} className="px-6 py-3 bg-gray-50 hover:bg-abtrip-orange hover:text-white rounded-xl text-[9px] font-black uppercase tracking-widest transition-all">Đóng</button>
      </div>
    </motion.div>
  );
}
