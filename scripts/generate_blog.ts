import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";
import { config } from 'dotenv';
config();

// Initialize Gemini
const apiKey = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("CRITICAL ERROR: GEMINI_API_KEY or VITE_GEMINI_API_KEY is not set in environment.");
  process.exit(1);
}

const genAI = new GoogleGenAI({ apiKey });
const modelName = process.env.VITE_GEMINI_MODEL || process.env.GEMINI_MODEL || "gemini-1.5-flash";

async function generateBlogPost(topic: string) {
  const prompt = `Bạn là một chuyên gia Content Marketing và SEO chuyên ngành Du lịch & Hàng không làm việc tại ABTRIP (Hệ sinh thái Hàng không & Di trú chuyên nghiệp).
  Nhiệm vụ: Viết một bài blog chuyên sâu, mang tính tư vấn cao về chủ đề: "${topic}".
  
  YÊU CẦU NỘI DUNG:
  1. Ngôn ngữ: Tiếng Việt, văn phong sắc sảo, thực tế, "người thật việc thật".
  2. Tên tác giả: Vân Anh (ABTRIP Expert).
  3. Tư duy "Zero Risk": Luôn phân tích rủi ro khách hàng gặp phải (mất tiền, trễ chuyến, bị lừa...) và cách ABTRIP giải quyết rủi ro đó.
  4. Cấu trúc: Tiêu đề hấp dẫn, Tóm tắt ngắn (excerpt), Các mục H2 (ít nhất 3 mục), Kết luận và CTA mạnh mẽ hướng về dịch vụ của ABTRIP (vé máy bay, visa, eSIM).
  5. Category: Phải chọn đúng 1 trong các danh mục: ["Visa", "Vé máy bay", "Cẩm nang", "eSIM", "Định cư"].
  6. Image: Cung cấp 1 từ khóa tiếng Anh (1-2 từ) liên quan nhất đến bài viết để tìm ảnh trên Unsplash.
  
  FORMAT ĐẦU RA (JSON ONLY):
  {
    "title": "Tiêu đề bài viết",
    "slug": "tieu-de-khong-dau-cach-nhau-boi-dau-gach-ngang",
    "excerpt": "Đoạn tóm tắt ngắn khoảng 2 câu",
    "category": "Tên danh mục chọn từ danh sách trên",
    "author": "Vân Anh (ABTRIP Expert)",
    "imageKeyword": "unsplash-search-keyword",
    "content": "Nội dung bài viết bằng định dạng Markdown (sử dụng H2, strong, bullet points, v.v.)"
  }
  
  Hãy viết theo hướng tư vấn chuyên sâu, không viết chung chung. Trả về DUY NHẤT mã JSON.`;

  try {
    console.log(`Generating content for: ${topic}...`);
    const response = await genAI.models.generateContent({
      model: modelName,
      contents: [{ role: 'user', parts: [{ text: prompt }] }]
    });
    const text = response.text || "";
    
    // Extract JSON from response
    let jsonStr = text.trim();
    if (jsonStr.includes('```json')) {
      jsonStr = jsonStr.split('```json')[1].split('```')[0].trim();
    } else if (jsonStr.includes('```')) {
      jsonStr = jsonStr.split('```')[1].split('```')[0].trim();
    }
    
    const postData = JSON.parse(jsonStr);
    
    // Add date and final image URL
    postData.date = new Date().toLocaleDateString('vi-VN', { 
      year: 'numeric', 
      month: '2-digit', 
      day: '2-digit' 
    }).split('/').reverse().join('-'); // YYYY-MM-DD
    
    // Construct a beautiful Unsplash URL using the keyword
    postData.image = `https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200&sig=${Math.random()}`; // Fallback
    if (postData.imageKeyword) {
        // In a real app we might fetch from Unsplash API, but for now we use keyword-based source or similar
        postData.image = `https://source.unsplash.com/featured/1200x800?travel,${postData.imageKeyword}`;
    }

    const fileName = `${postData.slug}.json`;
    const dirPath = path.join(process.cwd(), "src/data/blog");
    const filePath = path.join(dirPath, fileName);
    
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    
    fs.writeFileSync(filePath, JSON.stringify(postData, null, 2));
    console.log(`✅ Success! Blog post saved: ${fileName}`);
    return postData;
  } catch (error) {
    console.error(`❌ Error generating blog for "${topic}":`, error);
    return null;
  }
}

const topics = [
  "Bí mật săn vé máy bay hạng Thương gia giá rẻ bất ngờ năm 2026",
  "Tại sao hồ sơ Visa Schengen của bạn bị từ chối? Góc nhìn từ chuyên gia",
  "eSIM du lịch: Tại sao nó là 'cứu tinh' cho kỳ nghỉ hè của bạn?",
  "Quy trình xin Visa Mỹ 2026: Những thay đổi quan trọng bạn cần biết",
  "Mua vé máy bay online và rủi ro bị mất tiền oan - Cách ABTRIP bảo vệ bạn",
  "Hành trình định cư tay nghề tại Úc năm 2026: Cơ hội và Thách thức"
];

async function run() {
    console.log("🚀 Starting Blog Generation Service...");
    for (const topic of topics) {
        await generateBlogPost(topic);
        // Small delay to avoid rate limits
        await new Promise(resolve => setTimeout(resolve, 2000));
    }
    console.log("✨ All tasks completed!");
}

run();
