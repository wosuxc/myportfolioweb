
import React from 'react';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import SectionHeading from './SectionHeading';
import { SKILLS } from '../data';

const Skills: React.FC = () => {
  // Prep data for radar chart
  const radarData = [
    { subject: '基础 (JS/HTML)', A: 95, fullMark: 100 },
    { subject: '框架 (React/Vue)', A: 90, fullMark: 100 },
    { subject: '工程化 (Git/CI)', A: 80, fullMark: 100 },
    { subject: '样式 (Tailwind)', A: 92, fullMark: 100 },
    { subject: '小程序', A: 88, fullMark: 100 },
    { subject: 'UI/UX 设计', A: 75, fullMark: 100 },
  ];

  return (
    <section id="skills" className="py-24 bg-white/50">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          title="我的技能栈" 
          subtitle="技术不断迭代，但我对前端底层逻辑和用户体验的追求始终如一。"
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual Chart */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[400px] w-full bg-cream rounded-3xl flex items-center justify-center p-4 shadow-inner"
          >
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#E5E7EB" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#4B5563', fontSize: 14 }} />
                <Radar
                  name="Skills"
                  dataKey="A"
                  stroke="#FF8A65"
                  fill="#FF8A65"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Detailed bars */}
          <div className="space-y-6">
            {SKILLS.map((skill, index) => (
              <motion.div 
                key={skill.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-gray-700">{skill.name}</span>
                  <span className="text-coral font-bold">{skill.level}%</span>
                </div>
                <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-coral-light to-coral rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
