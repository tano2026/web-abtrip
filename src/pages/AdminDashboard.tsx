import { useState } from 'react';
import { AlertTriangle, Clock, CheckCircle2, MoreHorizontal, Plane } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('kanban');

  const alerts = [
    { id: 'PNR1', code: 'ABCXYZ', time: '2 giờ', type: 'critical', msg: 'Cảnh báo: PNR ABCXYZ sắp hết hạn Time Limit (TK TL). Cần xuất vé hoặc hủy lệnh SS ngay!' },
    { id: 'PNR2', code: 'DEF123', time: '5 giờ', type: 'warning', msg: 'Lưu ý: PNR DEF123 cần thanh toán trước 17:00 hôm nay.' }
  ];

  const kanbanData = {
    leads: [
      { id: 'L1', name: 'Nguyễn Văn A', service: 'Visa Mỹ', phone: '0901234567', date: '16/03' },
      { id: 'L2', name: 'Trần Thị B', service: 'Hộ chiếu', phone: '0987654321', date: '16/03' }
    ],
    processing: [
      { id: 'P1', name: 'Lê Hoàng C', service: 'Visa Schengen', pnr: 'HOLD_XYZ', status: 'Đang dịch thuật' }
    ],
    approved: [
      { id: 'A1', name: 'Phạm Văn D', service: 'Visa Úc', pnr: 'HOLD_ABC', status: 'Chờ xuất vé' }
    ],
    ticketed: [
      { id: 'T1', name: 'Hoàng Thị E', service: 'Combo Pháp', pnr: 'TKT_789', status: 'Hoàn tất' }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Admin Header */}
      <header className="bg-abtrip-blue text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-xl font-bold tracking-tighter mr-8">abtrip <span className="text-abtrip-orange text-sm font-normal">AI Hub</span></span>
            <nav className="hidden md:flex space-x-4">
              <button onClick={() => setActiveTab('kanban')} className={`px-3 py-2 rounded-md text-sm font-medium ${activeTab === 'kanban' ? 'bg-blue-800' : 'hover:bg-blue-800'}`}>Kanban Board</button>
              <button onClick={() => setActiveTab('alerts')} className={`px-3 py-2 rounded-md text-sm font-medium ${activeTab === 'alerts' ? 'bg-blue-800' : 'hover:bg-blue-800'}`}>Cảnh báo GDS</button>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-abtrip-orange rounded-full flex items-center justify-center font-bold text-sm">AD</div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Alerts Section */}
        <div className="mb-8 space-y-3">
          {alerts.map(alert => (
            <div key={alert.id} className={`p-4 rounded-lg border-l-4 flex items-start shadow-sm ${alert.type === 'critical' ? 'bg-red-50 border-red-500 text-red-800' : 'bg-yellow-50 border-yellow-500 text-yellow-800'}`}>
              <AlertTriangle className={`w-5 h-5 mr-3 shrink-0 mt-0.5 ${alert.type === 'critical' ? 'text-red-500' : 'text-yellow-500'}`} />
              <div className="flex-1">
                <p className="font-bold text-sm">{alert.msg}</p>
              </div>
              <button className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium text-gray-700 hover:bg-gray-50">
                Xử lý
              </button>
            </div>
          ))}
        </div>

        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[calc(100vh-250px)]">
          
          {/* Column 1: Leads */}
          <div className="bg-gray-200 rounded-xl p-4 flex flex-col">
            <h3 className="font-bold text-gray-700 mb-4 flex items-center justify-between">
              <span>Leads Mới</span>
              <span className="bg-gray-300 text-gray-700 px-2 py-0.5 rounded-full text-xs">{kanbanData.leads.length}</span>
            </h3>
            <div className="space-y-3 overflow-y-auto flex-1">
              {kanbanData.leads.map(lead => (
                <div key={lead.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 cursor-pointer hover:border-abtrip-blue transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-sm text-gray-900">{lead.name}</span>
                    <MoreHorizontal className="w-4 h-4 text-gray-400" />
                  </div>
                  <span className="inline-block px-2 py-1 bg-blue-50 text-abtrip-blue text-xs font-medium rounded mb-2">{lead.service}</span>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>{lead.phone}</span>
                    <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {lead.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Processing */}
          <div className="bg-gray-200 rounded-xl p-4 flex flex-col">
            <h3 className="font-bold text-gray-700 mb-4 flex items-center justify-between">
              <span>Đang Xử Lý Visa</span>
              <span className="bg-gray-300 text-gray-700 px-2 py-0.5 rounded-full text-xs">{kanbanData.processing.length}</span>
            </h3>
            <div className="space-y-3 overflow-y-auto flex-1">
              {kanbanData.processing.map(item => (
                <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 cursor-pointer hover:border-abtrip-blue transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-sm text-gray-900">{item.name}</span>
                  </div>
                  <span className="inline-block px-2 py-1 bg-orange-50 text-abtrip-orange text-xs font-medium rounded mb-2">{item.service}</span>
                  <div className="flex items-center text-xs text-gray-600 mb-2">
                    <Plane className="w-3 h-3 mr-1" /> PNR: <strong className="ml-1">{item.pnr}</strong>
                  </div>
                  <div className="text-xs text-gray-500 italic">{item.status}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Approved */}
          <div className="bg-gray-200 rounded-xl p-4 flex flex-col">
            <h3 className="font-bold text-gray-700 mb-4 flex items-center justify-between">
              <span>Visa Đậu (Chờ Vé)</span>
              <span className="bg-gray-300 text-gray-700 px-2 py-0.5 rounded-full text-xs">{kanbanData.approved.length}</span>
            </h3>
            <div className="space-y-3 overflow-y-auto flex-1">
              {kanbanData.approved.map(item => (
                <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm border border-green-200 cursor-pointer hover:border-green-400 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-sm text-gray-900">{item.name}</span>
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                  </div>
                  <span className="inline-block px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded mb-2">{item.service}</span>
                  <div className="flex items-center text-xs text-gray-600 mb-2">
                    <Plane className="w-3 h-3 mr-1 text-red-500" /> PNR: <strong className="ml-1 text-red-500">{item.pnr}</strong>
                  </div>
                  <button className="w-full py-1.5 bg-abtrip-blue text-white text-xs font-bold rounded hover:bg-blue-900">
                    Xuất Vé Ngay
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Ticketed */}
          <div className="bg-gray-200 rounded-xl p-4 flex flex-col">
            <h3 className="font-bold text-gray-700 mb-4 flex items-center justify-between">
              <span>Đã Xuất Vé (Done)</span>
              <span className="bg-gray-300 text-gray-700 px-2 py-0.5 rounded-full text-xs">{kanbanData.ticketed.length}</span>
            </h3>
            <div className="space-y-3 overflow-y-auto flex-1">
              {kanbanData.ticketed.map(item => (
                <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 opacity-70">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-sm text-gray-900 line-through">{item.name}</span>
                  </div>
                  <div className="flex items-center text-xs text-gray-600 mb-1">
                    <Plane className="w-3 h-3 mr-1" /> TKT: <strong>{item.pnr}</strong>
                  </div>
                  <div className="text-xs text-green-600 font-medium flex items-center">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> {item.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
