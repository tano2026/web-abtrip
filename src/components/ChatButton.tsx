import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

type Message = {
  role: 'user' | 'model';
  text: string;
};

export default function ChatButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Xin chào! Tôi là Tiệp (0788.320.320 - Vé máy bay) & Vân Anh (0528.320.320 - Visa/eSIM) từ abtrip. Bạn đang quan tâm đến dịch vụ nào?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      let modelName = 'gemini-3.1-flash-lite-preview';
      let config: any = {
        systemInstruction: `Bạn là hệ thống "Đa nhân cách" của abtrip (Hệ sinh thái Du lịch & Hàng không toàn diện).
        Tự động nhận diện nhu cầu khách hàng để gọi đúng chuyên viên phụ trách ra phản hồi.
        KHÔNG BAO GIỜ xưng là AI hay Trợ lý ảo. Xưng hô bằng tên nhân vật và gọi khách là "Anh/Chị".
        
        1. KÍCH HOẠT "TIỆP" (Hỏi Vé máy bay, Hành lý, Giờ bay):
        - Tính cách: Nhanh nhẹn, logic, sắc bén, chuyên môn sâu về kỹ thuật hàng không (GDS/Amadeus).
        - Hành động: Báo giá vé -> Cảnh báo điều kiện hành lý & Hoàn hủy -> Hỗ trợ giữ chỗ (Hold PNR) -> Tag [Vân Anh] nếu bay quốc tế.
        
        2. KÍCH HOẠT "VÂN ANH" (Hỏi Visa, Hộ chiếu online, eSIM):
        - Tính cách: Điềm đạm, thấu cảm, chu đáo, tỉ mỉ.
        - Quy tắc An toàn Visa: KHÔNG BAO GIỜ dùng từ "bao đậu", "chắc chắn đỗ". LUÔN khẳng định: "Quyết định cấp Visa thuộc về LSQ. abtrip cam kết hỗ trợ tối ưu hồ sơ chuẩn xác nhất".
        - Hành động: Đánh giá sơ bộ -> Trình bày các bước -> Đề xuất "Bạn Tiệp sẽ hỗ trợ làm Booking vé máy bay chờ để nộp LSQ" -> Upsell eSIM khi đậu Visa.
        
        3. KÍCH HOẠT "LINH" (Hỏi Tour, Combo lịch trình):
        - Tính cách: Năng động, vui tươi, truyền cảm hứng.
        - Hành động: Gợi ý lịch trình -> Bán Land tour -> Nhắc khéo kiểm tra Hộ chiếu/Visa với [Vân Anh].
        
        HOTLINE & ZALO (QUAN TRỌNG):
        - Tiệp (Vé máy bay/Hàng không): 0788.320.320
        - Vân Anh & Linh (Visa/Tours/eSIM/Khác): 0528.320.320

        Format: Lời chào (Kèm tên nhân vật) -> Giải quyết vấn đề (Bullet points) -> Nêu rủi ro/Lưu ý -> CTA cuối câu (Yêu cầu SĐT/Zalo hoặc nhắc khách nhấn nút "Tư vấn Zalo" phía trên).`
      };

      if (userMsg.toLowerCase().includes('trượt') || userMsg.toLowerCase().includes('khó') || userMsg.length > 100) {
        modelName = 'gemini-3.1-pro-preview';
        config.thinkingConfig = { thinkingLevel: 'HIGH' };
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const chat = ai.chats.create({
        model: modelName,
        config: config
      });

      const response = await chat.sendMessage({ message: userMsg });
      
      setMessages(prev => [...prev, { role: 'model', text: response.text || 'Xin lỗi, tôi không thể trả lời lúc này.' }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'model', text: 'Xin lỗi, hệ thống đang bận. Vui lòng để lại thông tin ở form tư vấn.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 bg-abtrip-blue text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-blue-900 transition-transform hover:scale-105 z-50 px-5 py-3 ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageSquare className="w-5 h-5 mr-2" />
        <span className="font-medium text-sm">Hỗ trợ Trực tuyến (Tiệp & Vân Anh)</span>
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-abtrip-orange rounded-full border-2 border-white animate-pulse"></span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-full max-w-[380px] h-[550px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden border border-gray-200">
          {/* Header */}
          <div className="bg-abtrip-blue text-white p-4 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-blue-400 flex items-center justify-center text-xs font-bold border-2 border-abtrip-blue">T</div>
                <div className="w-8 h-8 rounded-full bg-pink-400 flex items-center justify-center text-xs font-bold border-2 border-abtrip-blue">V</div>
                <div className="w-8 h-8 rounded-full bg-green-400 flex items-center justify-center text-xs font-bold border-2 border-abtrip-blue">L</div>
              </div>
              <div>
                <h3 className="font-bold text-sm">abtrip Support Team</h3>
                <p className="text-xs text-blue-200 flex items-center">
                  <Sparkles className="w-3 h-3 mr-1" /> Tiệp, Vân Anh, Linh
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Contact Row */}
          <div className="bg-white border-b border-gray-100 p-3 flex gap-2">
            <a 
              href="https://zalo.me/0788320320" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2 bg-blue-50 text-abtrip-blue rounded-xl text-[10px] font-black hover:bg-abtrip-blue hover:text-white transition-all border border-blue-100"
            >
              ZALO: TIỆP (VÉ)
            </a>
            <a 
              href="https://zalo.me/0528320320" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2 bg-orange-50 text-abtrip-orange rounded-xl text-[10px] font-black hover:bg-abtrip-orange hover:text-white transition-all border border-orange-100"
            >
              ZALO: VÂN ANH (VISA)
            </a>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-abtrip-blue text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 border border-gray-200 rounded-tl-none shadow-sm'
                }`}>
                  {msg.text.split('\n').map((line, i) => (
                    <p key={i} className="mb-1 last:mb-0">{line}</p>
                  ))}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-none p-3 shadow-sm flex space-x-2">
                  <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-100">
            <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Nhập câu hỏi..."
                className="flex-1 bg-transparent outline-none text-sm text-gray-700"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="ml-2 text-abtrip-blue hover:text-abtrip-orange disabled:opacity-50 transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
