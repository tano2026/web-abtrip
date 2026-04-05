import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, Calendar, User, Tag, Search, Filter, 
  Share2, Facebook, MessageCircle, Clock, 
  ChevronRight, Sparkles, TrendingUp, Bookmark
} from 'lucide-react';
import SEO from '../components/SEO';

// Load all JSON files from the blog directory
const blogModules = import.meta.glob('../data/blog/*.json', { eager: true });
const blogPosts = Object.values(blogModules).map((module: any) => module.default || module);

// Categories
const categories = ["Tất cả", "Visa", "Vé máy bay", "Cẩm nang", "eSIM", "Định cư"];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [searchQuery, setSearchQuery] = useState("");

  const sortedPosts = useMemo(() => {
    return [...blogPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, []);

  const featuredPost = sortedPosts[0];
  const otherPosts = sortedPosts.slice(1);

  const filteredPosts = useMemo(() => {
    return otherPosts.filter(post => {
      const matchesCategory = selectedCategory === "Tất cả" || post.category === selectedCategory || (selectedCategory === "Cẩm nang" && !post.category);
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, otherPosts]);

  const handleShare = (platform: 'fb' | 'zalo', title: string) => {
    const url = window.location.href;
    const text = `Xem bài viết: ${title}`;
    if (platform === 'fb') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    } else {
      // Zalo share (simulated or using Zalo SDK)
      window.open(`https://zalo.me/share?url=${encodeURIComponent(url)}&note=${encodeURIComponent(text)}`, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <SEO 
        title="Góc chuyên gia | Tạp chí Du lịch & Di trú ABTRIP"
        description="Chia sẻ kinh nghiệm thực tế, tư vấn rủi ro chuyên sâu và cập nhật những xu hướng du lịch, định cư mới nhất từ đội ngũ ABTRIP."
      />

      {/* Cinematic Newsroom Header */}
      <section className="relative pt-40 pb-24 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-950/60 to-gray-950" />
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.2),transparent)]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-10">
             <div className="max-w-3xl space-y-6">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/5 backdrop-blur-xl rounded-full border border-white/10"
                >
                  <TrendingUp className="w-4 h-4 text-abtrip-orange" />
                  <span className="text-[10px] font-black text-white/60 uppercase tracking-[0.2em]">ABTRIP Newsroom</span>
                </motion.div>
                <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.85] tracking-tighter uppercase">
                   Góc <br /><span className="text-abtrip-orange italic font-serif lowercase">chuyên gia.</span>
                </h1>
                <p className="text-xl text-white/50 font-medium leading-relaxed max-w-xl">
                  Tri thức chuyên sâu về hàng không, thủ tục visa và cẩm nang di trú toàn cầu, được tổng hợp bởi đội ngũ cố vấn ABTRIP.
                </p>
             </div>

             <div className="w-full lg:w-96">
                <div className="relative group">
                   <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-abtrip-orange transition-colors" />
                   <input 
                     type="text" 
                     placeholder="Tìm kiếm kiến thức..."
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     className="w-full pl-14 pr-6 py-5 bg-white/5 backdrop-blur-3xl rounded-[2rem] border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-abtrip-orange/50 transition-all font-bold text-sm tracking-tight"
                   />
                </div>
             </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Category Navigation - Pill Style */}
        <div className="flex flex-wrap gap-3 -mt-8 mb-16 justify-center lg:justify-start">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${
                selectedCategory === cat
                  ? 'bg-abtrip-orange text-white border-abtrip-orange shadow-2xl shadow-orange-500/30 scale-110'
                  : 'bg-white text-gray-400 border-gray-50 hover:border-gray-200 hover:text-abtrip-blue'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Post - Bento Highlight */}
        {!searchQuery && selectedCategory === "Tất cả" && featuredPost && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="group relative h-[600px] md:h-[700px] rounded-[4rem] overflow-hidden mb-20 shadow-2xl shadow-blue-950/20"
          >
            <img 
              src={featuredPost.image || "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&q=80&w=1200"} 
              alt={featuredPost.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
            
            <div className="absolute top-10 left-10 hidden md:block">
               <div className="flex items-center gap-3 px-5 py-2 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">
                  <Sparkles className="w-4 h-4 text-abtrip-orange" />
                  <span className="text-[10px] font-black text-white uppercase tracking-widest">Tiêu điểm hôm nay</span>
               </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-10 lg:p-20">
              <div className="max-w-4xl space-y-8">
                <div className="flex items-center gap-4 text-white/50 text-[10px] font-black uppercase tracking-[0.3em]">
                   <span className="px-3 py-1 bg-abtrip-orange text-white rounded-lg">{featuredPost.category || "Hàng không"}</span>
                   <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> 8 phút đọc</div>
                </div>
                <h2 className="text-4xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter">
                  {featuredPost.title}
                </h2>
                <p className="text-white/60 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
                   {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-8">
                  <button className="px-10 py-5 bg-white text-gray-950 font-black rounded-3xl flex items-center gap-4 hover:bg-abtrip-orange hover:text-white transition-all shadow-2xl uppercase text-xs tracking-widest group">
                    Bắt đầu đọc <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </button>
                  <div className="flex items-center gap-4">
                     <span className="text-[10px] font-black text-white/30 uppercase tracking-widest hidden sm:block">Chia sẻ qua</span>
                     <div className="flex gap-2">
                        <button onClick={() => handleShare('fb', featuredPost.title)} className="w-10 h-10 rounded-full bg-white/5 hover:bg-blue-600 transition-colors flex items-center justify-center text-white border border-white/10"><Facebook className="w-4 h-4" /></button>
                        <button onClick={() => handleShare('zalo', featuredPost.title)} className="w-10 h-10 rounded-full bg-white/5 hover:bg-blue-400 transition-colors flex items-center justify-center text-white border border-white/10"><MessageCircle className="w-4 h-4" /></button>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Bento Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 auto-rows-[450px]">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, i) => {
              const isLarge = i % 7 === 0;
              return (
                <motion.div
                  key={post.title}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`group relative flex flex-col rounded-[3rem] overflow-hidden border border-gray-100/50 bg-white shadow-xl shadow-blue-900/5 hover:shadow-2xl hover:shadow-blue-900/10 transition-all ${isLarge ? 'lg:col-span-8' : 'lg:col-span-4'}`}
                >
                  <div className="relative flex-1 overflow-hidden">
                    <img 
                      src={post.image || `https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600`} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    
                    {/* Floating Labels */}
                    <div className="absolute top-8 left-8 flex flex-col gap-2">
                      <span className="px-4 py-1.5 bg-white/95 backdrop-blur-md rounded-xl text-[9px] font-black text-abtrip-blue uppercase tracking-widest flex items-center gap-2 border border-white/50 shadow-sm w-fit">
                        <Tag className="w-3 h-3 text-abtrip-orange" /> {post.category || "Cẩm nang"}
                      </span>
                    </div>

                    <div className="absolute top-8 right-8 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                       <button onClick={() => handleShare('fb', post.title)} className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-blue-600 transition-all border border-white/20"><Facebook className="w-4 h-4" /></button>
                       <button onClick={() => handleShare('zalo', post.title)} className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-blue-400 transition-all border border-white/20"><MessageCircle className="w-4 h-4" /></button>
                    </div>
                  </div>
                  
                  <div className="p-10 space-y-4 flex flex-col">
                    <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-[0.2em] text-gray-400">
                       <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-abtrip-blue">
                             <User className="w-3 h-3" />
                          </div>
                          <span className="group-hover:text-abtrip-blue transition-colors">By {post.author}</span>
                       </div>
                       <div className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5 text-abtrip-orange" /> {post.date}</div>
                    </div>

                    <h3 className={`font-black text-abtrip-blue group-hover:text-abtrip-orange transition-colors tracking-tight leading-tight line-clamp-2 ${isLarge ? 'text-3xl' : 'text-xl'}`}>
                      {post.title}
                    </h3>
                    <p className="text-gray-500 text-sm font-medium line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                    
                    <div className="pt-6 mt-auto border-t border-gray-50 flex items-center justify-between">
                       <div className="flex items-center gap-2 text-[10px] font-black uppercase text-abtrip-blue tracking-widest group-hover:gap-4 transition-all">
                          Chi tiết <ChevronRight className="w-4 h-4 text-abtrip-orange" />
                       </div>
                       <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-300">
                          <Clock className="w-3 h-3" /> 5 min read
                       </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredPosts.length === 0 && (
          <div className="py-40 text-center">
            <div className="inline-flex p-10 rounded-[3rem] bg-gray-50 mb-10 text-gray-200">
              <Search className="w-20 h-20" />
            </div>
            <h3 className="text-4xl font-black text-abtrip-blue uppercase tracking-tighter">Kho kiến thức chưa sẵn sàng</h3>
            <p className="text-gray-400 mt-4 font-bold uppercase text-xs tracking-widest">Vui lòng thử lại với từ khóa hoặc danh mục khác.</p>
          </div>
        )}

        {/* Global CTA - Newsroom Style */}
        <section className="mt-32">
           <div className="bg-abtrip-blue rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(251,146,60,0.15),transparent)]" />
              <div className="max-w-4xl relative z-10 space-y-10">
                 <div className="w-16 h-px bg-abtrip-orange" />
                 <h2 className="text-4xl md:text-7xl font-black uppercase leading-[0.9] tracking-tighter">
                    Vẫn còn thắc mắc <br /><span className="text-abtrip-orange italic font-serif lowercase">về hành trình sắp tới?</span>
                 </h2>
                 <p className="text-xl text-blue-100/60 font-medium max-w-2xl leading-relaxed">
                    Mỗi hồ sơ du lịch, di trú đều có những đặc thù riêng. Đừng ngần ngại trò chuyện cùng đội ngũ chuyên gia của chúng tôi để được tư vấn lộ trình cá nhân hóa nhất.
                 </p>
                 <div className="flex flex-wrap gap-6 pt-6">
                    <button className="px-12 py-6 bg-abtrip-orange text-white font-black rounded-3xl hover:bg-orange-600 transition-all shadow-2xl shadow-orange-500/20 uppercase text-xs tracking-widest">
                       Trò chuyện với Vân Anh
                    </button>
                    <button className="px-12 py-6 bg-white/5 backdrop-blur-xl border border-white/10 text-white font-black rounded-3xl hover:bg-white/10 transition-all uppercase text-xs tracking-widest">
                       Tải cẩm nang PDF
                    </button>
                 </div>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
}
