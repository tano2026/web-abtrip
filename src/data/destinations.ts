export interface Destination {
  id: string;
  name: string;
  image: string;
  price: string;
  tag: string;
  rating: number;
  description: string;
  advice: {
    tiep: string;
    linh: string;
    vanAnh: string;
  };
}

export const destinations: Destination[] = [
  { 
    id: 'paris',
    name: 'Paris, Pháp', 
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1200', 
    price: '18.500.000đ',
    tag: 'Châu Âu',
    rating: 4.9,
    description: 'Paris, kinh đô ánh sáng, nơi hội tụ của nghệ thuật, thời trang và ẩm thực tinh tế. Từ tháp Eiffel hùng vĩ đến những con phố cổ kính ở Montmartre, Paris luôn mang đến một sức hút khó cưỡng cho mọi du khách.',
    advice: {
      tiep: 'Vé máy bay đi Paris đang có giá tốt nhất vào tháng 5, hãy đặt sớm để giữ chỗ. Tôi có thể hỗ trợ bạn tìm các chuyến bay quá cảnh ngắn hoặc bay thẳng của Vietnam Airlines/Air France.',
      linh: 'Gợi ý tour Paris - Versailles 4 ngày 3 đêm, check-in tháp Eiffel và bảo tàng Louvre. Đừng quên thưởng thức một bữa tối lãng mạn trên du thuyền sông Seine nhé!',
      vanAnh: 'Hồ sơ Visa Pháp cần chuẩn bị trước 2 tháng. Vân Anh sẽ hỗ trợ bạn dịch thuật, chứng minh tài chính và hoàn thiện hồ sơ để đạt tỷ lệ đậu cao nhất.'
    }
  },
  { 
    id: 'tokyo',
    name: 'Tokyo, Nhật Bản', 
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1200', 
    price: '12.000.000đ',
    tag: 'Châu Á',
    rating: 4.8,
    description: 'Tokyo là sự kết hợp hoàn hảo giữa truyền thống và hiện đại. Bạn có thể tìm thấy những ngôi đền cổ kính nằm ngay cạnh những tòa nhà chọc trời rực rỡ ánh đèn neon.',
    advice: {
      tiep: 'Các chuyến bay đến Tokyo thường xuyên có ưu đãi hành lý. Tiệp sẽ check ngay các hãng như JAL, ANA hoặc Vietjet để bạn có lựa chọn tối ưu nhất.',
      linh: 'Tour Tokyo - Kyoto - Osaka ngắm hoa anh đào là lựa chọn tuyệt vời nhất. Hãy trải nghiệm tàu Shinkansen và thưởng thức sushi tại chợ cá Tsukiji.',
      vanAnh: 'Visa Nhật Bản hiện tại rất thuận tiện. Vân Anh hướng dẫn bạn làm E-visa nhanh chóng, chỉ cần ảnh thẻ và hộ chiếu quét.'
    }
  },
  { 
    id: 'seoul',
    name: 'Seoul, Hàn Quốc', 
    image: 'https://images.unsplash.com/photo-1538681105587-85640961bf8b?auto=format&fit=crop&q=80&w=1200', 
    price: '9.500.000đ',
    tag: 'Châu Á',
    rating: 4.7,
    description: 'Seoul sôi động với làn sóng Hallyu, những khu mua sắm sầm uất và cung điện Gyeongbokgung cổ kính. Một điểm đến không thể bỏ qua cho những tín đồ yêu thích văn hóa Hàn Quốc.',
    advice: {
      tiep: 'Vé đi Seoul đang có nhiều chuyến bay thẳng từ Hà Nội và TP.HCM. Giá cực tốt cho các nhóm từ 2 người trở lên.',
      linh: 'Combo Seoul - Jeju 5 ngày 4 đêm, trải nghiệm mặc Hanbok và tham quan các studio phim nổi tiếng.',
      vanAnh: 'Vân Anh hỗ trợ làm Visa Hàn Quốc (C-3-9) với tỷ lệ đậu cao. Đặc biệt hỗ trợ visa 5 năm cho các hộ khẩu thành phố lớn.'
    }
  },
  { 
    id: 'new-york',
    name: 'New York, Mỹ', 
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=1200', 
    price: '25.000.000đ',
    tag: 'Châu Mỹ',
    rating: 4.9,
    description: 'New York - "Thành phố không bao giờ ngủ". Từ quảng trường Thời Đại rực rỡ đến công viên Trung Tâm yên bình, New York là điểm đến mơ ước của mọi tín đồ du lịch.',
    advice: {
      tiep: 'Chặng bay đến New York khá dài. Tiệp sẽ tư vấn cho bạn các chặng dừng chân hợp lý tại Nhật Bản hoặc Hàn Quốc để giảm bớt mệt mỏi.',
      linh: 'Khám phá New York sôi động: Tượng Nữ thần Tự do, Empire State Building và các show diễn Broadway đẳng cấp.',
      vanAnh: 'Visa Mỹ (B1/B2) là thế mạnh của Vân Anh. Tôi sẽ hướng dẫn bạn cách trả lời phỏng vấn tự tin và chuẩn bị bộ hồ sơ thuyết phục nhất.'
    }
  },
  { 
    id: 'bali',
    name: 'Bali, Indonesia', 
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200', 
    price: '7.500.000đ',
    tag: 'Trending Now',
    rating: 4.9,
    description: 'Bali - "Hòn đảo của những vị thần". Nơi đây nổi tiếng với những bãi biển tuyệt đẹp, những thửa ruộng bậc thang xanh mướt và nền văn hóa Hindu độc đáo.',
    advice: {
      tiep: 'Bay Bali hiện tại có rất nhiều chuyến bay thẳng của Vietjet và Vietnam Airlines. Tiệp sẽ săn vé giờ vàng để bạn có giá tốt nhất.',
      linh: 'Trải nghiệm xích đu Bali Swing, tham quan đền Uluwatu và thưởng thức hải sản tại Jimbaran là những điều không thể bỏ qua.',
      vanAnh: 'Indonesia miễn visa cho công dân Việt Nam. Vân Anh khuyên bạn nên chuẩn bị sẵn bảo hiểm du lịch và khai báo hải quan điện tử trước khi bay.'
    }
  },
  { 
    id: 'phu-quoc',
    name: 'Phú Quốc, Việt Nam', 
    image: 'https://images.unsplash.com/photo-1589782182703-2aad69c6a23d?auto=format&fit=crop&q=80&w=1200', 
    price: '3.500.000đ',
    tag: 'Hot Deal',
    rating: 4.8,
    description: 'Đảo ngọc Phú Quốc với những bãi cát trắng mịn, nước biển trong xanh và những khu nghỉ dưỡng đẳng cấp quốc tế. Điểm đến lý tưởng cho kỳ nghỉ gia đình.',
    advice: {
      tiep: 'Tiệp luôn có quỹ vé đoàn giá rẻ đi Phú Quốc. Hãy liên hệ để nhận báo giá cho nhóm gia đình bạn nhé.',
      linh: 'Khám phá VinWonders, Safari và đi cáp treo hòn Thơm. Linh sẽ thiết kế lịch trình tối ưu để bạn không bỏ lỡ bất kỳ trải nghiệm nào.',
      vanAnh: 'Du lịch trong nước cực kỳ đơn giản. Vân Anh hỗ trợ bạn đặt phòng khách sạn và xe đưa đón sân bay với giá ưu đãi.'
    }
  },
  { 
    id: 'bangkok',
    name: 'Bangkok, Thái Lan', 
    image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?auto=format&fit=crop&q=80&w=1200', 
    price: '4.200.000đ',
    tag: 'Top Choice',
    rating: 4.7,
    description: 'Bangkok - thành phố của những nụ cười. Thiên đường mua sắm, ẩm thực đường phố và những ngôi chùa vàng rực rỡ.',
    advice: {
      tiep: 'Vé đi Bangkok cực rẻ nếu bạn bay vào giữa tuần. Tiệp sẽ tư vấn hãng bay phù hợp với nhu cầu mua sắm của bạn.',
      linh: 'Shopping tại Siam Paragon, đi thuyền trên sông Chao Phraya và thưởng thức Pad Thai chuẩn vị.',
      vanAnh: 'Thái Lan miễn visa cho Việt Nam. Vân Anh nhắc bạn lưu ý về quy định mang theo tiền mặt tối thiểu khi nhập cảnh.'
    }
  },
  { 
    id: 'singapore',
    name: 'Singapore', 
    image: 'https://images.unsplash.com/photo-1525625239445-a288b03f9970?auto=format&fit=crop&q=80&w=1200', 
    price: '5.800.000đ',
    tag: 'Must Visit',
    rating: 4.8,
    description: 'Quốc đảo sư tử hiện đại, sạch đẹp và văn minh. Nơi hội tụ của những công trình kiến trúc tương lai và không gian xanh mát.',
    advice: {
      tiep: 'Sân bay Changi là một điểm đến theo đúng nghĩa đen. Tiệp sẽ hướng dẫn bạn cách check-in sớm để tận hưởng các dịch vụ tại đây.',
      linh: 'Tham quan Gardens by the Bay, Marina Bay Sands và đảo Sentosa. Linh có sẵn vé tham quan giá rẻ cho bạn.',
      vanAnh: 'Vân Anh hỗ trợ bạn khai báo SG Arrival Card trực tuyến nhanh gọn để nhập cảnh Singapore suôn sẻ.'
    }
  },
];
