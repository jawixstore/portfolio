import { MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                <span className="text-white font-black text-lg">J</span>
              </div>
              <h3 className="text-xl font-black text-white">
                JAWIX<span className="text-purple-400"> STORE</span>
              </h3>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              وجهتك الأولى للخدمات الرقمية الاحترافية في المغرب. نقدم لك أفضل الخدمات بأثمن رخيص.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">خدماتنا</h4>
            <ul className="space-y-2">
              {[
                'تصميم مواقع مع هوست',
                'تصميم مواقع بدون هوست',
                'صور مصغرة احترافية',
                'زيادة مشاهدات تيك توك',
              ].map((item, i) => (
                <li key={i}>
                  <span className="text-gray-500 text-sm hover:text-purple-400 transition-colors cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">تواصل معنا</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/212699494884"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-500 text-sm hover:text-green-400 transition-colors"
                >
                  <MessageCircle size={16} className="text-green-400" />
                  +212 699-494884
                </a>
              </li>
              <li>
                <a
                  href="https://chat.whatsapp.com/GWFXfn41AVNAeSCdKa9V4T"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-500 text-sm hover:text-purple-400 transition-colors"
                >
                  <MessageCircle size={16} className="text-purple-400" />
                  مجموعة التخفيضات
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © 2025 JAWIX STORE. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/212699494884"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-green-400 transition-colors"
            >
              <MessageCircle size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
