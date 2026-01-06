
import React, { useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-cream min-h-screen selection:bg-coral selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-coral z-[100] origin-left" 
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        
        {/* About Short Intro */}
        <section id="about" className="py-24 max-w-7xl mx-auto px-6">
          <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-gray-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-coral/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-800 mb-6">关于我</h3>
                <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                  <p>
                    我目前就读于计算机科学专业（应届毕业生），专注于<strong>前端工程化</strong>和<strong>交互设计</strong>。
                  </p>
                  <p>
                    在实习期间，我参与过千万级流量项目的模块开发，积累了丰富的 React 与 Vue 开发经验。我不仅关注代码的可维护性，更在乎用户触达每一个像素时的感受。
                  </p>
                  <p>
                    闲暇之余，我喜欢研究开源项目、撰写技术博客，或者是带着我的相机去记录城市里的光影。
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: '实习经历', value: '12 个月+' },
                  { label: '上线项目', value: '5 个+' },
                  { label: '技术文章', value: '20 篇+' },
                  { label: '代码贡献', value: '500 次+' }
                ].map((stat, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="bg-cream p-6 rounded-3xl text-center border border-coral/10"
                  >
                    <p className="text-coral font-bold text-3xl mb-1">{stat.value}</p>
                    <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Projects />
        <Skills />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
