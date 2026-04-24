import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SkillTree = () => {
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<any>(null);

  useEffect(() => {
    setAnimate(true);
  }, []);

  // 模拟技能树数据
  const skillTree = {
    name: '产品经理',
    totalSkills: 8,
    completedSkills: 4,
    skills: [
      {
        id: 1,
        name: '需求分析',
        level: 100,
        description: '能够分析用户需求，提炼产品功能点',
        resources: ['需求分析入门教程', '用户访谈技巧']
      },
      {
        id: 2,
        name: '原型设计',
        level: 90,
        description: '能够使用Axure、Figma等工具制作产品原型',
        resources: ['Axure基础教程', '原型设计最佳实践']
      },
      {
        id: 3,
        name: '数据分析',
        level: 60,
        description: '能够分析用户行为数据，优化产品功能',
        resources: ['SQL基础', '数据分析入门']
      },
      {
        id: 4,
        name: '项目管理',
        level: 40,
        description: '能够管理产品开发周期，协调各方资源',
        resources: ['项目管理基础', '敏捷开发实践']
      },
      {
        id: 5,
        name: '用户研究',
        level: 70,
        description: '能够设计用户研究方案，收集和分析用户反馈',
        resources: ['用户研究方法', '问卷设计技巧']
      },
      {
        id: 6,
        name: 'SQL',
        level: 30,
        description: '能够编写基本的SQL查询语句，分析数据',
        resources: ['SQL语法入门', '数据分析案例']
      },
      {
        id: 7,
        name: 'A/B测试',
        level: 20,
        description: '能够设计和执行A/B测试，评估产品改进效果',
        resources: ['A/B测试原理', '实验设计指南']
      },
      {
        id: 8,
        name: '行业洞察',
        level: 50,
        description: '了解行业趋势，能够制定产品战略',
        resources: ['行业报告阅读', '竞品分析方法']
      }
    ]
  };

  const getSkillLevelColor = (level: number) => {
    if (level >= 80) return 'bg-green-500';
    if (level >= 60) return 'bg-blue-500';
    if (level >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-green-600 text-white shadow-md">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🌳</div>
              <div>
                <h1 className="text-2xl font-bold">技能树</h1>
                <p className="text-white/80">可视化你的技能进度</p>
              </div>
            </div>
            <button 
              className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-all"
              onClick={() => navigate('/home')}
            >
              ←
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Overview */}
        <div className={`${animate ? 'animate-fade-in-up' : ''} mb-8`}>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">{skillTree.name} 技能树</h2>
                <p className="text-gray-600 mb-4">
                  已掌握 {skillTree.completedSkills}/{skillTree.totalSkills} 项技能
                </p>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-green-500 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${(skillTree.completedSkills / skillTree.totalSkills) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600">
                  {Math.round((skillTree.completedSkills / skillTree.totalSkills) * 100)}%
                </div>
                <div className="text-gray-600">完成度</div>
              </div>
            </div>
          </div>
        </div>

        {/* Skill Tree */}
        <div className={`${animate ? 'animate-fade-in-up delay-100' : ''}`}>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">技能详情</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skillTree.skills.map((skill) => (
                <div 
                  key={skill.id}
                  className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all cursor-pointer"
                  onClick={() => setSelectedSkill(skill)}
                >
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-semibold text-gray-800">{skill.name}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${getSkillLevelColor(skill.level)}`}>
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                    <div 
                      className={`h-2 rounded-full transition-all duration-1000 ${getSkillLevelColor(skill.level)}`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <p className="text-gray-600 text-sm">{skill.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skill Detail Modal */}
        {selectedSkill && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-800">{selectedSkill.name}</h3>
                <button 
                  className="text-gray-400 hover:text-gray-600"
                  onClick={() => setSelectedSkill(null)}
                >
                  ✕
                </button>
              </div>
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">掌握程度</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${getSkillLevelColor(selectedSkill.level)}`}>
                    {selectedSkill.level}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-1000 ${getSkillLevelColor(selectedSkill.level)}`}
                    style={{ width: `${selectedSkill.level}%` }}
                  ></div>
                </div>
              </div>
              <div className="mb-4">
                <h4 className="font-semibold text-gray-800 mb-2">技能描述</h4>
                <p className="text-gray-600">{selectedSkill.description}</p>
              </div>
              <div className="mb-6">
                <h4 className="font-semibold text-gray-800 mb-2">学习资源</h4>
                <ul className="space-y-2">
                  {selectedSkill.resources.map((resource: string, index: number) => (
                    <li key={index} className="flex items-center gap-2 text-blue-600">
                      <div>📚</div>
                      <span>{resource}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-4">
                <button 
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 rounded-lg transition-all"
                  onClick={() => setSelectedSkill(null)}
                >
                  关闭
                </button>
                <button className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-all">
                  标记为已掌握
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Gap Analysis */}
        <div className={`${animate ? 'animate-fade-in-up delay-200' : ''} mt-8`}>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Gap分析</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">核心技能掌握度</span>
                <span className="font-semibold text-gray-800">65%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-600">加分技能掌握度</span>
                <span className="font-semibold text-gray-800">35%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '35%' }}></div>
              </div>

              <div className="mt-6">
                <h4 className="font-semibold text-gray-800 mb-3">需要重点提升的技能</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <div className="text-orange-500 mt-1">⚠</div>
                    <div>
                      <span className="font-medium text-gray-800">项目管理</span>
                      <p className="text-gray-600 text-sm">建议学习项目管理基础知识，掌握敏捷开发方法</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="text-orange-500 mt-1">⚠</div>
                    <div>
                      <span className="font-medium text-gray-800">SQL</span>
                      <p className="text-gray-600 text-sm">建议掌握基础SQL查询语句，能够分析产品数据</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="text-orange-500 mt-1">⚠</div>
                    <div>
                      <span className="font-medium text-gray-800">A/B测试</span>
                      <p className="text-gray-600 text-sm">建议学习A/B测试原理，能够设计和执行实验</p>
                    </div>
                  </li>
                </ul>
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

export default SkillTree;