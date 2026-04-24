import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const GradeSelection = () => {
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const enterApp = (grade: string) => {
    navigate(`/home/${grade}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className={`text-center mb-12 ${animate ? 'animate-fade-in-up' : ''}`}>
          <div className="text-6xl mb-6">🎯</div>
          <h1 className="text-3xl font-bold text-white mb-4">大学生AI求职助手</h1>
          <p className="text-blue-100 text-lg">从"我该投什么"开始<br />AI陪你走完求职每一步</p>
        </div>

        <div className="space-y-4">
          <div className={`${animate ? 'animate-fade-in-up delay-100' : ''}`}>
            <div 
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:bg-white/20 hover:-translate-y-1"
              onClick={() => enterApp('sophomore')}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/30 flex items-center justify-center text-2xl">🎓</div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-1">大二 · 探索期</h3>
                  <p className="text-blue-100">建立职业认知，找到适合方向</p>
                </div>
                <div className="text-white/60 text-xl">›</div>
              </div>
            </div>
          </div>

          <div className={`${animate ? 'animate-fade-in-up delay-200' : ''}`}>
            <div 
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:bg-white/20 hover:-translate-y-1"
              onClick={() => enterApp('junior')}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/30 flex items-center justify-center text-2xl">📚</div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-1">大三 · 建设期</h3>
                  <p className="text-blue-100">补齐技能差距，积累项目经验</p>
                </div>
                <div className="text-white/60 text-xl">›</div>
              </div>
            </div>
          </div>

          <div className={`${animate ? 'animate-fade-in-up delay-300' : ''}`}>
            <div 
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:bg-white/20 hover:-translate-y-1"
              onClick={() => enterApp('senior')}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/30 flex items-center justify-center text-2xl">🚀</div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-1">大四 · 冲刺期</h3>
                  <p className="text-blue-100">精准投递简历，高效拿到offer</p>
                </div>
                <div className="text-white/60 text-xl">›</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-white/50 text-sm">
          AI求职助手 v1.0 · 让求职更简单
        </div>
      </div>
    </div>
  );
};

export default GradeSelection;