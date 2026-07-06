import { motion } from 'framer-motion';
import { Globe, Server, CheckCircle, Star } from 'lucide-react';

export default function WebServices() {
  const services = [
    {
      id: 1,
      title: 'موقع ويب كامل مع هوست',
      price: '99',
      period: 'مرة واحدة',
      icon: Globe,
      color: 'from-purple-600 to-blue-600',
      bgColor: 'bg-purple-600/10',
      borderColor: 'border-purple-500/20',
      features: [
        'تصميم احترافي ومتجاوب',
        'هوست (استضافة) مجاني',
        'شهادة SSL أمنية',
        'سلة مشتريات',
        'لوحة تحكم كاملة',
        'دعم فني مستمر',
        'نمو احترافي',
      ],
      popular: true,
      cta: 'اطلب الآن عبر واتساب',
      whatsappMsg: 'مرحباً، أريد طلب موقع ويب كامل مع هوست بـ 99 درهم من JAWIX STORE',
    },
    {
      id: 2,
      title: 'موقع ويب بدون هوست',
      price: '30',
      period: 'مرة واحدة',
      icon: Server,
      color: 'from-blue-600 to-cyan-600',
      bgColor: 'bg-blue-600/10',
      borderColor: 'border-blue-500/20',
      features: [
        'تصميم احترافي ومتجاوب',
        'كود كامل جاهز',
        'سهل التركيب',
        'لوحة تحكم',
        'دعم فني',
        'تصميم عصري',
      ],
      popular: false,
      cta: 'اطلب الآن عبر واتساب',
      whatsappMsg: 'مرحباً، أريد طلب موقع ويب بدون هوست بـ 30 درهم من JAWIX STORE',
    },
  ];

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-gray-950">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-3xl -translate-x-1/2" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-purple-600/10 border border-purple-500/20 rounded-full px-5 py-2 mb-6">
            <Globe size={16} className="text-purple-400" />
            <span className="text-purple-300 text-sm font-medium">خدمات المواقع</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">
            تصميم مواقع <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">احترافية</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            صايب ليك موقع ويب احترافي يبين خدماتك ومنتجاتك على أفضل وجه
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative group`}
            >
              {service.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                  <div className="flex items-center gap-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full px-4 py-1.5 shadow-lg shadow-purple-500/30">
                    <Star size={14} className="text-yellow-300" />
                    <span className="text-white text-xs font-bold">الأكثر طلباً</span>
                  </div>
                </div>
              )}
              <div
                className={`h-full rounded-2xl sm:rounded-3xl border ${service.borderColor} ${service.bgColor} p-6 sm:p-8 transition-all duration-300 hover:border-purple-500/40 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1 ${
                  service.popular ? 'ring-1 ring-purple-500/30' : ''
                }`}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <service.icon size={28} className="text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {service.title}
                </h3>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                      {service.price}
                    </span>
                    <span className="text-gray-400 text-lg">درهم</span>
                  </div>
                  <p className="text-gray-500 text-sm mt-1">{service.period}</p>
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
                  className={`block w-full text-center py-4 rounded-xl font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                    service.popular
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg shadow-purple-500/25'
                      : 'bg-white/5 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {service.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
