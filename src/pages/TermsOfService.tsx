import { motion } from 'motion/react';
import SEO from '../components/SEO';
import { ScrollText, ShieldCheck, CreditCard, Ticket, RefreshCcw, HelpCircle } from 'lucide-react';

export default function TermsOfService() {
  const sections = [
    {
      id: 'general',
      title: 'Phần I: Điều kiện chung',
      icon: ScrollText,
      content: 'Chào mừng quý khách đến với hệ thống thương mại điện tử của ABTRIP. Bằng việc truy cập và sử dụng website này, quý khách đồng ý tuân thủ các điều khoản và điều kiện được quy định tại đây. ABTRIP cung cấp các dịch vụ bao gồm nhưng không giới hạn ở: Đặt vé máy bay trực tuyến, tư vấn Visa, eSIM quốc tế và các dịch vụ lữ hành khác.'
    },
    {
      id: 'booking',
      title: 'Phần II: Đặt vé và Thanh toán',
      icon: CreditCard,
      content: 'Quy trình đặt vé được thực hiện thông qua hệ thống kết nối GDS trực tiếp. Giá vé hiển thị bao gồm thuế và phí tại thời điểm tra cứu. Quý khách có trách nhiệm thanh toán đúng thời hạn quy định để giữ chỗ. Mọi sự chậm trễ có thể dẫn đến việc hủy đơn hàng tự động từ hãng hàng công.'
    },
    {
      id: 'e-ticket',
      title: 'Phần III: Nhận vé điện tử',
      icon: Ticket,
      content: 'Sau khi thanh toán thành công, vé điện tử (E-ticket) sẽ được gửi qua Email hoặc SMS/Zalo theo thông tin quý khách đã đăng ký. Quý khách vui lòng kiểm tra kỹ thông tin trên vé và liên hệ ngay với chúng tôi nếu có sai sót.'
    },
    {
      id: 'cancellation',
      title: 'Phần IV: Hủy và Hoàn vé',
      icon: RefreshCcw,
      content: 'Việc hủy và hoàn vé tuân theo quy định riêng của từng hãng hàng không và hạng vé. Phí dịch vụ của ABTRIP là không hoàn lại trong mọi trường hợp. Tiền hoàn vé (sau khi trừ phí) sẽ được chuyển trả theo phương thức thanh toán ban đầu hoặc theo thỏa thuận.'
    },
    {
      id: 'privacy',
      title: 'Phần VII: Bảo mật thông tin',
      icon: ShieldCheck,
      content: 'Chúng tôi cam kết bảo vệ thông tin cá nhân của quý khách theo quy chuẩn của Bộ Công Thương. Thông tin chỉ được sử dụng cho mục đích cung cấp dịch vụ và nâng cao trải nghiệm khách hàng. ABTRIP không chia sẻ dữ liệu cho bên thứ ba khi chưa có sự đồng ý của quý khách.'
    },
    {
      id: 'complaints',
      title: 'Phần VIII: Giải quyết khiếu nại',
      icon: HelpCircle,
      content: 'Mọi khiếu nại liên quan đến dịch vụ sẽ được abtrip tiếp nhận và xử lý trong vòng 24-48 giờ làm việc. Chúng tôi cam kết bảo vệ quyền lợi hợp pháp của người tiêu dùng trên tinh thần tôn trọng pháp luật và sự thấu hiểu.'
    }
  ];

  return (
    <div className="bg-white min-h-screen pt-32 pb-24">
      <SEO 
        title="Điều khoản sử dụng | ABTRIP" 
        description="Điều khoản và điều kiện sử dụng dịch vụ tại hệ thống thương mại điện tử ABTRIP. Đảm bảo quyền lợi khách hàng và tuân thủ quy định Bộ Công Thương."
      />
      
      {/* Header */}
      <div className="max-w-4xl mx-auto px-4 mb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-black text-abtrip-blue mb-6 uppercase tracking-tight">
            ĐIỀU KHOẢN <span className="text-abtrip-orange">SỬ DỤNG</span>
          </h1>
          <div className="h-1.5 w-24 bg-abtrip-orange mx-auto rounded-full mb-8" />
          <p className="text-gray-500 text-lg font-medium leading-relaxed italic">
            "Minh bạch thông tin - Bảo vệ quyền lợi khách hàng theo quy định của Bộ Công Thương"
          </p>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4">
        <div className="space-y-12">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="flex gap-6">
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-abtrip-blue group-hover:bg-abtrip-blue group-hover:text-white transition-all duration-300 shadow-sm">
                    <section.icon className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-black text-abtrip-blue mb-4 uppercase tracking-wide group-hover:text-abtrip-orange transition-colors">
                    {section.title}
                  </h3>
                  <div className="text-gray-600 leading-loose font-medium text-[15px] p-6 bg-gray-50/50 rounded-2xl border border-gray-100 group-hover:bg-white group-hover:shadow-xl group-hover:shadow-blue-900/5 transition-all">
                    {section.content}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Legal Footer */}
        <div className="mt-24 p-8 bg-abtrip-blue rounded-[2.5rem] text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <ShieldCheck className="w-40 h-40" />
          </div>
          <div className="relative z-10">
            <h4 className="text-lg font-black mb-4 uppercase tracking-[0.2em]">Thông tin doanh nghiệp</h4>
            <div className="space-y-2 text-sm text-blue-100 font-medium">
              <p>Công ty TNHH Thương mại Du lịch và Dịch vụ Hàng không ABTRIP</p>
              <p>Mã số thuế: 0109972765</p>
              <p>Trụ sở: Số 6 ngõ 113, đường Ngọc Thụy, Tổ 1, Long Biên, Hà Nội</p>
              <p>Văn phòng: Nhà ga T1 & T2 Sân bay Quốc tế Nội Bài</p>
            </div>
            <div className="mt-8 flex items-center gap-6">
              <img 
                src="https://abtrip.vn/Content/images/da-thong-bao-bo-cong-thuong.png" 
                alt="Đã thông báo Bộ Công Thương" 
                className="h-12 brightness-0 invert"
              />
              <p className="text-[10px] uppercase font-black tracking-widest opacity-60">
                Chấp hành nghiêm chỉnh quy định thương mại điện tử Việt Nam
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
