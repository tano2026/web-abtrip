import { useState, useRef, ChangeEvent } from 'react';
import { Upload, FileSearch, AlertCircle, CheckCircle2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

export default function DocumentAnalyzer() {
  const [image, setImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setAnalysis('');
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeDocument = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    setAnalysis('');

    try {
      // Extract base64 data
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              },
            },
            {
              text: `Bạn là chuyên gia kiểm tra giấy tờ di trú. Hãy phân tích hình ảnh này (có thể là Hộ chiếu, Visa, hoặc ảnh thẻ). 
              1. Xác định loại giấy tờ.
              2. Đánh giá chất lượng ảnh (có bị mờ, lóa sáng, cắt góc không).
              3. Đối với ảnh thẻ: Có đúng chuẩn ICAO không (nền trắng, nhìn thẳng, không đeo kính, không hở răng)?
              4. Đưa ra lời khuyên ngắn gọn xem ảnh này có đủ tiêu chuẩn nộp hồ sơ không.
              Lưu ý: Không đọc hoặc trích xuất thông tin cá nhân (PII) như số hộ chiếu, tên, ngày sinh để bảo mật. Chỉ nhận xét về mặt hình thức.`,
            },
          ],
        },
      });

      setAnalysis(response.text || 'Không thể phân tích hình ảnh này.');
    } catch (error) {
      console.error('Analysis error:', error);
      setAnalysis('Đã xảy ra lỗi khi phân tích. Vui lòng thử lại.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 text-navy rounded-2xl mb-6">
            <FileSearch className="w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Kiểm Tra Ảnh Thẻ / Giấy Tờ Bằng AI</h2>
          <p className="text-gray-600">Tải lên ảnh thẻ hoặc giấy tờ của bạn để AI của chúng tôi đánh giá xem có đạt chuẩn nộp hồ sơ Đại sứ quán không.</p>
        </div>

        <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200 shadow-sm">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Upload Area */}
            <div className="flex flex-col items-center justify-center">
              {image ? (
                <div className="relative w-full aspect-[3/4] max-h-[400px] rounded-xl overflow-hidden border-2 border-dashed border-gray-300 bg-white flex items-center justify-center">
                  <img src={image} alt="Uploaded document" className="max-w-full max-h-full object-contain" />
                  <button 
                    onClick={() => { setImage(null); setAnalysis(''); }}
                    className="absolute top-2 right-2 bg-white/80 backdrop-blur text-gray-700 p-2 rounded-full hover:bg-white shadow-sm"
                  >
                    Xóa
                  </button>
                </div>
              ) : (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full aspect-[3/4] max-h-[400px] rounded-xl border-2 border-dashed border-navy/30 bg-white hover:bg-blue-50 transition-colors flex flex-col items-center justify-center cursor-pointer text-navy"
                >
                  <Upload className="w-12 h-12 mb-4 opacity-50" />
                  <p className="font-medium text-center px-4">Nhấn để tải ảnh lên<br/><span className="text-sm font-normal text-gray-500">(JPG, PNG)</span></p>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/jpeg, image/png" 
                className="hidden" 
              />
              
              <button
                onClick={analyzeDocument}
                disabled={!image || isAnalyzing}
                className="mt-6 w-full py-3 bg-navy text-white font-semibold rounded-lg hover:bg-blue-900 transition-colors disabled:opacity-50 flex items-center justify-center"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Đang phân tích...
                  </>
                ) : (
                  'Phân tích ngay'
                )}
              </button>
            </div>

            {/* Results Area */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm h-full flex flex-col">
              <h3 className="text-lg font-bold text-navy mb-4 flex items-center border-b pb-4">
                <CheckCircle2 className="w-5 h-5 text-green-500 mr-2" />
                Kết quả đánh giá
              </h3>
              
              <div className="flex-1 overflow-y-auto prose prose-sm max-w-none text-gray-700">
                {analysis ? (
                  <div className="whitespace-pre-wrap">{analysis}</div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-gray-400 opacity-70 py-10">
                    <AlertCircle className="w-12 h-12 mb-3" />
                    <p className="text-center">Tải ảnh lên và nhấn "Phân tích ngay" để xem kết quả đánh giá từ AI.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
