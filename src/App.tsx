/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Phone, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Instagram, 
  MessageCircle, 
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

const WHATSAPP_LINK = "https://wa.me/919527662163?text=नमस्कार%20सर,%20मला%20फर्निचर%20खरेदी%20करायची%20आहे.%20कृपया%20माहिती%20द्या.";
const MAP_LINK = "https://maps.app.goo.gl/iXW25UzKEF6tG3Vg8";

const images = {
  logo: "https://img.sanishtech.com/u/24a8796c14433c2ad88b456d57e53875.jpg",
  general: [
    "https://img.sanishtech.com/u/d7a45b26532762285d018fc8549d386c.jpg",
    "https://img.sanishtech.com/u/c0e58d42a16be668583ddf487f8d9549.jpg",
    "https://img.sanishtech.com/u/ad7c6edfcd9d3166173b51f62d7cf9ca.jpg",
    "https://img.sanishtech.com/u/c106a0ea84f7302682144b87801dedd9.jpg",
    "https://img.sanishtech.com/u/dc477f33b4f45dcc592b75c80759528f.jpg",
    "https://img.sanishtech.com/u/d2854a51a03694b5d840f35194823097.jpg"
  ],
  sofa: [
    "https://img.sanishtech.com/u/af0a4de35401165a8c5629fba07677d6.jpg",
    "https://img.sanishtech.com/u/8f3dc84cd6690646ed0a9eacb6c6d36e.jpg",
    "https://img.sanishtech.com/u/659d09329984190480af4cff4594acd4.jpg"
  ],
  dining: [
    "https://img.sanishtech.com/u/0389b07fca071315ce91abe46c5e9c76.jpg",
    "https://img.sanishtech.com/u/73c8a287188b94f4e1b8490307fcf8d9.jpg"
  ],
  chairs: [
    "https://img.sanishtech.com/u/0cf680a7cfeb78936c1b0224b7e942ac.jpg",
    "https://img.sanishtech.com/u/5643dda17b2980c1020e6b51c4a837c1.jpg",
    "https://img.sanishtech.com/u/4b55b9565a11693be4c7c4e00015fc99.jpg",
    "https://img.sanishtech.com/u/cf04130b0ce57a1643541c851bce775e.jpg"
  ]
};

const socialLinks = [
  "https://www.instagram.com/sdgshubham26?igsh=MWI3bXVpeDNsYXY4dw==",
  "https://www.instagram.com/ankush.dabade.988?igsh=dm16dHd0bTBwa283",
  "https://www.instagram.com/ramesa.ghadage.193402?igsh=cm4zOXFhdzJpcmhp",
  "https://www.instagram.com/akash.ghadge.522?igsh=ZDc2cmgyenNlMG4="
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-amber-500 selection:text-neutral-950">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-neutral-950/80 backdrop-blur-md border-b border-amber-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <img 
                src={images.logo} 
                alt="Logo" 
                className="h-12 w-12 rounded-full border-2 border-amber-500 object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="text-xl font-bold text-amber-500 tracking-tight">
                न्यू त्रिमूर्ती स्टील फर्निचर
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {["होम", "आमच्याबद्दल", "उत्पादने", "संपर्क"].map((item, idx) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(idx === 0 ? "home" : idx === 1 ? "about" : idx === 2 ? "products" : "contact")}
                  className="text-sm font-medium hover:text-amber-500 transition-colors cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-amber-500"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-neutral-900 border-b border-amber-900/30 px-4 py-6 flex flex-col gap-4"
          >
            {["होम", "आमच्याबद्दल", "उत्पादने", "संपर्क"].map((item, idx) => (
              <button 
                key={item}
                onClick={() => scrollToSection(idx === 0 ? "home" : idx === 1 ? "about" : idx === 2 ? "products" : "contact")}
                className="text-left text-lg font-medium py-2 border-b border-neutral-800 last:border-0"
              >
                {item}
              </button>
            ))}
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={images.general[0]} 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/60 via-neutral-950/40 to-neutral-950"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight"
          >
            न्यू त्रिमूर्ती स्टील फर्निचर
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-amber-500 font-medium mb-10"
          >
            दर्जेदार फर्निचर – तुमच्या घरासाठी सर्वोत्तम निवड
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 rounded-full text-lg font-bold transition-all transform hover:scale-105 shadow-lg shadow-amber-900/20"
            >
              <MessageCircle size={24} />
              WhatsApp वर संपर्क करा
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-amber-500">
          <ChevronRight size={32} className="rotate-90" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-neutral-900/50">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-amber-500 mb-8 inline-block border-b-2 border-amber-500 pb-2">
              आमच्याबद्दल
            </h2>
            <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-3xl mx-auto">
              न्यू त्रिमूर्ती स्टील फर्निचर हे आपल्या ग्राहकांना उच्च दर्जाचे, टिकाऊ आणि आकर्षक फर्निचर देण्यासाठी ओळखले जाते. आम्ही सोफा, डायनिंग टेबल, खुर्च्या आणि इतर विविध प्रकारचे फर्निचर योग्य दरात उपलब्ध करून देतो. ग्राहकांचा विश्वास आणि समाधान हाच आमचा मुख्य उद्देश आहे.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-amber-500 mb-4">आमची उत्पादने</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
          </div>

          {/* General Furniture */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <div className="w-2 h-8 bg-amber-500"></div>
              जनरल फर्निचर
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.general.map((img, i) => (
                <ProductCard key={i} src={img} />
              ))}
            </div>
          </div>

          {/* Sofa Section */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <div className="w-2 h-8 bg-amber-500"></div>
              सोफा सेट
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.sofa.map((img, i) => (
                <ProductCard key={i} src={img} />
              ))}
            </div>
          </div>

          {/* Dining & Chairs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <div className="w-2 h-8 bg-amber-500"></div>
                डायनिंग टेबल
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {images.dining.map((img, i) => (
                  <ProductCard key={i} src={img} />
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <div className="w-2 h-8 bg-amber-500"></div>
                खुर्च्या
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {images.chairs.map((img, i) => (
                  <ProductCard key={i} src={img} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-4 bg-amber-600 text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">आम्हाला का निवडावे?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "टिकाऊ आणि मजबूत फर्निचर",
              "परवडणारे दर",
              "आकर्षक डिझाईन",
              "ग्राहकांचा विश्वास"
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl flex flex-col items-center text-center gap-4 border border-white/20"
              >
                <CheckCircle2 size={40} className="text-white" />
                <span className="text-lg font-bold">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 px-4 bg-neutral-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-amber-500 mb-4">आमचे लोकेशन</h2>
            <p className="text-neutral-400">📍 आमचं लोकेशन पाहण्यासाठी खालील बटणावर क्लिक करा</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div className="bg-neutral-800 p-8 rounded-3xl border border-amber-900/20">
              <h4 className="text-xl font-bold text-amber-500 mb-4 flex items-center gap-2">
                <MapPin size={24} /> शाखा १
              </h4>
              <p className="text-lg leading-relaxed text-neutral-300">
                न्यू त्रिमूर्ती स्टील फर्निचर<br />
                मंगळवार पेठ, करमाळा<br />
                तालुका करमाळा, जिल्हा सोलापूर – 413203
              </p>
            </div>
            <div className="bg-neutral-800 p-8 rounded-3xl border border-amber-900/20">
              <h4 className="text-xl font-bold text-amber-500 mb-4 flex items-center gap-2">
                <MapPin size={24} /> शाखा २
              </h4>
              <p className="text-lg leading-relaxed text-neutral-300">
                शाखा क्र. 2<br />
                एसटी स्टँड जवळ, मंडई पेठ, परांडा<br />
                जिल्हा धाराशिव
              </p>
            </div>
          </div>

          <div className="text-center">
            <a 
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-neutral-900 px-8 py-4 rounded-full text-lg font-bold transition-all hover:bg-amber-500 hover:text-white"
            >
              👉 लोकेशन पाहण्यासाठी इथे दाबा
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 bg-neutral-950">
        <div className="max-w-4xl mx-auto">
          <div className="bg-neutral-900 rounded-[2rem] overflow-hidden border border-amber-900/30 shadow-2xl">
            <div className="p-8 md:p-12">
              <h2 className="text-3xl font-bold text-amber-500 mb-10 text-center">संपर्क साधा</h2>
              
              <div className="space-y-8">
                <div className="flex flex-col md:flex-row items-center gap-6 justify-center text-center md:text-left">
                  <div className="w-14 h-14 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500">
                    <Phone size={28} />
                  </div>
                  <div>
                    <p className="text-neutral-400 text-sm uppercase tracking-widest mb-1">फोन नंबर</p>
                    <p className="text-2xl font-bold">9527662163 / 8484814000</p>
                    <p className="text-lg text-neutral-400">शाखा: 8484948453</p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-6 justify-center text-center md:text-left">
                  <div className="w-14 h-14 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500">
                    <Clock size={28} />
                  </div>
                  <div>
                    <p className="text-neutral-400 text-sm uppercase tracking-widest mb-1">वेळ</p>
                    <p className="text-2xl font-bold">सकाळी 9 ते रात्री 9</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex flex-col items-center gap-6">
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-3 bg-green-600 hover:bg-green-500 text-white px-10 py-5 rounded-2xl text-xl font-bold transition-all shadow-xl shadow-green-900/20"
                >
                  <MessageCircle size={28} />
                  WhatsApp वर मेसेज करा
                </a>

                <div className="mt-10 text-center">
                  <p className="text-neutral-400 mb-6">👉 आमचे सोशल मीडिया अकाउंट 👇👇</p>
                  <div className="flex justify-center gap-6">
                    {socialLinks.map((link, i) => (
                      <a 
                        key={i}
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center text-amber-500 hover:bg-amber-500 hover:text-white transition-all transform hover:-translate-y-1"
                      >
                        <Instagram size={24} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-amber-900/20 text-center bg-neutral-950">
        <p className="text-2xl font-serif italic text-amber-500 mb-4">"तुमचा विश्वास – आमचं बळ"</p>
        <p className="text-neutral-500 text-sm">© {new Date().getFullYear()} न्यू त्रिमूर्ती स्टील फर्निचर. सर्व हक्क राखीव.</p>
      </footer>

      {/* Sticky WhatsApp Button */}
      <a 
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-600 text-white p-4 rounded-full shadow-2xl hover:bg-green-500 transition-all transform hover:scale-110 md:bottom-10 md:right-10"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
}

function ProductCard({ src }: { src: string; key?: number | string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-800 border border-amber-900/10"
    >
      <img 
        src={src} 
        alt="Furniture Product" 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
        <span className="text-amber-500 font-bold text-lg">अधिक माहितीसाठी संपर्क करा</span>
      </div>
    </motion.div>
  );
}
