import { motion } from 'framer-motion';
import { Eye, Heart, TrendingUp, Zap, CheckCircle, ArrowUpRight } from 'lucide-react';

export default function BoostServices() {
  const boostServices = [
    {
      id: 1,
      title: 'زيادة مشاهدات تيك توك',
      subtitle: '3000 مشاهدة',
      price: '10',
      icon: Eye,
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'bg-cyan-600/10 border-cyan-500/20',
      badge: 'عرض مميز',
      badgeColor: 'bg-cyan-600',
      features: [
        '3000 مشاهدة حقيقية',
        'زيادة سريعة',
        'حسابات حقيقية',
        'تأثير إيجابي على الـ Algorithm',
        'دعم مستمر',
      ],
      whatsappMsg: 'مرحباً، أريد زيادة 3000 مشاهدة لتيك توك بـ 10 درهم من JAWIX STORE',
    },
    {
      id: 2,
      title: 'زيادة لايكات تيك توك',
      subtitle: '500 لايك',
      price: '15',
      icon: Heart,
      color: 'from-pink-500 to-red-600',
      bgColor: 'bg-pink-600/10 border-pink-500/20',
      badge: 'الأكثر تفاعلاً',
      badgeColor: 'bg-pink-600',
      features: [
        '500 لايك حقيقي',
        'تفاعل حقيقي',
        'زيادة المصداقية',
        'تأثير على الظهور',
        'جودة عالية',
      ],
      whatsappMsg: 'مرحباً، أريد زيادة 500 لايك لتيك توك بـ 15 درهم من JAWIX STORE',
    },
  ];

  return (
    <section id="boost" className="relative py-24 sm:py-32 bg-gray-950">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-[500px] h-[500px] bg-pink-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-cyan-600/10 border border-cyan-500/20 rounded-full px-5 py-2 mb-6">
            <TrendingUp size={16} className="text-cyan-400" />
            <span className="text-cyan-300 text-sm font-medium">زيادة المشاهدات والتفاعل</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">
            ركز حسابك على
            <span className="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
              {' '}تيك توك
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            زد مشاهداتك ولايكات واحصل على تفاعل حقيقي لحسابك على تيك توك
          </p>
        </motion.div>

        {/* Boost Cards */}
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {boostServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div
                className={`h-full rounded-2xl sm:rounded-3xl border ${service.bgColor} p-6 sm:p-8 transition-all duration-300 hover:border-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/5 hover:-translate-y-1`}
              >
                {/* Badge */}
                <div className={`inline-flex items-center gap-1 ${service.badgeColor} rounded-full px-3 py-1 mb-5`}>
                  <Zap size={12} className="text-white" />
                  <span className="text-white text-xs font-bold">{service.badge}</span>
                </div>

                {/* Icon */}
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <service.icon size={28} className="text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-4">{service.subtitle}</p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
                      {service.price}
                    </span>
                    <span className="text-gray-400 text-lg">درهم</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle size={18} className="text-green-400 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={`https://wa.me/212699494884?text=${encodeURIComponent(service.whatsappMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 w-full py-4 rounded-xl font-bold text-white transition-all duration-300 hover:scale-105 bg-gradient-to-r ${service.color} shadow-lg`}
                >
                  <ArrowUpRight size={18} />
                  اطلب عبر واتساب
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-3 text-gray-400 text-sm">
            <span className="flex items-center gap-1">
              <CheckCircle size={14} className="text-green-400" />
              تفاعل حقيقي 100%
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle size={14} className="text-green-400" />
              نتائج فورية
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle size={14} className="text-green-400" />
              أسعار مناسبة
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
