import { useEffect, useState } from 'react';
import { MessageCircle, ChevronUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WebServices from './components/WebServices';
import ThumbnailServices from './components/ThumbnailServices';
import BoostServices from './components/BoostServices';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function useActiveSection() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return activeSection;
}

function useScrollToTop() {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { showButton, setShowButton };
}

export default function App() {
  const activeSection = useActiveSection();
  const { showButton } = useScrollToTop();

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white" dir="rtl">
      <Navbar activeSection={activeSection} scrollTo={scrollTo} />
      <Hero scrollTo={scrollTo} />
      <WebServices />
      <ThumbnailServices />
      <BoostServices />
      <ContactSection />
      <Footer />

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/212699494884"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-xl shadow-green-500/30 hover:scale-110 transition-transform hover:shadow-green-500/50"
      >
        <MessageCircle size={28} className="text-white" />
      </a>

      {/* Scroll to Top Button */}
      {showButton && (
        <button
          onClick={scrollUp}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-purple-600/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-purple-600 transition-all hover:scale-110"
        >
          <ChevronUp size={24} className="text-white" />
        </button>
      )}
    </div>
  );
}
