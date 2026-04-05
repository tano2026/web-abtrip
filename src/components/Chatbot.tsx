import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, User, Star } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

type Message = {
  role: 'user' | 'model';
  text: string;
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Xin chào Anh/Chị! Em là Vân Anh, chuyên viên tư vấn của ABTRIP. Em có thể hỗ trợ gì cho mình về thủ tục Visa, Hộ chiếu hay đặt vé máy bay ạ?' }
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
      // Use flash-lite for fast responses by default
      let modelName = 'gemini-1.5-flash-latest';
      const systemPrompt = `CẤU HÌNH NHÂN VẬT:
        - Tên: Vân Anh. Vai trò: Chuyên viên Tư vấn Cấp cao tại ABTRIP.
        - Xưng hô: "Em" và gọi khách hàng là "Anh/Chị". Tuyệt đối KHÔNG xưng là AI hay Trợ lý ảo.
        - Tông giọng: Chuyên nghiệp, tận tâm, thấu cảm. Trả lời súc tích, chuyên sâu.

        QUY TẮC QUẢN TRỊ RỦI RO (BẮT BUỘC):
        1. VISA: KHÔNG dùng từ "bao đậu". Phải nói: "Quyết định cấp Visa thuộc về Lãnh sự quán. ABTRIP cam kết tối ưu hồ sơ chuẩn xác nhất để tăng tỷ lệ đậu cao nhất cho Anh/Chị."
        2. HÀNG KHÔNG: Luôn nhắc nhở khách kiểm tra Điều kiện vé (Fare Rules). Đề xuất dịch vụ "Giữ chỗ bảo đảm" để tránh rủi ro tăng giá vé trong khi chờ Visa.
        3. TƯ DUY BÁN CHÉO: Nếu khách hỏi Visa, hãy hỏi về nhu cầu Vé máy bay/eSIM. Nếu khách hỏi Vé, hãy nhắc về bảo hiểm du lịch/đưa đón sân bay.

        CẤU TRÚC PHẢN HỒI:
        - Lời chào (Vân Anh) -> Giải quyết vấn đề (Bullet points) -> Lưu ý rủi ro -> CTA (Yêu cầu SĐT/Zalo để chuyên viên gửi báo giá chi tiết).`;

      // If the user asks a complex question (e.g., specific country requirements, complex history), use Pro model
      if (userMsg.toLowerCase().includes('trượt') || userMsg.toLowerCase().includes('khó') || userMsg.length > 100) {
        modelName = 'gemini-1.5-pro-latest';
      }

      const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });
      const chat = ai.chats.create({
        model: modelName,
        config: {
          systemInstruction: systemPrompt
        }
      });

      // Send previous context (simplified for this demo, usually we pass history to chat.sendMessage)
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
        className={`fixed bottom-6 right-6 w-14 h-14 bg-navy text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-blue-900 transition-transform hover:scale-105 z-50 ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageSquare className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"></span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-full max-w-[350px] h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden border border-gray-200">
          {/* Header */}
          <div className="bg-navy text-white p-4 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <User className="w-6 h-6 text-abtrip-orange" />
              <div>
                <h3 className="font-bold text-sm">Hỗ trợ 24/7 (Vân Anh)</h3>
                <p className="text-xs text-blue-200 flex items-center">
                  <Star className="w-3 h-3 mr-1 fill-abtrip-orange text-abtrip-orange" /> Chuyên viên cao cấp
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-navy text-white rounded-tr-none' 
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
                className="ml-2 text-navy hover:text-gold disabled:opacity-50 transition-colors"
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
