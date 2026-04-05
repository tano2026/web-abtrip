export interface PricingMatrix {
  baseFlight: number;
  hotelNightly: {
    threeStar: number;
    fourStar: number;
    fiveStar: number;
  };
  dailyExpense: number;
  visaFee: number;
}

export interface Destination {
  id: string;
  name: string;
  image: string;
  price: string;
  tag: string;
  rating: number;
  description: string;
  marketingHook?: string;
  highlights?: string[];
  mustVisit?: string[];
  mustEat?: string[];
  photoSpots?: string[];
  travelNotes?: string[];
  pricingMatrix?: PricingMatrix;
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
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1200', 
    price: '18.500.000đ',
    tag: 'Châu Âu',
    rating: 4.9,
    marketingHook: 'Cảm hứng hành trình tại kinh đô ánh sáng đầy thơ mộng.',
    highlights: ['Bay thẳng 12h cùng Vietnam Airlines', 'Hỗ trợ thủ tục Visa Schengen tận tâm', 'Bí kíp dạo bước Paris như người bản địa'],
    mustVisit: ['Tháp Eiffel', 'Bảo tàng Louvre', 'Đồi Montmartre', 'Du thuyền sông Seine'],
    mustEat: ['Bánh Croissant nóng hổi', 'Ốc sên Escargot', 'Bánh Macaron Ladurée', 'Rượu vang Bordeaux'],
    photoSpots: ['Quảng trường Trocadéro', 'Cầu Pont Alexandre III', 'Khải Hoàn Môn', 'Vườn Tuileries'],
    travelNotes: ['Thời tiết Paris đẹp nhất từ tháng 4 đến tháng 6.', 'Nên mang theo giày đi bộ thoải mái.', 'Cẩn thận với đồ đạc cá nhân tại các khu vực đông người.'],
    pricingMatrix: {
      baseFlight: 18500000,
      hotelNightly: { threeStar: 2500000, fourStar: 4500000, fiveStar: 8500000 },
      dailyExpense: 3000000,
      visaFee: 3500000
    },
    description: 'Paris không chỉ là kinh đô ánh sáng, mà là nơi mỗi góc phố đều kể một câu chuyện tình. Hãy cùng abtrip tận hưởng sự tinh tế, lãng mạn và đẳng cấp trong từng nhịp thở của Paris.',
    advice: {
      tiep: 'Chào bạn! Tiệp đang có quỹ vé hạng Thương gia bay thẳng rất đẹp cho chặng HAN-CDG. Nếu bạn muốn hành trình thoải mái nhất, hãy để tôi giữ chỗ ưu tiên giúp bạn nhé.',
      linh: 'Linh gợi ý bạn dành một buổi chiều ngồi cafe tại khu Marais và thưởng thức bữa tối riêng tư ngắm tháp Eiffel. Những trải nghiệm nhỏ này mới thực sự là Paris!',
      vanAnh: 'Visa Pháp hiện tại đang khá đông, nhưng Vân Anh sẽ đồng hành cùng bạn chuẩn bị hồ sơ chỉn chu nhất để tối ưu khả năng đạt được tấm vé vào Châu Âu.'
    }
  },
  { 
    id: 'tokyo',
    name: 'Tokyo, Nhật Bản', 
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=1200', 
    price: '12.000.000đ',
    tag: 'Châu Á',
    rating: 4.8,
    marketingHook: 'Gợi ý khám phá sự giao thoa hoàn hảo giữa hiện đại và truyền thống.',
    highlights: ['Trải nghiệm tàu Shinkansen hiện đại', 'Thưởng thức ẩm thực tinh tế chuẩn Michelin', 'Hỗ trợ tận tình thủ tục Visa Nhật Bản'],
    mustVisit: ['Giao lộ Shibuya', 'Đền Senso-ji', 'Tháp Tokyo Skytree', 'Chợ cá Tsukiji'],
    mustEat: ['Sushi tại chợ cá', 'Mì Ramen Ichiran', 'Thịt bò Wagyu', 'Bánh Wagashi truyền thống'],
    photoSpots: ['Ngã tư Shibuya', 'Phố Harajuku', 'Công viên Shinjuku Gyoen', 'TeamLab Borderless'],
    travelNotes: ['Nên mua thẻ JR Pass nếu bạn di chuyển giữa các thành phố.', 'Nên đặt bàn trước tại các nhà hàng nổi tiếng.', 'Người Nhật rất coi trọng sự đúng giờ.'],
    pricingMatrix: {
      baseFlight: 12000000,
      hotelNightly: { threeStar: 1800000, fourStar: 3200000, fiveStar: 6500000 },
      dailyExpense: 2000000,
      visaFee: 1500000
    },
    description: 'Tokyo là bài học về sự chính xác và sáng tạo tuyệt vời của con người. Hãy để abtrip dẫn dắt bạn khám phá vẻ đẹp tinh hoa của xứ Phù Tang một cách trọn vẹn nhất.',
    advice: {
      tiep: 'Tiệp nắm giữ quỹ vé khuyến mãi của JAL and ANA dành riêng cho khách hàng abtrip. Nếu đi đoàn gia đình, Tiệp sẽ xin giá ưu đãi tốt nhất cho bạn.',
      linh: 'Đừng chỉ đi Shibuya nhé! Linh sẽ dẫn bạn đến những góc phố cổ Daikanyama cực chill hoặc trải nghiệm trà đạo yên tĩnh giữa lòng Tokyo sầm uất.',
      vanAnh: 'Nhật Bản đã có E-visa rất thuận tiện. Vân Anh sẽ hướng dẫn bạn chuẩn bị giấy tờ để quá trình cấp visa diễn ra suôn sẻ và nhanh chóng nhất.'
    }
  },
  { 
    id: 'seoul',
    name: 'Seoul, Hàn Quốc', 
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=1200', 
    price: '9.500.000đ',
    tag: 'Châu Á',
    rating: 4.7,
    marketingHook: 'Cùng chạm vào làn sóng Hallyu tại thủ đô đầy năng lượng.',
    highlights: ['Khám phá cung điện Gyeongbokgung cổ kính', 'Mua sắm thỏa thích tại Myeongdong', 'Tư vấn tận tâm Visa Hàn Quốc 5 năm'],
    mustVisit: ['Cung điện Gyeongbokgung', 'Tháp N Seoul', 'Làng cổ Bukchon Hanok', 'Đảo Nami'],
    mustEat: ['Thịt nướng BBQ Hàn Quốc', 'Cơm trộn Bibimbap', 'Gà rán Seoul', 'Bánh gạo cay Tteokbokki'],
    photoSpots: ['Thư viện Starfield', 'Làng tranh bích họa Ihwa', 'Suối Cheonggyecheon', 'Dongdaemun Design Plaza'],
    travelNotes: ['Tải app Naver Map để tìm đường dễ dàng hơn.', 'Mua thẻ T-money để đi lại bằng tàu điện và xe bus.', 'Sạc dự phòng là vật bất ly thân khi đi Seoul.'],
    pricingMatrix: {
      baseFlight: 9500000,
      hotelNightly: { threeStar: 1500000, fourStar: 2800000, fiveStar: 5500000 },
      dailyExpense: 1500000,
      visaFee: 1200000
    },
    description: 'Seoul là nơi hiện đại và truyền thống đan cài một cách khéo léo. Một chuyến đi đến Seoul cùng abtrip sẽ mang lại cho bạn những cảm hứng sáng tạo và trải nghiệm làm đẹp dẫn đầu xu hướng.',
    advice: {
      tiep: 'Bay Seoul có rất nhiều khung giờ đẹp. Tiệp khuyên bạn nên chọn chuyến bay đêm để có trọn vẹn ngày đầu tiên tại xứ sở Kim Chi. Để Tiệp check giá tốt cho bạn nhé.',
      linh: 'Linh gợi ý bạn thử trải nghiệm mặc Hanbok và dạo quanh làng cổ Bukchon. Đây là cách tuyệt vời nhất để lưu giữ những khung hình đẹp tại Seoul.',
      vanAnh: 'Visa 5 năm (Multi) là đặc quyền rất hay cho khách hàng ở các thành phố lớn. Vân Anh sẽ trực tiếp tư vấn cách củng cố hồ sơ để bạn có hành trình dài hạn.'
    }
  },
  { 
    id: 'new-york',
    name: 'New York, Mỹ', 
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=1200', 
    price: '25.000.000đ',
    tag: 'Châu Mỹ',
    rating: 4.9,
    marketingHook: 'Khám phá trái tim của thế giới - Nơi mọi giấc mơ bắt đầu.',
    highlights: ['Hành trình xuyên Thái Bình Dương đẳng cấp', 'Hỗ trợ tận tình chuẩn bị hồ sơ Visa Mỹ', 'Check-in Times Square biểu tượng'],
    mustVisit: ['Quảng trường Thời đại', 'Tượng Nữ thần Tự do', 'Công viên Trung tâm Central Park', 'Đỉnh tòa nhà Empire State'],
    mustEat: ['Pizza New York style', 'Hambuger Shake Shack', 'Bánh Bagel', 'Dẻ sườn nướng'],
    photoSpots: ['Cầu Brooklyn', 'The Vessel', 'Flatiron Building', 'High Line Park'],
    travelNotes: ['Visa Mỹ cần chuẩn bị trước ít nhất 2 tháng.', 'Tiền tip là văn hóa bắt buộc tại các nhà hàng ở Mỹ.', 'Hệ thống tàu điện ngầm New York hoạt động 24/7.'],
    pricingMatrix: {
      baseFlight: 25000000,
      hotelNightly: { threeStar: 3500000, fourStar: 6500000, fiveStar: 12500000 },
      dailyExpense: 4000000,
      visaFee: 5000000
    },
    description: 'New York là biểu tượng của sự thành công và năng động toàn cầu. Cùng abtrip, bạn sẽ có một hành trình mở rộng tầm nhìn và kết nối với những giá trị quốc tế đỉnh cao.',
    advice: {
      tiep: 'Bay đi Mỹ hãy ưu tiên các chặng trung chuyển tại Hàn hoặc Nhật để có dịch vụ tốt nhất. Tiệp sẽ tính toán chặng bay sao cho bạn ít mệt mỏi nhất sau chuyến bay dài.',
      linh: 'Linh khuyên bạn không nên bỏ lỡ một show diễn Broadway hay thưởng thức cocktail tại một quán bar rooftop ngắm nhìn toàn cảnh Manhattan về đêm.',
      vanAnh: 'Vân Anh sẽ hướng dẫn bạn cách trả lời phỏng vấn visa Mỹ tự tin và chuẩn bị hồ sơ logic nhất. Chúng tôi luôn đồng hành sát sao cùng bạn.'
    }
  },
  { 
    id: 'bali',
    name: 'Bali, Indonesia', 
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200', 
    price: '7.500.000đ',
    tag: 'Trending Now',
    rating: 4.9,
    marketingHook: 'Thiên đường nghỉ dưỡng và tìm lại sự cân bằng cho tâm hồn.',
    highlights: ['Resort riêng tư giữa rừng nhiệt đới', 'Điểm đến miễn visa hoàn toàn cho người Việt', 'Ẩm thực biển Fine Dining sang trọng'],
    mustVisit: ['Ruộng bậc thang Tegalalang', 'Đền Tanah Lot', 'Rừng khỉ Ubud', 'Bãi biển Kuta'],
    mustEat: ['Lợn sữa quay Babi Guling', 'Vịt nướng Bebek Betutu', 'Hải sản nướng tại Jimbaran', 'Nasi Campur'],
    photoSpots: ['Cổng trời Lempuyang', 'Xích đu Bali Swing', 'Thác nước Sekumpul', 'Tirta Gangga'],
    travelNotes: ['Nên thuê xe máy để tự khám phá các ngóc ngách của đảo.', 'Cẩn thận với khỉ tại các đền chùa.', 'Dùng kem chống nắng thường xuyên vì nắng Bali khá gắt.'],
    pricingMatrix: {
      baseFlight: 7500000,
      hotelNightly: { threeStar: 1200000, fourStar: 2500000, fiveStar: 5500000 },
      dailyExpense: 1000000,
      visaFee: 0
    },
    description: 'Bali không chỉ có biển, mà còn là một không gian chữa lành tuyệt vời. Hãy để abtrip chăm chút cho chuyến nghỉ dưỡng của bạn để bạn có thể tái tạo năng lượng hoàn hảo nhất.',
    advice: {
      tiep: 'Đã có đường bay thẳng từ cả Hà Nội và TP.HCM đi Bali rồi đấy! Tiệp khuyên bạn hãy chọn bay thẳng để có nhiều thời gian tận hưởng hòn đảo xinh đẹp này hơn.',
      linh: 'Linh có danh sách các khu villa riêng tư cực đẹp ở Ubud. Nếu bạn đi cùng người thương hoặc gia đình, đây sẽ là lựa chọn tuyệt vời nhất.',
      vanAnh: 'Dù miễn visa nhưng Vân Anh sẽ giúp bạn hoàn thiện tờ khai hải quan điện tử và đóng thuế du lịch qua mạng trước để việc nhập cảnh diễn ra nhanh chóng.'
    }
  },
  { 
    id: 'phu-quoc',
    name: 'Phú Quốc, Việt Nam', 
    image: 'https://images.unsplash.com/photo-1589782182703-2aad69c6a23d?auto=format&fit=crop&q=80&w=1200', 
    price: '3.500.000đ',
    tag: 'Hot Deal',
    rating: 4.8,
    marketingHook: 'Đảo Ngọc Việt Nam - Thiên đường nghỉ dưỡng cho mọi gia đình.',
    highlights: ['Quần thể vui chơi giải trí đẳng cấp quốc tế', 'Giá vé máy bay đoàn tốt nhất thị trường', 'Dịch vụ đón tiễn sân bay chuyên nghiệp'],
    mustVisit: ['VinWonders & Safari', 'Cáp treo Hòn Thơm', 'Bãi Sao', 'Chùa Hộ Quốc'],
    mustEat: ['Bún quậy Thanh Hùng', 'Gỏi cá trích', 'Hải sản Hàm Ninh', 'Nước mắm Phú Quốc'],
    photoSpots: ['Thị trấn Hoàng Hôn Sunset Town', 'Bãi Khem', 'Grand World', 'Chuồn Chuồn Bistro'],
    travelNotes: ['Tháng 11 đến tháng 4 là mùa đẹp nhất để đi Phú Quốc.', 'Nên mua vé tham quan trước để tránh xếp hàng.', 'Thuê xe ô tô tự lái rất phổ biến tại đây.'],
    pricingMatrix: {
      baseFlight: 3500000,
      hotelNightly: { threeStar: 800000, fourStar: 1500000, fiveStar: 3500000 },
      dailyExpense: 800000,
      visaFee: 0
    },
    description: 'Phú Quốc luôn là sự lựa chọn số 1 cho những kỳ nghỉ ngắn ngày. abtrip là đối tác chiến lược của các tập đoàn khách sạn lớn tại đây, đảm bảo quyền lợi VIP nhất cho bạn.',
    advice: {
      tiep: 'Tiệp giữ quỹ vé series bay Phú Quốc rất ổn định. Dù mùa cao điểm, abtrip vẫn cam kết hỗ trợ bạn có vé với mức giá bình ổn nhất dành cho đoàn gia đình/công ty.',
      linh: 'Đi Phú Quốc đừng chỉ ở Resort. Hãy để Linh gợi ý cho bạn các tour cano khám phá hòn Móng Tay, hòn Gầm Ghì - đẹp không kém gì Maldives đâu nhé!',
      vanAnh: 'Vân Anh sẽ hỗ trợ xuất hóa đơn đỏ nhanh chóng cho các doanh nghiệp đặt trọn gói dịch vụ tại Phú Quốc qua abtrip.'
    }
  },
  { 
    id: 'bangkok',
    name: 'Bangkok, Thái Lan', 
    image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?auto=format&fit=crop&q=80&w=1200', 
    price: '4.200.000đ',
    tag: 'Top Choice',
    rating: 4.7,
    marketingHook: 'Thiên đường mua sắm và ẩm thực đường phố sầm uất.',
    highlights: ['Mua sắm tại các siêu trung tâm thương mại', 'Trải nghiệm ẩm thực Michelin Guide đường phố', 'Thủ tục nhập cảnh đơn giản, hỗ trợ tận tình'],
    mustVisit: ['Hoàng cung Thái Lan', 'Chùa Wat Arun', 'Chợ nổi Damnoen Saduak', 'Trung tâm thương mại Siam Paragon'],
    mustEat: ['Pad Thai', 'Xôi xoài', 'Tom Yum Goong', 'Trà sữa Thái'],
    photoSpots: ['Wat Arun lúc hoàng hôn', 'IconSiam', 'Chợ đêm Jodd Fairs', 'Sông Chao Phraya'],
    travelNotes: ['Hãy mặc quần áo kín đáo khi tham quan đền chùa.', 'Nên trải nghiệm xe Tuk Tuk nhưng nhớ mặc cả giá nhé.', 'Cài app Grab để gọi xe thuận tiện.'],
    pricingMatrix: {
      baseFlight: 4200000,
      hotelNightly: { threeStar: 700000, fourStar: 1300000, fiveStar: 3200000 },
      dailyExpense: 700000,
      visaFee: 0
    },
    description: 'Bangkok luôn tràn đầy năng lượng và nụ cười. Chuyến đi cùng abtrip sẽ giúp bạn khám phá những góc nhìn mới lạ và tận hưởng thiên đường mua sắm sầm uất bậc nhất khu vực.',
    advice: {
      tiep: 'Tiệp đang có deal rất tốt cho Vietnam Airlines đi Thái Lan. Bay hãng lớn vừa thoải mái hành lý mua sắm, vừa không lo bị delay, để Tiệp tư vấn thêm cho bạn.',
      linh: 'Linh khuyên bạn nên dành một buổi tối đi du thuyền trên sông Chao Phraya để thưởng thức bữa tối và ngắm cảnh các ngôi chùa lung linh huyền ảo.',
      vanAnh: 'Thái Lan miễn visa nhưng thỉnh thoảng sẽ có kiểm tra ngẫu nhiên về tài chính và lưu trú. Vân Anh sẽ hướng dẫn bạn chuẩn bị đầy đủ để tự tin nhập cảnh.'
    }
  },
  { 
    id: 'singapore',
    name: 'Singapore', 
    image: 'https://images.unsplash.com/photo-1525625239445-a288b03f9970?auto=format&fit=crop&q=80&w=1200', 
    price: '5.800.000đ',
    tag: 'Must Visit',
    rating: 4.8,
    marketingHook: 'Gợi ý hành trình tại quốc đảo văn minh và xanh mát nhất thế giới.',
    highlights: ['Jewel Changi - Sân bay đẹp nhất thế giới', 'Gardens by the Bay lung linh sắc màu', 'Hệ thống giao thông công cộng cực kỳ hiện đại'],
    mustVisit: ['Gardens by the Bay', 'Đảo Sentosa', 'Marina Bay Sands', 'Sân bay Jewel Changi'],
    mustEat: ['Cua sốt ớt Chilli Crab', 'Cơm gà Hải Nam', 'Cháo ếch Geylang', 'Bánh mì nướng Kaya'],
    photoSpots: ['Thác nước trong nhà Jewel', 'Cây khổng lồ Supertree Grove', 'Tượng sư tử Merlion', 'Khu phố màu sắc Little India'],
    travelNotes: ['Khách Việt Nam bắt buộc phải khai báo ICA trước khi nhập cảnh.', 'Hệ thống tàu điện MRT bao phủ toàn bộ quốc gia.', 'Nên mang theo bình nước cá nhân vì nước máy ở đây uống được luôn.'],
    pricingMatrix: {
      baseFlight: 5800000,
      hotelNightly: { threeStar: 2000000, fourStar: 3800000, fiveStar: 8500000 },
      dailyExpense: 1800000,
      visaFee: 0
    },
    description: 'Singapore là hình mẫu tuyệt vời về sự kết hợp giữa công nghệ và thiên nhiên. Hãy cùng abtrip trải nghiệm một chuyến đi an toàn, văn minh và tràn đầy cảm hứng tại quốc đảo sư tử.',
    advice: {
      tiep: 'Tiệp sẽ hướng dẫn bạn cách nhận các voucher ưu đãi mua sắm tại sân bay Changi khi bạn đặt vé tại abtrip. Có rất nhiều quyền lợi mà nhiều người thường bỏ qua đấy!',
      linh: 'Linh khuyên bạn nên dành trọn một ngày để vui chơi tại Universal Studios và thưởng thức show diễn nhạc nước "Wings of Time" vào buổi tối.',
      vanAnh: 'Việc khai báo ICA online đôi khi gây chút rắc rối cho người mới. Đừng lo, Vân Anh sẽ hỗ trợ bạn khai báo chỉ trong 5 phút để bạn yên tâm lên đường.'
    }
  },
];
