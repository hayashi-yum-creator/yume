/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Music, Heart, MapPin, Calendar, ExternalLink, Palmtree, Sparkles } from "lucide-react";

export default function App() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfcf8] text-[#2c2c2c] font-sans selection:bg-[#5A5A40] selection:text-white">
      {/* Hero Section */}
      <header className="relative h-[60vh] flex items-center justify-center overflow-hidden border-b border-[#5A5A40]/10">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2000" 
            alt="Beach background" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#fdfcf8]"></div>
        </div>

        <motion.div 
          className="relative z-10 text-center px-4"
          initial="initial"
          animate="animate"
          variants={stagger}
        >
          <motion.p variants={fadeIn} className="font-serif italic text-xl mb-2 text-[#5A5A40]">Welcome to my world</motion.p>
          <motion.h1 
            variants={fadeIn}
            className="font-serif text-7xl md:text-9xl font-light tracking-tight mb-6"
          >
            林 優芽
          </motion.h1>
          <motion.div variants={fadeIn} className="flex flex-wrap justify-center gap-6 text-sm uppercase tracking-widest font-medium text-[#5A5A40]/70">
            <span className="flex items-center gap-2"><MapPin size={14} /> 愛知県出身</span>
            <span className="flex items-center gap-2"><Calendar size={14} /> 2002.04.18</span>
          </motion.div>
        </motion.div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-24">
        <motion.section 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start"
        >
          {/* Left Column: About */}
          <motion.div variants={fadeIn} className="space-y-8">
            <h2 className="font-serif text-4xl italic border-b border-[#5A5A40]/20 pb-4">About Me</h2>
            <p className="text-lg leading-relaxed text-[#4a4a4a]">
              はじめまして、林優芽です。
              愛知県で生まれ育ち、現在は自分の感性を大切にしながら日々を過ごしています。
              日常の中にある小さな美しさや、心が震えるような体験を求めて、様々な芸術に触れることが大好きです。
            </p>
            <div className="pt-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#5A5A40]/30 text-[#5A5A40] text-sm font-medium">
                <Sparkles size={16} /> よろしくお願いします
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hobbies */}
          <div className="space-y-12">
            <motion.div variants={fadeIn} className="group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#5A5A40]/10 flex items-center justify-center text-[#5A5A40]">
                  <Heart size={24} />
                </div>
                <h3 className="font-serif text-2xl">Arts & Theater</h3>
              </div>
              <p className="text-[#4a4a4a] leading-relaxed">
                最近の趣味は芸術に触れることです。先日、劇団四季の「アナと雪の女王」を観劇し、その圧倒的な演出と物語に大号泣してしまいました。舞台から伝わるエネルギーにいつも力をもらっています。
              </p>
            </motion.div>

            <motion.div variants={fadeIn} className="group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#5A5A40]/10 flex items-center justify-center text-[#5A5A40]">
                  <Music size={24} />
                </div>
                <h3 className="font-serif text-2xl">Ukulele & Dreams</h3>
              </div>
              <p className="text-[#4a4a4a] leading-relaxed">
                ウクレレを弾くことも大好きです。優しい音色に癒されています。いつかハワイの青い空の下で、心地よい風を感じながらウクレレを弾くのが私の大きな夢です。
              </p>
              <div className="mt-4 flex items-center gap-2 text-[#5A5A40] font-medium italic">
                <Palmtree size={18} />
                <span>Dreaming of Hawaii</span>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Visual Element */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mt-32 relative aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl"
        >
          <img 
            src="https://images.unsplash.com/photo-1473491565522-02328b5e9b97?auto=format&fit=crop&q=80&w=2000" 
            alt="Ukulele on beach" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <p className="text-white font-serif text-3xl md:text-5xl italic text-center px-8 drop-shadow-lg">
              "Music is the language of the heart."
            </p>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-[#5A5A40]/10 text-center">
        <p className="text-sm text-[#5A5A40]/50 font-medium tracking-widest uppercase">
          &copy; 2026 Yume Hayashi. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
