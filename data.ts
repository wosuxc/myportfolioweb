
import { Project, Skill, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: '关于', href: '#about' },
  { name: '项目', href: '#projects' },
  { name: '技能', href: '#skills' },
  { name: '联系', href: '#contact' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: '智能任务管理系统',
    description: '一个基于 React + TypeScript 的高性能任务看板，支持拖拽排序、多维过滤和数据本地持久化。',
    longDescription: '该系统旨在为个人开发者提供一个轻量级、响应迅速的任务管理工具。核心采用了现代拖拽库，确保在处理大量任务卡片时依然保持 60fps 的流畅度。',
    features: [
      '多层级看板管理',
      '基于 dnd-kit 的物理碰撞拖拽算法',
      '自定义标签与全局搜索过滤',
      '自动保存与本地 LocalStorage 状态同步'
    ],
    challenges: '在实现拖拽功能时，初始版本在大列表渲染下出现了明显的掉帧。通过引入 React.memo 优化子组件，并利用虚拟列表技术重构看板核心，成功将渲染耗时降低了 70%。',
    tags: ['React', 'TypeScript', 'Tailwind', 'Dnd-kit'],
    image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=1000',
    link: '#',
    screenshots: [
      'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '2',
    title: '生鲜电商小程序',
    description: '负责前端核心模块开发，实现动态商品列表、秒杀倒计时以及流畅的购物车交互体验。',
    longDescription: '这是一款面向社区团购场景的移动端应用。作为前端主开发者，我参与了从 UI 设计稿还原到 API 联调的全过程。',
    features: [
      '高性能商品瀑布流布局',
      '基于 WebSocket 的实时秒杀通知',
      '全链路购物流程（加入购物车-结算-支付）',
      '自定义骨架屏优化首屏加载体验'
    ],
    challenges: '小程序环境下的首屏加载速度是关键。我通过对图片资源的 WebP 格式化、代码分包加载策略，使冷启动时间从 2.4s 缩短至 1.1s。',
    tags: ['Uni-app', 'Vue3', 'Pinia', 'Vant'],
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000',
    link: '#',
    screenshots: [
      'https://images.unsplash.com/photo-1516594798947-e65505dbb29d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1488459711635-de03a6353347?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '3',
    title: '开发者个人博客',
    description: '极简设计的静态博客引擎，支持 Markdown 渲染、深色模式切换和 SEO 优化。',
    longDescription: '我的个人技术博客，不仅是文章的载体，更是我实验新技术（如 Contentlayer 和 Framer Motion）的沙盒。',
    features: [
      'Next.js 服务端渲染 (SSR)',
      '基于 Tailwind 的完美暗黑模式适配',
      'MDX 扩展支持交互式代码块',
      '静态站点生成 (SSG) 实现极速访问'
    ],
    challenges: '如何优雅地处理 Markdown 中的数学公式和代码高亮是一个难题。最终选用了 rehype 插件体系，实现了在零运行时开销下生成美观的渲染结果。',
    tags: ['Next.js', 'Framer Motion', 'Contentlayer'],
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1000',
    link: '#',
    screenshots: [
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1454165833222-d1d2265f776b?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '4',
    title: '数据可视化看板',
    description: '使用 Recharts 实现的实时流量监控面板，将复杂的数据流转化为直观的动态图表。',
    longDescription: '为运维团队打造的实时监控大屏，能够每秒处理上千条监控指标并实时反馈到 UI 界面上。',
    features: [
      '多维折线图、饼图、雷达图联动展示',
      '自适应布局，完美适配各种尺寸的监控大屏',
      '实时数据流重绘算法优化',
      '一键导出数据报表功能'
    ],
    challenges: '在多图表联动时，频繁的重绘导致页面出现微小卡顿。我通过引入防抖与节流机制，并对 Canvas 渲染层进行离屏缓存优化，保证了界面的极致平滑。',
    tags: ['React', 'Recharts', 'Socket.io'],
    image: 'https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=1000',
    link: '#',
    screenshots: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1504868584819-f8eec0b6d730?auto=format&fit=crop&q=80&w=800'
    ]
  }
];

export const SKILLS: Skill[] = [
  { name: 'React / Vue', level: 90, category: 'Frontend' },
  { name: 'TypeScript', level: 85, category: 'Frontend' },
  { name: 'Tailwind CSS', level: 95, category: 'Frontend' },
  { name: 'JavaScript ES6+', level: 92, category: 'Frontend' },
  { name: 'Git / CI/CD', level: 80, category: 'Tool' },
  { name: 'Node.js', level: 75, category: 'Frontend' },
  { name: 'Figma', level: 70, category: 'Design' },
  { name: '微信小程序', level: 88, category: 'Frontend' },
];
