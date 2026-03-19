import { motion } from 'motion/react';
import { Users, Plane, Award, Globe } from 'lucide-react';

const stats = [
  { label: 'Khách hàng tin tưởng', value: '50,000+', icon: Users, color: 'text-blue-600' },
  { label: 'Chuyến bay mỗi năm', value: '120,000+', icon: Plane, color: 'text-orange-600' },
  { label: 'Đối tác hàng không', value: '300+', icon: Globe, color: 'text-emerald-600' },
  { label: 'Năm kinh nghiệm', value: '10+', icon: Award, color: 'text-purple-600' },
];

export default function StatsSection() {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className={`p-4 rounded-2xl bg-gray-50 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1 font-mono">{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
