
import React, { useState, useEffect, useCallback } from 'react';
import { QRConfig, Suggestion } from './types';
import QRPreview from './components/QRPreview';
import { getSmartSuggestions } from './services/geminiService';

const App: React.FC = () => {
  const [config, setConfig] = useState<QRConfig>({
    value: '',
    size: 256,
    fgColor: '#000000',
    bgColor: '#ffffff',
    level: 'M',
    includeMargin: true,
  });

  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [activeTab, setActiveTab] = useState<'design' | 'smart'>('design');

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setConfig(prev => ({ ...prev, value: e.target.value }));
  };

  const requestSuggestions = async () => {
    if (!config.value) return;
    setLoadingSuggestions(true);
    const result = await getSmartSuggestions(config.value);
    setSuggestions(result);
    setLoadingSuggestions(false);
  };

  const applySuggestion = (val: string) => {
    setConfig(prev => ({ ...prev, value: val }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-20">
      <header className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight">
          <span className="gradient-text">AI 스마트 QR</span> 생성기
        </h1>
        <p className="text-gray-600 text-lg md:text-xl font-medium max-w-2xl mx-auto">
          텍스트나 URL을 입력하면 즉시 QR 코드가 생성됩니다. 
          AI를 활용해 더 나은 문구와 정보를 추천받아보세요.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Section: Inputs & Controls */}
        <section className="glass rounded-3xl p-8 shadow-2xl space-y-8">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1 uppercase tracking-wider">
              입력 내용 (URL 또는 텍스트)
            </label>
            <textarea
              value={config.value}
              onChange={handleInputChange}
              placeholder="예: https://mywebsite.com 또는 마케팅 문구"
              className="w-full h-32 px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-0 transition-colors outline-none text-gray-800 placeholder-gray-400"
            />
            <div className="mt-4 flex justify-end">
              <button 
                onClick={requestSuggestions}
                disabled={!config.value || loadingSuggestions}
                className="text-sm font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 disabled:opacity-50"
              >
                {loadingSuggestions ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-blue-600" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    AI가 분석 중...
                  </span>
                ) : (
                  <>✨ AI에게 스마트 제안 받기</>
                )}
              </button>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6">
            <div className="flex gap-4 mb-6">
              <button 
                onClick={() => setActiveTab('design')}
                className={`flex-1 py-2 rounded-xl font-bold transition-all ${activeTab === 'design' ? 'bg-white shadow-md text-gray-900 border border-gray-100' : 'text-gray-400 hover:text-gray-600'}`}
              >
                디자인 설정
              </button>
              <button 
                onClick={() => setActiveTab('smart')}
                className={`flex-1 py-2 rounded-xl font-bold transition-all ${activeTab === 'smart' ? 'bg-white shadow-md text-gray-900 border border-gray-100' : 'text-gray-400 hover:text-gray-600'}`}
              >
                AI 추천 문구
              </button>
            </div>

            {activeTab === 'design' && (
              <div className="grid grid-cols-2 gap-6 animate-in fade-in duration-500">
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-gray-500 mb-1 block">전경 색상 (Foreground)</label>
                    <div className="flex items-center gap-3">
                      <input 
                        type="color" 
                        value={config.fgColor} 
                        onChange={(e) => setConfig(prev => ({...prev, fgColor: e.target.value}))}
                        className="h-10 w-10 rounded cursor-pointer border-none"
                      />
                      <span className="text-sm font-mono uppercase">{config.fgColor}</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-500 mb-1 block">배경 색상 (Background)</label>
                    <div className="flex items-center gap-3">
                      <input 
                        type="color" 
                        value={config.bgColor} 
                        onChange={(e) => setConfig(prev => ({...prev, bgColor: e.target.value}))}
                        className="h-10 w-10 rounded cursor-pointer border-none"
                      />
                      <span className="text-sm font-mono uppercase">{config.bgColor}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-gray-500 mb-1 block">오류 복구 레벨</label>
                    <select 
                      value={config.level}
                      onChange={(e) => setConfig(prev => ({...prev, level: e.target.value as any}))}
                      className="w-full bg-white border border-gray-200 rounded-lg px-2 py-2 text-sm outline-none"
                    >
                      <option value="L">L (저화질 - 7%)</option>
                      <option value="M">M (중간 - 15%)</option>
                      <option value="Q">Q (높음 - 25%)</option>
                      <option value="H">H (최고 - 30%)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-500 mb-1 block">사이즈 ({config.size}px)</label>
                    <input 
                      type="range" 
                      min="128" 
                      max="512" 
                      step="16" 
                      value={config.size} 
                      onChange={(e) => setConfig(prev => ({...prev, size: parseInt(e.target.value)}))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'smart' && (
              <div className="space-y-4 animate-in slide-in-from-bottom duration-500">
                {suggestions.length > 0 ? (
                  suggestions.map((s, idx) => (
                    <div key={idx} className="p-4 bg-white/50 border border-white rounded-2xl hover:bg-white hover:shadow-lg transition-all cursor-pointer group" onClick={() => applySuggestion(s.content)}>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-gray-800">{s.title}</h3>
                        <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-bold">Apply</span>
                      </div>
                      <p className="text-xs text-gray-500 mb-2 line-clamp-1">{s.content}</p>
                      <p className="text-[11px] text-gray-400 italic">“{s.reason}”</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-gray-400">
                    <p className="text-sm italic">텍스트를 입력하고 상단의 'AI 제안 받기'를 눌러주세요.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Right Section: QR Preview */}
        <section className="flex flex-col items-center justify-center lg:sticky lg:top-12">
          <QRPreview config={config} />
          
          <div className="mt-12 text-center text-gray-400 text-sm">
            <p>모든 데이터는 실시간으로 브라우저에서 생성됩니다.</p>
            <p className="mt-1 flex items-center justify-center gap-1">
              Powered by <span className="text-blue-500 font-bold">Gemini AI</span>
            </p>
          </div>
        </section>
      </div>

      <footer className="mt-24 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
        <p>&copy; 2024 AI QR Generator Pro. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
