
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-coral/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[300px] h-[300px] bg-coral-light/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 bg-coral/10 text-coral rounded-full text-sm font-semibold mb-6">
            👋 你好，我是张晓纯
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
            专注构建<br />
            <span className="text-coral">有温度</span>的前端体验
          </h1>
          <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
            目前是一名大四前端开发实习生。我热衷于探索前沿技术，追求极致的 UI 交互和代码质量。致力于用代码创造既美观又实用的数字产品。
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-coral text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-coral/30"
            >
              浏览我的作品 <ArrowRight size={20} />
            </motion.a>
            <div className="flex items-center gap-3">
              <motion.a 
                whileHover={{ y: -3 }}
                href="#" 
                className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-600 border border-gray-100 shadow-sm"
              >
                <Github size={24} />
              </motion.a>
              <motion.a 
                whileHover={{ y: -3 }}
                href="mailto:xiaochun@example.com" 
                className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-600 border border-gray-100 shadow-sm"
              >
                <Mail size={24} />
              </motion.a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-72 h-72 lg:w-96 lg:h-96">
            <div className="absolute inset-0 bg-coral rounded-[3rem] rotate-6 opacity-20 animate-pulse" />
            <div className="absolute inset-0 bg-coral rounded-[3rem] -rotate-3 opacity-10" />
            <img 
              src="https://picsum.photos/seed/xiaochun/600/600" 
              alt="Avatar" 
              className="relative w-full h-full object-cover rounded-[3rem] border-4 border-white shadow-2xl"
            />
          </div>
          
          {/* Floating Element */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="absolute -bottom-6 -right-6 lg:bottom-12 lg:-right-12 bg-white p-4 rounded-2xl shadow-xl border border-gray-50 flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
              <span className="font-bold text-xs">Vue</span>
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">求职状态</p>
              <p className="text-sm font-bold text-gray-800">可入职/实习</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
