import { motion } from 'motion/react';
import { ArrowRight, Flame } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { destinations } from '../data/destinations';

export default function HotTrendSection() {
  const navigate = useNavigate();
  
  const trends = destinations.filter(d => 
    ['bali', 'phu-quoc', 'bangkok', 'singapore'].includes(d.id)
  );

  const getTagColor = (tag: string) => {
    switch (tag) {
      case 'Trending Now': return 'bg-emerald-500';
      case 'Hot Deal': return 'bg-orange-500';
      case 'Top Choice': return 'bg-blue-500';
      case 'Must Visit': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Flame className="w-5 h-5 text-orange-600 animate-pulse" />
              </div>
              <span className="text-sm font-bold text-orange-600 uppercase tracking-widest">Hot Trend Destinations</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter leading-none">
              ĐIỂM ĐẾN <br />
              <span className="text-abtrip-blue">XU HƯỚNG 2026</span>
            </h2>
            <p className="mt-6 text-xl text-gray-500 max-w-lg">
              Khám phá những tọa độ đang "làm mưa làm gió" trên bản đồ du lịch thế giới.
            </p>
          </div>
          <button className="group flex items-center gap-3 px-8 py-4 bg-white border-2 border-gray-900 rounded-full font-bold hover:bg-gray-900 hover:text-white transition-all">
            Khám phá thêm <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {trends.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[500px] rounded-[2rem] overflow-hidden cursor-pointer"
              onClick={() => navigate(`/destination/${item.id}`)}
            >
              <img
                src={item.image}
                alt={item.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              
              <div className="absolute top-6 left-6">
                <span className={`px-4 py-1.5 ${getTagColor(item.tag)} text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg`}>
                  {item.tag}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-3xl font-black text-white mb-2 leading-none">{item.name}</h3>
                <p className="text-white/70 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <span>Xem chi tiết</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
