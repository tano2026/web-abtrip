import { motion } from 'motion/react';

const stats = [
  { label: "Khách hàng tin tưởng", value: "50,000+", suffix: "" },
  { label: "Tỷ lệ Visa thành công", value: "98.5", suffix: "%" },
  { label: "Năm kinh nghiệm", value: "10", suffix: "+" },
  { label: "Đối tác hàng không", value: "500", suffix: "+" }
];

export default function StatsSection() {
  return (
    <section className="py-20 bg-abtrip-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-4xl md:text-5xl font-black text-abtrip-orange mb-2">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-sm font-bold text-blue-100 uppercase tracking-widest opacity-70">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
