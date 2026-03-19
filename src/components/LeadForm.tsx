import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

type FormData = {
  name: string;
  phone: string;
  service: string;
};

export default function LeadForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>();
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const onSubmit = async (data: FormData) => {
    try {
      setErrorMsg('');
      await addDoc(collection(db, 'leads'), {
        ...data,
        createdAt: serverTimestamp()
      });
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error("Error adding document: ", error);
      setErrorMsg('Có lỗi xảy ra, vui lòng thử lại sau.');
    }
  };

  return (
    <section id="lead-form" className="py-20 bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-5" />
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl text-navy">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">Nhận Tư Vấn Miễn Phí</h2>
            <p className="text-gray-600">Để lại thông tin, chuyên viên của chúng tôi sẽ liên hệ đánh giá hồ sơ trong vòng 30 phút.</p>
          </div>

          {isSuccess ? (
            <div className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-xl text-center">
              <h3 className="text-xl font-bold mb-2">Đăng ký thành công!</h3>
              <p>Cảm ơn bạn. Chúng tôi sẽ liên hệ qua Zalo/SĐT sớm nhất.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Họ và tên *</label>
                <input 
                  {...register("name", { required: "Vui lòng nhập họ tên", minLength: 2 })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy focus:border-navy outline-none transition-all"
                  placeholder="Nguyễn Văn A"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Số điện thoại / Zalo *</label>
                <input 
                  {...register("phone", { required: "Vui lòng nhập số điện thoại", minLength: 8 })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy focus:border-navy outline-none transition-all"
                  placeholder="090 123 4567"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Dịch vụ quan tâm *</label>
                <select 
                  {...register("service", { required: "Vui lòng chọn dịch vụ" })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy focus:border-navy outline-none transition-all bg-white"
                >
                  <option value="">-- Chọn dịch vụ --</option>
                  <option value="Hộ chiếu Online">Làm Hộ chiếu Online</option>
                  <option value="Visa Mỹ">Visa Mỹ</option>
                  <option value="Visa Châu Âu (Schengen)">Visa Châu Âu (Schengen)</option>
                  <option value="Visa Úc/Canada">Visa Úc/Canada</option>
                  <option value="Visa Châu Á (Nhật, Hàn, Đài,...)">Visa Châu Á (Nhật, Hàn, Đài,...)</option>
                  <option value="Khác">Khác</option>
                </select>
                {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service.message}</p>}
              </div>

              {errorMsg && <p className="text-red-500 text-sm text-center">{errorMsg}</p>}

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 px-6 bg-gold hover:bg-yellow-500 text-navy font-bold rounded-lg transition-colors shadow-lg shadow-gold/20 disabled:opacity-70"
              >
                {isSubmitting ? 'Đang gửi...' : 'Gửi Yêu Cầu Tư Vấn'}
              </button>
              <p className="text-xs text-center text-gray-500 mt-4">
                Thông tin của bạn được bảo mật tuyệt đối theo tiêu chuẩn quốc tế.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
