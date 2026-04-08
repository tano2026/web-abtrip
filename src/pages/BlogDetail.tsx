import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowLeft, Calendar, User, Clock, 
  Share2, Bookmark, MessageCircle, 
  ChevronRight, Sparkles, TrendingUp
} from 'lucide-react';
import { useState, useEffect } from 'react';
import SEO from '../components/SEO';

// Giả lập load dữ liệu từ JSON (Trong thực tế sẽ import động)
const blogPosts = {
  'bi-mat-san-ve-thuong-gia-2026': {
    title: "Bí mật săn vé máy bay hạng Thương gia giá rẻ bất ngờ năm 2026",
    category: "Vé máy bay",
    author: "Vân Anh (ABTRIP Expert)",
    date: "2026-04-04",
    readTime: "5 phút đọc",
    image: "https://images.unsplash.com/photo-1540339832862-47452993c66e?auto=format&fit=crop&q=80&w=1200",
    content: `
      <h2>Đẳng cấp không nhất thiết phải đắt đỏ</h2>
      <p>Hạng Thương gia (Business Class) luôn là niềm mơ ước của mọi hành khách với ghế giường nằm, ẩm thực cao cấp và phòng chờ hạng sang. Tuy nhiên, rào cản lớn nhất chính là giá vé thường cao gấp 3-5 lần hạng phổ thông. Tại ABTRIP, chúng tôi tin rằng trải nghiệm cao cấp nên dành cho tất cả những ai biết cách.</p>
      
      <div class="my-12 p-8 bg-orange-50 rounded-[2rem] border border-orange-100">
        <h4 class="text-abtrip-orange font-black uppercase text-xs tracking-widest mb-4">Mẹo chuyên gia</h4>
        <p class="text-gray-700 italic">"Đừng bao giờ đặt vé Business trực tiếp trên web hãng nếu bạn chưa kiểm tra quỹ vé nội bộ qua các Partner như ABTRIP. Chúng tôi luôn có những slot giá đặc biệt tiết kiệm tới 40%."</p>
      </div>

      <h2>3 Tuyệt chiêu săn vé Business giá 'hời'</h2>
      <ol>
        <li><strong>Tận dụng 'Error Fares' và giá vé nội bộ:</strong> Đôi khi các hãng hàng không gặp lỗi hệ thống hoặc giải phóng quỹ vé nội bộ với giá cực thấp. ABTRIP sử dụng hệ thống giám sát thời gian thực để bắt trọn những khoảnh khắc này.</li>
        <li><strong>Nâng cấp từ dặm bay kết hợp tiền mặt:</strong> Thay vì mua thẳng, việc mua hạng phổ thông linh hoạt và nâng cấp là chiến thuật thông minh nhất năm 2026.</li>
        <li><strong>Chọn khung giờ 'vàng' của doanh nhân:</strong> Các chuyến bay Business thường trống vào cuối tuần trên các tuyến thương mại. Đây là lúc giá được đẩy xuống thấp nhất để lấp chỗ.</li>
      </ol>

      <img src="https://images.unsplash.com/photo-1436491865332-7a61a109c055?auto=format&fit=crop&q=80&w=1200" alt="Máy bay Business Class" class="rounded-[3rem] my-12 shadow-2xl" />

      <h2>Rủi ro khi tự săn vé và sự bảo vệ từ ABTRIP</h2>
      <p>Việc tự săn vé qua các trang web không uy tín dễ dẫn đến tình trạng vé giả hoặc không được bảo đảm quyền lợi khi chuyến bay thay đổi. Với triết lý <strong>Zero Risk</strong>, ABTRIP cam kết mọi vé Thương gia chúng tôi cung cấp đều được xác thực 100% và hỗ trợ đổi trả linh hoạt 24/7.</p>
    `
  },
  'esim-cuu-tinh-du-lich-2026': {
    title: "eSIM: 'Cứu tinh' cho những hành trình xuyên biên giới năm 2026",
    category: "Công nghệ",
    author: "Minh Quân (Tech Lead)",
    date: "2026-04-03",
    readTime: "4 phút đọc",
    image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=1200",
    content: `
      <h2>Tại sao 90% khách hàng ABTRIP chọn eSIM?</h2>
      <p>Thời đại của những chiếc SIM vật lý nhỏ bé, dễ thất lạc và phải xếp hàng mua tại sân bay đã qua. Từ năm 2026, eSIM trở thành tiêu chuẩn vàng cho mọi hành khách quốc tế, đặc biệt là khi di chuyển liên tuyến.</p>
      
      <h2>Ưu điểm vượt trội của eSIM Pro tại ABTRIP</h2>
      <ul>
        <li><strong>Kích hoạt toàn cầu:</strong> Mua tại Việt Nam, quét mã QR và có mạng ngay khi máy bay vừa hạ cánh tại London hay Tokyo.</li>
        <li><strong>Không giới hạn data:</strong> Các gói cước chuyên biệt cho từng quốc gia với tốc độ 5G thực thụ.</li>
        <li><strong>Duy trì liên lạc:</strong> Bạn vẫn giữ được SIM chính để nhận OTP ngân hàng trong khi dùng data eSIM để lướt web.</li>
      </ul>
    `
  }
};

export default function BlogDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<any>(null);

  useEffect(() => {
    // Trong thực tế, logic load bài viết theo slug từ API hoặc file local
    if (slug && blogPosts[slug as keyof typeof blogPosts]) {
      setPost(blogPosts[slug as keyof typeof blogPosts]);
    } else {
      // Fallback nếu không tìm thấy bài viết
      setPost(blogPosts['bi-mat-san-ve-thuong-gia-2026']);
    }
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) return null;

  const handleZaloRedirect = () => {
    const message = `Xin chào ABTRIP, tôi vừa đọc bài viết "${post.title}" và muốn tư vấn thêm.`;
    window.open(`https://zalo.me/0868320320?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <SEO 
        title={`${post.title} | Blog ABTRIP`}
        description={post.title}
      />

      {/* Hero Header */}
      <section className="relative h-[60vh] flex items-end pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={post.image} 
            className="w-full h-full object-cover"
            alt={post.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl space-y-8"
          >
            <button 
              onClick={() => navigate('/blog')}
              className="group flex items-center gap-3 text-white/60 hover:text-white transition-colors"
            >
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-all">
                <ArrowLeft className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">Quay lại Blog</span>
            </button>

            <div className="space-y-6">
              <span className="px-5 py-2 bg-abtrip-orange text-white rounded-xl text-[10px] font-black uppercase tracking-widest inline-block">
                {post.category}
              </span>
              <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight uppercase">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-8 text-white/60">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">{post.author}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">{post.date}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">{post.readTime}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-12 gap-20">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <article 
              className="prose prose-lg max-w-none text-gray-600 font-medium leading-relaxed 
                         prose-headings:text-abtrip-blue prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tight
                         prose-strong:text-abtrip-blue prose-strong:font-black
                         prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-8
                         prose-li:marker:text-abtrip-orange"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            
            {/* Share & Actions */}
            <div className="mt-20 pt-10 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <button className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-abtrip-blue transition-colors">
                  <Share2 className="w-5 h-5" /> Chia sẻ
                </button>
                <button className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-abtrip-blue transition-colors">
                  <Bookmark className="w-5 h-5" /> Lưu bài viết
                </button>
              </div>
              
              <button 
                onClick={handleZaloRedirect}
                className="px-8 py-4 bg-abtrip-blue text-white font-black rounded-2xl flex items-center gap-3 hover:bg-abtrip-orange transition-all shadow-xl shadow-blue-900/10 uppercase text-[10px] tracking-widest"
              >
                <MessageCircle className="w-5 h-5" /> Thảo luận cùng chuyên gia
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            {/* Newsletter Card */}
            <div className="bg-gray-950 rounded-[3rem] p-10 text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-abtrip-orange/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 space-y-8">
                <TrendingUp className="w-12 h-12 text-abtrip-orange mx-auto" />
                <h3 className="text-2xl font-black text-white uppercase tracking-tight">Stay Ahead of<br/>the Market</h3>
                <p className="text-white/40 text-sm font-medium">Nhận tin tức hàng không và ưu đãi Visa sớm nhất mỗi tuần.</p>
                <div className="space-y-4">
                  <input 
                    type="email" 
                    placeholder="Email của bạn..." 
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/30 text-sm focus:outline-none focus:border-abtrip-orange transition-all"
                  />
                  <button className="w-full py-4 bg-abtrip-orange text-white font-black rounded-2xl uppercase text-[10px] tracking-widest hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20">
                    Đăng ký ngay
                  </button>
                </div>
              </div>
            </div>

            {/* Related Topics */}
            <div className="bg-gray-50 rounded-[3rem] p-10 space-y-8">
              <h3 className="text-sm font-black text-abtrip-blue uppercase tracking-[0.3em]">Chủ đề liên quan</h3>
              <div className="space-y-6">
                {[
                  { title: "Hướng dẫn xin Visa Schengen tự túc", count: 12 },
                  { title: "Chiến thuật săn vé 0đ AirAsia", count: 8 },
                  { title: "Review các loại eSIM tại Mỹ", count: 15 }
                ].map((topic, i) => (
                  <button key={i} className="w-full flex items-center justify-between group text-left">
                    <span className="text-sm font-bold text-gray-500 group-hover:text-abtrip-blue transition-colors">{topic.title}</span>
                    <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[10px] font-black text-gray-400 group-hover:border-abtrip-orange group-hover:text-abtrip-orange transition-all">
                      {topic.count}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Consultant Card */}
            <div className="bg-white border-2 border-dashed border-gray-200 rounded-[3rem] p-10 text-center space-y-6">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" 
                alt="Expert" 
                className="w-24 h-24 rounded-3xl object-cover mx-auto shadow-2xl rotate-3"
              />
              <div className="space-y-2">
                <h4 className="text-lg font-black text-abtrip-blue uppercase tracking-tight">Vân Anh</h4>
                <p className="text-[10px] font-black text-abtrip-orange uppercase tracking-widest">Lead Ticketing Specialist</p>
              </div>
              <button 
                onClick={handleZaloRedirect}
                className="flex items-center gap-2 text-[10px] font-black text-abtrip-blue uppercase tracking-widest mx-auto hover:gap-4 transition-all"
              >
                Chat với Vân Anh <ChevronRight className="w-4 h-4 text-abtrip-orange" />
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* Next Article Preview */}
      <section className="bg-gray-50 py-32 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-4xl font-black text-abtrip-blue uppercase tracking-tighter">Tiếp tục <span className="italic font-serif text-abtrip-orange lowercase">khám phá.</span></h2>
            <button onClick={() => navigate('/blog')} className="flex items-center gap-3 text-[10px] font-black text-abtrip-blue uppercase tracking-widest hover:gap-5 transition-all">
              Tất cả bài viết <ChevronRight className="w-5 h-5 text-abtrip-orange" />
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {[blogPosts['esim-cuu-tinh-du-lich-2026']].map((post, i) => (
              <div 
                key={i}
                onClick={() => navigate(`/blog/esim-cuu-tinh-du-lich-2026`)}
                className="group cursor-pointer flex gap-8 items-start bg-white p-8 rounded-[3rem] shadow-xl shadow-blue-900/5 hover:shadow-blue-900/10 transition-all border border-transparent hover:border-blue-100"
              >
                <div className="w-40 h-40 rounded-[2rem] overflow-hidden flex-shrink-0">
                  <img src="https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="eSIM" />
                </div>
                <div className="space-y-4">
                  <span className="text-[10px] font-black text-abtrip-orange uppercase tracking-widest">Bài viết kế tiếp</span>
                  <h3 className="text-xl font-black text-abtrip-blue leading-tight group-hover:text-abtrip-orange transition-colors uppercase tracking-tight">
                    eSIM: 'Cứu tinh' cho những hành trình xuyên biên giới năm 2026
                  </h3>
                  <div className="flex items-center gap-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    <span>Minh Quân</span>
                    <span>•</span>
                    <span>4 Phút đọc</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
