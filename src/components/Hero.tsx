import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, CheckCircle2, Star, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[750px] lg:min-h-[850px] flex items-center pt-20 overflow-hidden">
      {/* Cinematic Background with Slow-Pan */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src="/images/hero-bg.png" 
          alt="Luxury Airport Experience" 
          className="w-full h-full object-cover animate-slow-pan scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-abtrip-blue via-abtrip-blue/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-abtrip-gray-bg via-transparent to-transparent opacity-50" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full py-16 lg:py-24">
        <div className="max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full mb-8 border border-white/20 shadow-xl shadow-blue-900/10">
              <Star className="w-4 h-4 text-abtrip-orange fill-abtrip-orange" />
              <span className="text-[11px] md:text-xs font-black text-abtrip-blue uppercase tracking-[0.2em]">
                Chuyên gia hàng không & thủ tục visa uy tín
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-8 drop-shadow-2xl">
              NÂNG TẦM <br />
              <span className="text-abtrip-orange text-shadow-glow">MỌI HÀNH TRÌNH</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-50 font-medium mb-12 max-w-2xl leading-relaxed opacity-90">
              ABTRIP không chỉ là đại lý vé máy bay. Chúng tôi là người đồng hành tin cậy, giúp bạn kiến tạo những chuyến đi an toàn, đẳng cấp và tối ưu chi phí.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-4 mb-14">
              {[
                { icon: ShieldCheck, text: "Bảo mật GDS 100%" },
                { icon: CheckCircle2, text: "Hỗ trợ Visa Chuyên sâu" },
                { icon: Clock, text: "Tư vấn Tận tâm" }
              ].map((feat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10"
                >
                  <feat.icon className="w-5 h-5 text-abtrip-orange" />
                  <span className="text-sm font-bold text-white/90">{feat.text}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <button 
                onClick={() => document.getElementById('search-hub')?.scrollIntoView({ behavior: 'smooth' })}
                className="group relative px-10 py-5 bg-abtrip-orange hover:bg-orange-600 text-white font-black rounded-2xl shadow-2xl shadow-orange-500/30 transition-all hover:-translate-y-1 active:scale-95 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <span className="flex items-center gap-3">
                  KHÁM PHÁ NGAY <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              
              <div className="flex -space-x-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-abtrip-blue overflow-hidden shadow-lg">
                    <img src={`https://i.pravatar.cc/150?img=${i+10}`} alt="Expert" className="w-full h-full object-cover" />
                  </div>
                ))}
                <div className="flex flex-col ml-6 justify-center">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-3 h-3 text-yellow-400 fill-yellow-400" />)}
                  </div>
                  <span className="text-xs font-bold text-white/70">5,000+ Khách hàng tin dùng</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
