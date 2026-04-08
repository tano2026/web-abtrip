import { ShieldCheck, Phone, Mail, MapPin, Facebook, Youtube, Home, Plane, Printer, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 pt-24 pb-12 font-sans border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* VỀ CHÚNG TÔI */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Về chúng tôi</h4>
            <ul className="space-y-4 text-sm">
              {[
                { label: 'Giới thiệu', path: '/ve-chung-toi' },
                { label: 'Điều khoản sử dụng', path: '/dieu-khoan-su-dung' },
                { label: 'Chính sách bảo mật', path: '/chinh-sach-bao-mat' },
                { label: 'Tin tức', path: '/blog' },
                { label: 'Hợp tác đại lý', path: '/doi-tac' },
                { label: 'Liên hệ', path: '/lien-he' }
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className="hover:text-abtrip-orange transition-colors flex items-center group">
                    <ArrowRight className="w-3 h-3 mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* BẠN CÒN THẮC MẮC? */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Bạn còn thắc mắc?</h4>
            <ul className="space-y-4 text-sm">
              {['Hướng dẫn thanh toán', 'Tra cứu đơn hàng', 'Thông tin chuyển khoản', 'Làm thủ tục trực tuyến', 'Kiểm tra trạng thái chuyến bay'].map((item) => (
                <li key={item}>
                  <Link to="/" className="hover:text-abtrip-orange transition-colors flex items-center group">
                    <ArrowRight className="w-3 h-3 mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* BẠN CẦN HỖ TRỢ */}
          <div className="lg:col-span-1">
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Bạn cần hỗ trợ</h4>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start gap-4 group">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-abtrip-orange/20 transition-colors">
                  <Home className="w-4 h-4 text-abtrip-orange" />
                </div>
                <span className="leading-relaxed">Trụ sở: Số 6 ngõ 113, đường Ngọc Thụy, Tổ 1, Long Biên, Hà Nội</span>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-abtrip-orange/20 transition-colors">
                  <MapPin className="w-4 h-4 text-abtrip-orange" />
                </div>
                <span className="leading-relaxed">Văn phòng: Sân bay Quốc tế Nội Bài (T1 & T2), Hà Nội</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-abtrip-orange/20 transition-colors">
                  <Phone className="w-4 h-4 text-abtrip-orange" />
                </div>
                <span className="font-bold text-white tracking-tight">0868.320.320</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-abtrip-orange/20 transition-colors">
                  <Mail className="w-4 h-4 text-abtrip-orange" />
                </div>
                <span className="hover:text-white transition-colors">info@abtrip.vn</span>
              </li>
            </ul>
          </div>

          {/* ĐĂNG KÝ EMAIL */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Đăng ký email</h4>
            <p className="text-sm mb-6 leading-relaxed opacity-70">Nhận ngay thông tin khuyến mãi và ưu đãi độc quyền từ abtrip.</p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Email của bạn..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-abtrip-orange transition-colors"
               />
              <button className="absolute right-2 top-2 bottom-2 bg-abtrip-orange hover:bg-orange-600 text-white px-4 rounded-lg text-xs font-bold transition-all">
                GỬI
              </button>
            </div>
            <div className="mt-10 flex items-center gap-4">
              <a 
                href="http://online.gov.vn/Home/WebDetails/98271?AspxAutoDetectCookieSupport=1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block"
              >
                <img 
                  src="http://online.gov.vn/Content/Images/sct_tmdt.png" 
                  alt="Đã thông báo Bộ Công Thương" 
                  className="h-12 opacity-90 hover:opacity-100 transition-opacity"
                />
              </a>
              <div className="flex gap-2">
                <a 
                  href="https://www.facebook.com/Abtrip" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Facebook className="w-5 h-5 fill-current" />
                </a>
                <a 
                  href="https://www.youtube.com/@abtripvn" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-red-600 transition-colors"
                >
                  <Youtube className="w-5 h-5 fill-current" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="text-2xl font-bold text-white tracking-tighter">abtrip</div>
            <div className="h-px w-12 bg-white/10 hidden md:block" />
            <div className="text-[10px] leading-relaxed opacity-50 max-w-xl">
              <p className="font-bold uppercase mb-1">Công ty TNHH Thương Mại Du Lịch và Dịch Vụ Hàng Không ABTRIP</p>
              <p>Số ĐKKD 0109972765 - Mã số thuế 0109972765</p>
              <p>© 2020. Bản quyền thuộc về Công ty TNHH Thương Mại Du Lịch và Dịch Vụ Hàng Không ABTRIP</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <img src="https://images.dmca.com/Badges/dmca-badge-w150-5x1-07.png?ID=8e0e4b2d-9e4b" alt="DMCA.com Protection Status" className="h-6 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all" />
            <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
              <ShieldCheck className="w-4 h-4 text-abtrip-blue" />
              <span className="text-[8px] font-bold uppercase tracking-widest text-white">IATA Accredited</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
