import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const JdTranslator = () => {
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);
  const [jdContent, setJdContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('content');

  useEffect(() => {
    setAnimate(true);
  }, []);

  const analyzeJd = () => {
    if (!jdContent.trim()) return;

    setIsAnalyzing(true);
    
    // 模拟API调用
    setTimeout(() => {
      setAnalysisResult({
        jobTitle: '产品经理',
        company: '字节跳动',
        realWorkContent: [
          '参与产品从0到1的全流程，包括需求分析、产品设计、开发协调等',
          '与设计团队合作，输出产品原型和需求文档',
          '分析用户反馈和数据，持续优化产品',
          '与开发团队紧密合作，确保产品功能按时上线'
        ],
        skillTree: {
          core: ['需求分析', '原型设计', '数据分析', '项目管理'],
          bonus: ['用户研究', 'SQL', 'A/B测试', '行业洞察']
        },
        matchScore: 78,
        gapAnalysis: {
          missingSkills: ['项目管理', 'SQL'],
          suggestions: ['建议学习项目管理基础知识', '建议掌握基础SQL查询']
        },
        hiddenRequirements: ['抗压能力强，能接受高强度工作', '有良好的沟通协调能力', '学习能力强，能快速适应变化']
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-md">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🔍</div>
              <div>
                <h1 className="text-2xl font-bold">JD翻译官</h1>
                <p className="text-white/80">解析招聘要求，发现真实需求</p>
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
        {/* JD Input Section */}
        <div className={`${animate ? 'animate-fade-in-up' : ''} mb-8`}>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">粘贴招聘描述</h2>
            <textarea
              className="w-full border border-gray-300 rounded-lg p-4 h-64 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="粘贴招聘JD内容，AI帮你解读真实工作内容和要求..."
              value={jdContent}
              onChange={(e) => setJdContent(e.target.value)}
            ></textarea>
            <div className="mt-4 flex justify-end">
              <button 
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all shadow-md hover:shadow-lg flex items-center gap-2"
                onClick={analyzeJd}
                disabled={isAnalyzing || !jdContent.trim()}
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    分析中...
                  </>
                ) : (
                  '开始分析'
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Analysis Result Section */}
        {analysisResult && (
          <div className={`${animate ? 'animate-fade-in-up delay-100' : ''}`}>
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{analysisResult.jobTitle}</h2>
                  <p className="text-gray-600">{analysisResult.company}</p>
                </div>
                <div className="bg-green-100 text-green-800 font-semibold px-4 py-2 rounded-full">
                  匹配度: {analysisResult.matchScore}%
                </div>
              </div>

              {/* Tabs */}
              <div className="border-b border-gray-200 mb-6">
                <div className="flex space-x-8">
                  <button
                    className={`py-3 px-1 border-b-2 font-medium ${activeTab === 'content' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setActiveTab('content')}
                  >
                    真实工作内容
                  </button>
                  <button
                    className={`py-3 px-1 border-b-2 font-medium ${activeTab === 'skills' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setActiveTab('skills')}
                  >
                    技能要求
                  </button>
                  <button
                    className={`py-3 px-1 border-b-2 font-medium ${activeTab === 'gap' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setActiveTab('gap')}
                  >
                    差距分析
                  </button>
                  <button
                    className={`py-3 px-1 border-b-2 font-medium ${activeTab === 'hidden' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setActiveTab('hidden')}
                  >
                    隐藏要求
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              <div className="tab-content">
                {activeTab === 'content' && (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-800">产品经理的一天</h3>
                    <ul className="space-y-3">
                      {analysisResult.realWorkContent.map((item: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="text-blue-600 mt-1">•</div>
                          <div className="text-gray-700">{item}</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === 'skills' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-3">核心技能</h3>
                      <div className="flex flex-wrap gap-2">
                        {analysisResult.skillTree.core.map((skill: string, index: number) => (
                          <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-3">加分技能</h3>
                      <div className="flex flex-wrap gap-2">
                        {analysisResult.skillTree.bonus.map((skill: string, index: number) => (
                          <span key={index} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'gap' && (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-800">需要提升的技能</h3>
                    <ul className="space-y-3">
                      {analysisResult.gapAnalysis.missingSkills.map((skill: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="text-orange-500 mt-1">⚠</div>
                          <div className="text-gray-700">{skill}</div>
                        </li>
                      ))}
                    </ul>
                    <h3 className="font-semibold text-gray-800 mt-6">提升建议</h3>
                    <ul className="space-y-3">
                      {analysisResult.gapAnalysis.suggestions.map((suggestion: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="text-green-500 mt-1">💡</div>
                          <div className="text-gray-700">{suggestion}</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === 'hidden' && (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-800">隐性要求</h3>
                    <ul className="space-y-3">
                      {analysisResult.hiddenRequirements.map((req: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="text-purple-500 mt-1">🔍</div>
                          <div className="text-gray-700">{req}</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex gap-4">
                <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-6 rounded-lg transition-all">
                  保存分析
                </button>
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all">
                  生成求职路线图
                </button>
              </div>
            </div>
          </div>
        )}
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

export default JdTranslator;