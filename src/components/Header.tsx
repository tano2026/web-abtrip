import { Phone, Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-navy tracking-tighter">
              ONE<span className="text-gold">WORLD</span>
            </div>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#services" className="text-gray-600 hover:text-navy font-medium">Dịch vụ</a>
            <a href="#combo" className="text-gray-600 hover:text-navy font-medium">Gói Combo</a>
            <a href="#reviews" className="text-gray-600 hover:text-navy font-medium">Đánh giá</a>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#lead-form" className="hidden md:inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-md text-white bg-navy hover:bg-blue-900 transition-colors">
              Tư vấn miễn phí
            </a>
            <button className="md:hidden p-2 text-gray-600">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
