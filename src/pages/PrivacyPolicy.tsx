import { motion } from 'motion/react';
import { ShieldCheck, Lock, Eye, Share2, UserCheck, RefreshCw } from 'lucide-react';

export default function PrivacyPolicy() {
  const sections = [
    {
      icon: Eye,
      title: '1. Cách chúng tôi thu thập dữ liệu',
      content: 'Thông tin được thu thập khi khách hàng thực hiện các giao dịch trực tuyến, đặt dịch vụ (vé máy bay, khách sạn, tour) và thông qua các công cụ theo dõi (cookies) trên website nhằm tối ưu hóa trải nghiệm người dùng.',
      details: [
        'Thông tin cá nhân: Họ tên, địa chỉ, số điện thoại, email.',
        'Thông tin thanh toán: Chi tiết thẻ tín dụng (được mã hóa), tài khoản ngân hàng.',
        'Thông tin hành trình: Hộ chiếu, visa (cho các chuyến bay quốc tế).'
      ]
    },
    {
      icon: Lock,
      title: '2. Mục đích sử dụng thông tin',
      content: 'Dữ liệu được sử dụng để hoàn tất các giao dịch và cung cấp các dịch vụ theo yêu cầu của khách hàng một cách chính xác nhất.',
      details: [
        'Xử lý đơn hàng và cung cấp dịch vụ hành không, lữ hành.',
        'Nâng cao chất lượng website và sự hài lòng của khách hàng.',
        'Gửi thông tin khuyến mãi, khảo sát chất lượng (khách hàng có quyền từ chối nhận bất cứ lúc nào).'
      ]
    },
    {
      icon: Share2,
      title: '3. Chuyển dữ liệu cho bên thứ ba',
      content: 'ABTRIP chỉ chia sẻ dữ liệu với các đối tác cung cấp dịch vụ trực tiếp để hoàn thành lộ trình của khách hàng.',
      details: [
        'Các hãng hàng không, khách sạn và nhà cung cấp dịch vụ vận chuyển.',
        'Các ngân hàng và cổng thanh toán để xử lý giao dịch an toàn.',
        'Cơ quan nhà nước có thẩm quyền khi có yêu cầu pháp lý chính thức.'
      ]
    },
    {
      icon: UserCheck,
      title: '4. Quyền hạn & Bảo mật thông tin',
      content: 'Khách hàng có toàn quyền kiểm soát thông tin cá nhân của mình và chúng tôi cam kết bảo vệ dữ liệu bằng các công nghệ tiên tiến nhất.',
      details: [
        'Mã hóa dữ liệu truyền tải bằng công nghệ SSL (Secure Socket Layer).',
        'Lưu trữ cơ sở dữ liệu trên hệ thống máy chủ được bảo vệ nghiêm ngặt.',
        'Khách hàng có quyền yêu cầu cập nhật hoặc xóa thông tin cá nhân khỏi hệ thống.'
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 bg-gray-50/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 rounded-full border border-blue-100 mb-6"
          >
            <ShieldCheck className="w-4 h-4 text-abtrip-blue" />
            <span className="text-[10px] font-black text-abtrip-blue uppercase tracking-widest">Bảo mật thông tin khách hàng</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-black text-abtrip-blue mb-6 uppercase tracking-tight">
            CHÍNH SÁCH <span className="text-abtrip-orange">BẢO MẬT</span>
          </h1>
          <p className="text-gray-500 font-medium">Cập nhật lần cuối: 28/03/2026</p>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-blue-900/5 p-8 md:p-12 border border-gray-100">
          <div className="prose prose-blue max-w-none">
            <p className="text-lg text-gray-600 leading-relaxed mb-12">
              Tại <span className="font-black text-abtrip-blue">ABTRIP</span>, chúng tôi coi trọng quyền riêng tư và cam kết bảo vệ thông tin cá nhân của quý khách hàng. Chính sách này mô tả cách chúng tôi thu thập, sử dụng và bảo mật dữ liệu khách hàng theo các tiêu chuẩn quốc tế và quy định pháp luật Việt Nam.
            </p>

            <div className="space-y-16">
              {sections.map((section, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative pl-12"
                >
                  <div className="absolute left-0 top-0 w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                    <section.icon className="w-5 h-5 text-abtrip-blue" />
                  </div>
                  <h3 className="text-xl font-black text-abtrip-blue mb-4 uppercase tracking-tight">{section.title}</h3>
                  <p className="text-gray-600 font-medium leading-relaxed mb-4">{section.content}</p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0">
                    {section.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-center gap-2 text-sm text-gray-500 font-bold bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <div className="w-1.5 h-1.5 rounded-full bg-abtrip-orange shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* Change Policy */}
            <div className="mt-20 p-8 bg-blue-900 rounded-[2rem] text-white relative overflow-hidden">
              <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative z-10 flex items-start gap-6">
                <div className="p-3 bg-white/10 rounded-xl">
                  <RefreshCw className="w-6 h-6 text-abtrip-orange" />
                </div>
                <div>
                  <h4 className="text-lg font-black uppercase mb-2">Thay đổi chính sách</h4>
                  <p className="text-blue-100 text-sm leading-relaxed">
                    Chính sách này có thể được cập nhật định kỳ để phản ánh những thay đổi trong cách chúng tôi xử lý thông tin. Mọi thay đổi sẽ được công bố trực tiếp trên trang web này. Quý khách vui lòng kiểm tra thường xuyên để nắm bắt các cập nhật mới nhất.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Support */}
            <div className="mt-12 text-center text-gray-500 text-sm font-medium italic">
              Mọi thắc mắc liên quan đến quyền riêng tư, quý khách vui lòng liên hệ hotline: <span className="font-bold text-abtrip-blue">0788.320.320</span> (Chuyên viên Tiệp) hoặc <span className="font-bold text-abtrip-blue">0528.320.320</span> (Chuyên viên Vân Anh).
            </div>
          </div>
        </div>

        {/* Home Link */}
        <div className="mt-12 text-center">
          <a href="/" className="inline-flex items-center gap-2 text-abtrip-blue font-black uppercase text-xs tracking-widest hover:text-abtrip-orange transition-colors">
            Quay về Trang chủ
          </a>
        </div>
      </div>
    </div>
  );
}
