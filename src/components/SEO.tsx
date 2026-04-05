import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

const DEFAULT_TITLE = "ABTRIP | Hệ sinh thái Hàng không & Di trú chuyên nghiệp";
const DEFAULT_DESC = "ABTRIP cung cấp giải pháp đặt vé máy bay GDS trực tiếp, tư vấn Visa chuyên sâu, eSIM quốc tế và định cư toàn cầu. Chuyên nghiệp, tin cậy, an toàn tuyệt đối.";
const DEFAULT_KEYWORDS = "vé máy bay, visa, định cư, eSIM, du lịch, abtrip, amadeus, sabre, tư vấn di trú";
const DEFAULT_IMAGE = "/og-image.png";

export default function SEO({ 
  title, 
  description, 
  keywords, 
  image = DEFAULT_IMAGE,
  url,
  type = "website"
}: SEOProps) {
  const location = useLocation();
  const currentUrl = url || window.location.origin + location.pathname;
  const fullTitle = title ? `${title} | ABTRIP` : DEFAULT_TITLE;
  const fullDesc = description || DEFAULT_DESC;

  useEffect(() => {
    // Update Title
    document.title = fullTitle;

    // Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', fullDesc);

    // Update Meta Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', keywords || DEFAULT_KEYWORDS);

    // Update OpenGraph Tags
    const ogTags = {
      'og:title': fullTitle,
      'og:description': fullDesc,
      'og:image': image,
      'og:url': currentUrl,
      'og:type': type,
      'twitter:card': 'summary_large_image',
      'twitter:title': fullTitle,
      'twitter:description': fullDesc,
      'twitter:image': image,
    };

    Object.entries(ogTags).forEach(([property, content]) => {
      let tag = document.querySelector(`meta[property="${property}"]`) || 
                document.querySelector(`meta[name="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(property.includes('og:') ? 'property' : 'name', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    });

  }, [fullTitle, fullDesc, keywords, image, currentUrl, type]);

  return null; // This component doesn't render anything
}
