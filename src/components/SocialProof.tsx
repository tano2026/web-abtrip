import { Star } from 'lucide-react';

export default function SocialProof() {
  const reviews = [
    {
      name: "Nguyễn Văn A",
      service: "Visa Mỹ",
      text: "Hồ sơ của tôi từng rớt 1 lần do tự làm. Nhờ đội ngũ tư vấn phân tích lại điểm yếu và hướng dẫn phỏng vấn, tôi đã đậu Visa Mỹ 1 năm. Rất chuyên nghiệp!",
      rating: 5
    },
    {
      name: "Trần Thị B",
      service: "Hộ chiếu Online",
      text: "Tôi không rành công nghệ, được các bạn hỗ trợ chụp ảnh lại cho đúng chuẩn ICAO và nộp hồ sơ dịch vụ công. 10 ngày sau hộ chiếu gửi về tận nhà.",
      rating: 5
    },
    {
      name: "Lê Hoàng C",
      service: "Visa Schengen",
      text: "Gói combo có kèm booking vé máy bay rất tiện lợi. Tôi không phải lo lắng mất tiền vé nếu lỡ trượt. May mắn là hồ sơ đậu ngay lần đầu.",
      rating: 5
    }
  ];

  return (
    <section id="reviews" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Khách Hàng Nói Gì Về Chúng Tôi</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Hàng ngàn khách hàng đã tin tưởng và thành công cùng OneWorld.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex text-gold mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{review.text}"</p>
              <div>
                <p className="font-bold text-navy">{review.name}</p>
                <p className="text-sm text-gray-500">{review.service}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
