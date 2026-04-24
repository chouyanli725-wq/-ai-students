import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const MockInterview = () => {
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setAnimate(true);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const startInterview = () => {
    setInterviewStarted(true);
    setMessages([
      {
        role: 'ai',
        content: '你好！我是今天的面试官。首先，请做一个简短的自我介绍，包括你的专业、技能和求职意向。'
      }
    ]);
  };

  const sendMessage = () => {
    if (!inputValue.trim() || isProcessing) return;

    const userMessage = {
      role: 'user',
      content: inputValue
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsProcessing(true);

    // 模拟AI思考和回复
    setTimeout(() => {
      const aiResponse = {
        role: 'ai',
        content: '感谢你的介绍。基于你的背景，我想了解一下你在项目中遇到的最大挑战是什么，以及你是如何解决的？',
        feedback: {
          contentScore: 4,
          expressionScore: 3,
          strengths: ['表达清晰', '逻辑连贯'],
          improvements: ['可以更具体地描述项目成果', '加强技术细节的阐述']
        }
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsProcessing(false);
    }, 2000);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-md">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🎯</div>
              <div>
                <h1 className="text-2xl font-bold">AI模拟面试</h1>
                <p className="text-white/80">实战演练，提升面试技巧</p>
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
        {!interviewStarted ? (
          <div className={`${animate ? 'animate-fade-in-up' : ''}`}>
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 text-center">
              <div className="text-6xl mb-6">🤖</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">准备好开始模拟面试了吗？</h2>
              <p className="text-gray-600 mb-8">
                我们的AI面试官将模拟真实面试场景，帮助你练习面试技巧，获得即时反馈。
              </p>
              <button 
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all shadow-md hover:shadow-lg"
                onClick={startInterview}
              >
                开始面试
              </button>
            </div>
          </div>
        ) : (
          <div className={`${animate ? 'animate-fade-in-up' : ''}`}>
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
              {/* Interview Info */}
              <div className="bg-gray-50 border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xl">🤖</div>
                    <div>
                      <h3 className="font-semibold text-gray-800">AI面试官</h3>
                      <p className="text-gray-600 text-sm">产品经理面试</p>
                    </div>
                  </div>
                  <div className="text-gray-600 text-sm">
                    第 1/5 轮
                  </div>
                </div>
              </div>

              {/* Chat Area */}
              <div className="p-4 h-96 overflow-y-auto" ref={messagesEndRef}>
                {messages.map((message, index) => (
                  <div key={index} className={`mb-6 ${message.role === 'user' ? 'flex justify-end' : 'flex'}`}>
                    <div className={`max-w-[80%] ${message.role === 'user' ? 'bg-blue-100 text-blue-800 rounded-tl-lg rounded-tr-lg rounded-bl-lg' : 'bg-gray-100 text-gray-800 rounded-tl-lg rounded-tr-lg rounded-br-lg'} p-4`}>
                      <p>{message.content}</p>
                      {message.feedback && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium">反馈</span>
                            <div className="flex gap-1">
                              {[...Array(5)].map((_, i) => (
                                <span key={i} className={`text-sm ${i < message.feedback.contentScore ? 'text-yellow-500' : 'text-gray-300'}`}>★</span>
                              ))}
                            </div>
                          </div>
                          <div className="space-y-2 text-xs">
                            <div>
                              <span className="font-medium text-green-600">优点：</span>
                              {message.feedback.strengths.join(', ')}
                            </div>
                            <div>
                              <span className="font-medium text-orange-600">改进：</span>
                              {message.feedback.improvements.join(', ')}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {isProcessing && (
                  <div className="flex mb-6">
                    <div className="bg-gray-100 text-gray-800 rounded-tl-lg rounded-tr-lg rounded-br-lg p-4">
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
                        <span>AI正在思考...</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input Area */}
              <div className="border-t border-gray-200 p-4">
                <div className="flex gap-2">
                  <button 
                    className={`flex-shrink-0 p-2 rounded-full ${isRecording ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'}`}
                    onClick={toggleRecording}
                  >
                    🎤
                  </button>
                  <input
                    type="text"
                    className="flex-1 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="输入你的回答..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    disabled={isProcessing}
                  />
                  <button 
                    className="flex-shrink-0 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all"
                    onClick={sendMessage}
                    disabled={isProcessing || !inputValue.trim()}
                  >
                    发送
                  </button>
                </div>
                {isRecording && (
                  <div className="mt-2 text-sm text-red-600 flex items-center gap-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    正在录音...
                  </div>
                )}
              </div>
            </div>

            {/* Interview Tips */}
            <div className={`${animate ? 'animate-fade-in-up delay-100' : ''} mt-6`}>
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">面试小贴士</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <div className="text-blue-600 mt-1">•</div>
                    <div className="text-gray-600">使用STAR法则（情境、任务、行动、结果）来回答行为问题</div>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="text-blue-600 mt-1">•</div>
                    <div className="text-gray-600">保持回答简洁明了，重点突出</div>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="text-blue-600 mt-1">•</div>
                    <div className="text-gray-600">展示你的问题解决能力和团队协作精神</div>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="text-blue-600 mt-1">•</div>
                    <div className="text-gray-600">准备一些关于公司和岗位的问题，展示你的兴趣和研究</div>
                  </li>
                </ul>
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

export default MockInterview;