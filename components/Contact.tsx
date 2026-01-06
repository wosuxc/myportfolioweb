
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('感谢您的留言，我会尽快回复您！');
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-cream/40">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          title="保持联系" 
          subtitle="如果你有合适的实习机会，或者只是想聊聊前端技术，欢迎随时联系我。"
        />

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Info Card */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-50">
              <h3 className="text-xl font-bold mb-6 text-gray-800">联系方式</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-coral/10 text-coral rounded-2xl flex items-center justify-center shrink-0">
                    <Mail size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-medium">电子邮箱</p>
                    <p className="text-gray-700 font-semibold">xiaochun.zhang@email.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-coral/10 text-coral rounded-2xl flex items-center justify-center shrink-0">
                    <Phone size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-medium">联系电话</p>
                    <p className="text-gray-700 font-semibold">+86 138-xxxx-xxxx</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-coral/10 text-coral rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-medium">意向地点</p>
                    <p className="text-gray-700 font-semibold">上海 / 杭州 / 深圳</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-10 border-t border-gray-100">
                <h4 className="font-bold text-gray-800 mb-4">社交账号</h4>
                <div className="flex gap-4">
                  {['Github', 'Bilibili', 'WeChat'].map((social) => (
                    <motion.a 
                      key={social}
                      whileHover={{ y: -3, backgroundColor: '#FF8A65', color: '#fff' }}
                      href="#"
                      className="w-10 h-10 bg-gray-50 text-gray-500 rounded-xl flex items-center justify-center transition-colors shadow-sm"
                    >
                      {social === 'WeChat' ? <MessageCircle size={20} /> : <span className="text-[10px] font-bold">{social[0]}</span>}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <motion.form 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="bg-white p-10 rounded-3xl shadow-xl space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">你的姓名</label>
                  <input 
                    type="text" 
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    placeholder="张先生/女士"
                    className="w-full px-5 py-4 bg-cream border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-coral/50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">你的邮箱</label>
                  <input 
                    type="email" 
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    placeholder="hello@company.com"
                    className="w-full px-5 py-4 bg-cream border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-coral/50 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">留言内容</label>
                <textarea 
                  rows={4} 
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  placeholder="说点什么吧..."
                  className="w-full px-5 py-4 bg-cream border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-coral/50 transition-all resize-none"
                />
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-coral text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-coral/20 hover:bg-coral-dark transition-colors"
              >
                发送消息 <Send size={20} />
              </motion.button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
