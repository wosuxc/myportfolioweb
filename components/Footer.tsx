
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 bg-coral text-white rounded-lg flex items-center justify-center font-handwriting">张</span>
          <span className="text-xl font-bold text-gray-800">张晓纯</span>
        </div>
        
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} 张晓纯 | 基于 React & Tailwind 构建
        </p>
        
        <div className="flex gap-6">
          <a href="#" className="text-gray-400 hover:text-coral transition-colors text-sm font-medium">隐私政策</a>
          <a href="#" className="text-gray-400 hover:text-coral transition-colors text-sm font-medium">使用条款</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
