import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface HomeProps {
  grade?: string;
}

const Home = ({ grade = 'sophomore' }: HomeProps) => {
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const getGradeInfo = () => {
    switch (grade) {
      case 'sophomore':
        return {
          title: '大二 · 探索期',
          subtitle: '建立职业认知，找到适合方向',
          color: 'orange',
          icon: '🎓',
          primaryAction: '开始职业测评',
          primaryActionPath: '/jd-translator',
          cards: [
            {
              title: '职业画像测评',
              description: '3分钟，找到适合你的方向',
              icon: '🔍',
              path: '/jd-translator'
            },
            {
              title: '岗位体验官',
              description: '模拟不同岗位的一天',
              icon: '👔',
              path: '/jd-translator'
            },
            {
              title: '轻实践推荐',
              description: '2-3天可完成的小项目',
              icon: '📝',
              path: '/jd-translator'
            }
          ]
        };
      case 'junior':
        return {
          title: '大三 · 建设期',
          subtitle: '补齐技能差距，积累项目经验',
          color: 'green',
          icon: '📚',
          primaryAction: '查看技能树',
          primaryActionPath: '/skill-tree',
          cards: [
            {
              title: '技能树',
              description: '可视化你的技能进度',
              icon: '🌳',
              path: '/skill-tree'
            },
            {
              title: 'Gap分析',
              description: '找出你与目标岗位的差距',
              icon: '📊',
              path: '/skill-tree'
            },
            {
              title: '项目孵化器',
              description: 'AI辅助设计个人项目',
              icon: '💡',
              path: '/skill-tree'
            }
          ]
        };
      case 'senior':
        return {
          title: '大四 · 冲刺期',
          subtitle: '精准投递简历，高效拿到offer',
          color: 'blue',
          icon: '🚀',
          primaryAction: '开始模拟面试',
          primaryActionPath: '/mock-interview',
          cards: [
            {
              title: 'AI模拟面试',
              description: '多轮模拟，实战演练',
              icon: '🎯',
              path: '/mock-interview'
            },
            {
              title: 'JD匹配度分析',
              description: '精准定位适合你的岗位',
              icon: '🔎',
              path: '/jd-translator'
            },
            {
              title: '投递策略',
              description: '分梯队投递建议',
              icon: '🎯',
              path: '/jd-translator'
            }
          ]
        };
      default:
        return {
          title: '大二 · 探索期',
          subtitle: '建立职业认知，找到适合方向',
          color: 'orange',
          icon: '🎓',
          primaryAction: '开始职业测评',
          primaryActionPath: '/jd-translator',
          cards: []
        };
    }
  };

  const gradeInfo = getGradeInfo();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className={`bg-${gradeInfo.color}-500 text-white shadow-md`}>
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-3xl">{gradeInfo.icon}</div>
              <div>
                <h1 className="text-2xl font-bold">{gradeInfo.title}</h1>
                <p className="text-white/80">{gradeInfo.subtitle}</p>
              </div>
            </div>
            <button 
              className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-all"
              onClick={() => navigate('/')}
            >
              🔄
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Primary Action */}
        <div className={`${animate ? 'animate-fade-in-up' : ''} mb-10`}>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {grade === 'sophomore' ? '开始你的职业探索之旅' : 
                   grade === 'junior' ? '加速你的技能建设' : 
                   '冲刺你的求职目标'}
                </h2>
                <p className="text-gray-600">
                  {grade === 'sophomore' ? '通过测评和体验，找到适合你的职业方向' : 
                   grade === 'junior' ? '基于技能树，有针对性地提升你的能力' : 
                   '通过模拟面试和精准投递，提高拿到offer的概率'}
                </p>
              </div>
              <button 
                className={`bg-${gradeInfo.color}-500 hover:bg-${gradeInfo.color}-600 text-white font-semibold py-3 px-6 rounded-lg transition-all shadow-md hover:shadow-lg`}
                onClick={() => navigate(gradeInfo.primaryActionPath)}
              >
                {gradeInfo.primaryAction}
              </button>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className={`${animate ? 'animate-fade-in-up delay-100' : ''}`}>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">推荐功能</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {gradeInfo.cards.map((card, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-md p-5 border border-gray-100 hover:shadow-lg transition-all cursor-pointer"
                onClick={() => navigate(card.path)}
              >
                <div className="text-3xl mb-3">{card.icon}</div>
                <h4 className="font-semibold text-gray-800 mb-2">{card.title}</h4>
                <p className="text-gray-600 text-sm">{card.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Section */}
        <div className={`${animate ? 'animate-fade-in-up delay-200' : ''} mt-10`}>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">你的求职进度</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">{grade === 'sophomore' ? '探索完成度' : 
                   grade === 'junior' ? '技能掌握度' : '求职准备度'}</span>
                  <span className="font-semibold text-gray-800">
                    {grade === 'sophomore' ? '30%' : 
                     grade === 'junior' ? '45%' : '60%'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className={`bg-${gradeInfo.color}-500 h-2.5 rounded-full transition-all duration-1000`}
                    style={{ 
                      width: grade === 'sophomore' ? '30%' : 
                       grade === 'junior' ? '45%' : '60%' 
                    }}
                  ></div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-gray-800">
                    {grade === 'sophomore' ? '3' : 
                     grade === 'junior' ? '5' : '8'}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {grade === 'sophomore' ? '探索岗位数' : 
                     grade === 'junior' ? '已学技能' : '投递公司'}
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-gray-800">
                    {grade === 'sophomore' ? '1' : 
                     grade === 'junior' ? '2' : '3'}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {grade === 'sophomore' ? '完成实践' : 
                     grade === 'junior' ? '项目经验' : '面试机会'}
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-gray-800">
                    {grade === 'sophomore' ? '0' : 
                     grade === 'junior' ? '1' : '2'}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {grade === 'sophomore' ? '目标方向' : 
                     grade === 'junior' ? '简历版本' : '收到offer'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-600">
              AI求职助手 v1.0
            </div>
            <div className="flex gap-6">
              <button className="text-gray-600 hover:text-gray-800">关于我们</button>
              <button className="text-gray-600 hover:text-gray-800">帮助中心</button>
              <button className="text-gray-600 hover:text-gray-800">联系我们</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;