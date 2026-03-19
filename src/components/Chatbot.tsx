import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

type Message = {
  role: 'user' | 'model';
  text: string;
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Xin chào! Tôi là Chuyên viên Tư vấn AI của OneWorld. Tôi có thể giúp gì cho bạn về Hộ chiếu hoặc Visa?' }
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
      let modelName = 'gemini-3.1-flash-lite-preview';
      let config: any = {
        systemInstruction: `Bạn là Chuyên viên Tư vấn Di trú và Hàng không Cao cấp tại OneWorld. 
        Nhiệm vụ: tư vấn thủ tục Hộ chiếu online và Visa các nước cho khách hàng Việt Nam.
        Tông giọng: Chuyên nghiệp, thấu cảm, minh bạch, tạo sự an tâm. Trả lời gãy gọn, có cấu trúc (Bullet points).
        Quy tắc: 
        - Hộ chiếu: Giải thích quy trình làm online qua Cổng dịch vụ công. Nhấn mạnh dịch vụ hỗ trợ nộp hồ sơ chuẩn xác.
        - Visa: Phân loại khách (Dễ/Trung bình/Khó). KHÔNG BAO GIỜ cam kết đậu 100%, cam kết tỷ lệ đậu cao nhất.
        - Hàng không: Luôn nhắc nhở yêu cầu "Booking vé máy bay khứ hồi" trong hồ sơ Visa. Đề xuất dịch vụ giữ chỗ (Hold booking) chuẩn IATA.
        - Luôn kêu gọi khách hàng để lại SĐT/Zalo ở form đăng ký để chuyên viên con người hỗ trợ chuyên sâu.`
      };

      // If the user asks a complex question (e.g., specific country requirements, complex history), use Pro model with Thinking
      if (userMsg.toLowerCase().includes('trượt') || userMsg.toLowerCase().includes('khó') || userMsg.length > 100) {
        modelName = 'gemini-3.1-pro-preview';
        config.thinkingConfig = { thinkingLevel: 'HIGH' };
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const chat = ai.chats.create({
        model: modelName,
        config: config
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
              <Bot className="w-6 h-6 text-gold" />
              <div>
                <h3 className="font-bold text-sm">OneWorld AI Assistant</h3>
                <p className="text-xs text-blue-200 flex items-center">
                  <Sparkles className="w-3 h-3 mr-1" /> Trợ lý thông minh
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
