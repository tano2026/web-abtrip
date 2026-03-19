export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  type: 'domestic' | 'international';
}

export const airports: Airport[] = [
  // Việt Nam (Domestic)
  { code: 'SGN', name: 'Sân bay quốc tế Tân Sơn Nhất', city: 'TP. Hồ Chí Minh', country: 'Việt Nam', type: 'domestic' },
  { code: 'HAN', name: 'Sân bay quốc tế Nội Bài', city: 'Hà Nội', country: 'Việt Nam', type: 'domestic' },
  { code: 'DAD', name: 'Sân bay quốc tế Đà Nẵng', city: 'Đà Nẵng', country: 'Việt Nam', type: 'domestic' },
  { code: 'CXR', name: 'Sân bay quốc tế Cam Ranh', city: 'Nha Trang', country: 'Việt Nam', type: 'domestic' },
  { code: 'PQC', name: 'Sân bay quốc tế Phú Quốc', city: 'Phú Quốc', country: 'Việt Nam', type: 'domestic' },
  { code: 'VCA', name: 'Sân bay quốc tế Cần Thơ', city: 'Cần Thơ', country: 'Việt Nam', type: 'domestic' },
  { code: 'HPH', name: 'Sân bay quốc tế Cát Bi', city: 'Hải Phòng', country: 'Việt Nam', type: 'domestic' },
  { code: 'VDO', name: 'Sân bay quốc tế Vân Đồn', city: 'Quảng Ninh', country: 'Việt Nam', type: 'domestic' },
  { code: 'HUI', name: 'Sân bay quốc tế Phú Bài', city: 'Huế', country: 'Việt Nam', type: 'domestic' },
  { code: 'VII', name: 'Sân bay quốc tế Vinh', city: 'Vinh', country: 'Việt Nam', type: 'domestic' },
  { code: 'DLI', name: 'Sân bay Liên Khương', city: 'Đà Lạt', country: 'Việt Nam', type: 'domestic' },
  { code: 'UIH', name: 'Sân bay Phù Cát', city: 'Quy Nhơn', country: 'Việt Nam', type: 'domestic' },
  { code: 'BMV', name: 'Sân bay Buôn Ma Thuột', city: 'Buôn Ma Thuột', country: 'Việt Nam', type: 'domestic' },
  { code: 'PXU', name: 'Sân bay Pleiku', city: 'Pleiku', country: 'Việt Nam', type: 'domestic' },
  { code: 'THD', name: 'Sân bay Thọ Xuân', city: 'Thanh Hóa', country: 'Việt Nam', type: 'domestic' },
  { code: 'VDH', name: 'Sân bay Đồng Hới', city: 'Đồng Hới', country: 'Việt Nam', type: 'domestic' },
  { code: 'VCL', name: 'Sân bay Chu Lai', city: 'Chu Lai', country: 'Việt Nam', type: 'domestic' },
  { code: 'TBB', name: 'Sân bay Tuy Hòa', city: 'Tuy Hòa', country: 'Việt Nam', type: 'domestic' },
  { code: 'VKG', name: 'Sân bay Rạch Giá', city: 'Rạch Giá', country: 'Việt Nam', type: 'domestic' },
  { code: 'CAH', name: 'Sân bay Cà Mau', city: 'Cà Mau', country: 'Việt Nam', type: 'domestic' },
  { code: 'VCS', name: 'Sân bay Côn Đảo', city: 'Côn Đảo', country: 'Việt Nam', type: 'domestic' },
  { code: 'DIN', name: 'Sân bay Điện Biên Phủ', city: 'Điện Biên Phủ', country: 'Việt Nam', type: 'domestic' },

  // Quốc tế (International) - Châu Á
  { code: 'BKK', name: 'Sân bay quốc tế Suvarnabhumi', city: 'Bangkok', country: 'Thái Lan', type: 'international' },
  { code: 'DMK', name: 'Sân bay quốc tế Don Mueang', city: 'Bangkok', country: 'Thái Lan', type: 'international' },
  { code: 'SIN', name: 'Sân bay quốc tế Changi', city: 'Singapore', country: 'Singapore', type: 'international' },
  { code: 'KUL', name: 'Sân bay quốc tế Kuala Lumpur', city: 'Kuala Lumpur', country: 'Malaysia', type: 'international' },
  { code: 'ICN', name: 'Sân bay quốc tế Incheon', city: 'Seoul', country: 'Hàn Quốc', type: 'international' },
  { code: 'GMP', name: 'Sân bay quốc tế Gimpo', city: 'Seoul', country: 'Hàn Quốc', type: 'international' },
  { code: 'PUS', name: 'Sân bay quốc tế Gimhae', city: 'Busan', country: 'Hàn Quốc', type: 'international' },
  { code: 'CJU', name: 'Sân bay quốc tế Jeju', city: 'Jeju', country: 'Hàn Quốc', type: 'international' },
  { code: 'NRT', name: 'Sân bay quốc tế Narita', city: 'Tokyo', country: 'Nhật Bản', type: 'international' },
  { code: 'HND', name: 'Sân bay quốc tế Haneda', city: 'Tokyo', country: 'Nhật Bản', type: 'international' },
  { code: 'KIX', name: 'Sân bay quốc tế Kansai', city: 'Osaka', country: 'Nhật Bản', type: 'international' },
  { code: 'TPE', name: 'Sân bay quốc tế Đào Viên', city: 'Đài Bắc', country: 'Đài Loan', type: 'international' },
  { code: 'HKG', name: 'Sân bay quốc tế Hồng Kông', city: 'Hồng Kông', country: 'Hồng Kông', type: 'international' },
  { code: 'PEK', name: 'Sân bay quốc tế Thủ đô Bắc Kinh', city: 'Bắc Kinh', country: 'Trung Quốc', type: 'international' },
  { code: 'PVG', name: 'Sân bay quốc tế Phố Đông Thượng Hải', city: 'Thượng Hải', country: 'Trung Quốc', type: 'international' },
  { code: 'CAN', name: 'Sân bay quốc tế Bạch Vân Quảng Châu', city: 'Quảng Châu', country: 'Trung Quốc', type: 'international' },
  { code: 'CGK', name: 'Sân bay quốc tế Soekarno-Hatta', city: 'Jakarta', country: 'Indonesia', type: 'international' },
  { code: 'DPS', name: 'Sân bay quốc tế Ngurah Rai', city: 'Bali', country: 'Indonesia', type: 'international' },
  { code: 'MNL', name: 'Sân bay quốc tế Ninoy Aquino', city: 'Manila', country: 'Philippines', type: 'international' },

  // Quốc tế (International) - Châu Âu
  { code: 'LHR', name: 'Sân bay London Heathrow', city: 'London', country: 'Vương quốc Anh', type: 'international' },
  { code: 'CDG', name: 'Sân bay Paris-Charles-de-Gaulle', city: 'Paris', country: 'Pháp', type: 'international' },
  { code: 'FRA', name: 'Sân bay Frankfurt', city: 'Frankfurt', country: 'Đức', type: 'international' },
  { code: 'AMS', name: 'Sân bay Amsterdam Schiphol', city: 'Amsterdam', country: 'Hà Lan', type: 'international' },
  { code: 'MAD', name: 'Sân bay Adolfo Suárez Madrid–Barajas', city: 'Madrid', country: 'Tây Ban Nha', type: 'international' },
  { code: 'FCO', name: 'Sân bay Leonardo da Vinci–Fiumicino', city: 'Rome', country: 'Ý', type: 'international' },

  // Quốc tế (International) - Châu Mỹ
  { code: 'JFK', name: 'Sân bay quốc tế John F. Kennedy', city: 'New York', country: 'Hoa Kỳ', type: 'international' },
  { code: 'LAX', name: 'Sân bay quốc tế Los Angeles', city: 'Los Angeles', country: 'Hoa Kỳ', type: 'international' },
  { code: 'SFO', name: 'Sân bay quốc tế San Francisco', city: 'San Francisco', country: 'Hoa Kỳ', type: 'international' },
  { code: 'ORD', name: 'Sân bay quốc tế O\'Hare', city: 'Chicago', country: 'Hoa Kỳ', type: 'international' },
  { code: 'YVR', name: 'Sân bay quốc tế Vancouver', city: 'Vancouver', country: 'Canada', type: 'international' },
  { code: 'YYZ', name: 'Sân bay quốc tế Toronto Pearson', city: 'Toronto', country: 'Canada', type: 'international' },

  // Quốc tế (International) - Châu Úc & Trung Đông
  { code: 'SYD', name: 'Sân bay quốc tế Sydney', city: 'Sydney', country: 'Úc', type: 'international' },
  { code: 'MEL', name: 'Sân bay quốc tế Melbourne', city: 'Melbourne', country: 'Úc', type: 'international' },
  { code: 'DXB', name: 'Sân bay quốc tế Dubai', city: 'Dubai', country: 'UAE', type: 'international' },
  { code: 'DOH', name: 'Sân bay quốc tế Hamad', city: 'Doha', country: 'Qatar', type: 'international' },
];
