import { motion } from 'framer-motion';
import {
  MessageCircle,
  Users,
  Phone,
  Clock,
  Send,
  ExternalLink,
} from 'lucide-react';

export default function ContactSection() {
  const contactInfo = [
    {
      icon: Phone,
      title: 'واتساب مباشر',
      detail: '+212 699-494884',
      subDetail: 'متاح 24/7',
      href: 'https://wa.me/212699494884',
      color: 'from-green-500 to-emerald-600',
      bg: 'bg-green-600/10 border-green-500/20',
    },
    {
      icon: Users,
      title: 'مجموعة التخفيضات',
      detail: 'انضم للمجموعة',
      subDetail: 'عروض و تخفيضات يومية',
      href: 'https://chat.whatsapp.com/GWFXfn41AVNAeSCdKa9V4T',
      color: 'from-purple-500 to-pink-600',
      bg: 'bg-purple-600/10 border-purple-500/20',
    },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-gray-900">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-green-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-green-600/10 border border-green-500/20 rounded-full px-5 py-2 mb-6">
            <MessageCircle size={16} className="text-green-400" />
            <span className="text-green-300 text-sm font-medium">تواصل معنا</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">
            جاهز <span className="bg-gradient-to-r from-green-400 to-purple-400 bg-clip-text text-transparent">تبدأ؟</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            تواصل معنا عبر واتساب مباشرة أو انضم لمجموعة التخفيضات
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 max-w-3xl mx-auto mb-16">
          {contactInfo.map((contact, index) => (
            <motion.a
              key={index}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`group block p-6 sm:p-8 rounded-2xl sm:rounded-3xl border ${contact.bg} transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${contact.color} flex items-center justify-center mb-5 shadow-lg`}
              >
                <contact.icon size={24} className="text-white" />
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{contact.title}</h3>
              <p className="text-gray-300 text-lg font-medium mb-1">{contact.detail}</p>
              <p className="text-gray-500 text-sm mb-5">{contact.subDetail}</p>

              <div className="flex items-center gap-2 text-sm font-medium text-gray-400 group-hover:text-white transition-colors">
                <span>اضغط للتواصل</span>
                <ExternalLink size={14} />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Quick Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-6 text-center">
              لماذا تختار JAWIX STORE؟
            </h3>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                {
                  icon: Clock,
                  title: 'سرعة التنفيذ',
                  desc: 'نسلم في الوقت المحدد',
                },
                {
                  icon: Phone,
                  title: 'دعم متواصل',
                  desc: 'رد سريع على واتساب',
                },
                {
                  icon: Send,
                  title: 'أسعار منافسة',
                  desc: 'أحسن ثمن في السوق',
                },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-purple-600/10 border border-purple-500/20 flex items-center justify-center mb-3">
                    <item.icon size={20} className="text-purple-400" />
                  </div>
                  <h4 className="text-white font-bold mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 max-w-3xl mx-auto"
        >
          <a
            href="https://wa.me/212699494884?text=مرحباً، أريد معرفة المزيد عن خدمات JAWIX STORE"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-3 w-full py-5 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold text-lg shadow-xl shadow-green-500/20 hover:shadow-green-500/40 transition-all hover:scale-[1.02]"
          >
            <MessageCircle size={24} />
            <span>تواصل معنا عبر واتساب الآن</span>
            <Send size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
