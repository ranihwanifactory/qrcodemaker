
import React, { useState } from 'react';
import { QRConfig } from './types';
import QRPreview from './components/QRPreview';

const App: React.FC = () => {
  const [config, setConfig] = useState<QRConfig>({
    value: 'https://github.com',
    size: 280,
    fgColor: '#000000',
    bgColor: '#ffffff',
    level: 'M',
    includeMargin: true,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setConfig(prev => ({ ...prev, value: e.target.value }));
  };

  const handleColorChange = (key: 'fgColor' | 'bgColor', value: string) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 md:py-24">
      <header className="text-center mb-16 animate-in fade-in slide-in-from-top duration-700">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
          <span className="gradient-text">Premium QR</span> Generator
        </h1>
        <p className="text-gray-500 text-lg font-medium">
          필요한 정보를 입력하고 나만의 스타일로 QR 코드를 디자인하세요.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Configuration Panel */}
        <div className="lg:col-span-7 space-y-6">
          <section className="glass rounded-3xl p-8 space-y-8 animate-in fade-in slide-in-from-left duration-700">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-widest">
                QR 코드 내용
              </label>
              <textarea
                value={config.value}
                onChange={handleInputChange}
                placeholder="URL이나 텍스트를 입력하세요..."
                className="w-full h-36 px-5 py-4 rounded-2xl border-2 border-gray-100 focus:border-blue-500 focus:bg-white bg-gray-50/50 transition-all outline-none text-gray-800 text-lg resize-none shadow-sm"
              />
            </div>

            <div className="pt-4 border-t border-gray-100">
              <h3 className="text-sm font-bold text-gray-700 mb-6 uppercase tracking-widest">커스텀 디자인</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Colors */}
                <div className="space-y-5">
                  <div className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm border border-gray-50">
                    <span className="text-sm font-semibold text-gray-600">QR 색상</span>
                    <input 
                      type="color" 
                      value={config.fgColor} 
                      onChange={(e) => handleColorChange('fgColor', e.target.value)}
                      className="h-8 w-12 rounded cursor-pointer border-none bg-transparent"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm border border-gray-50">
                    <span className="text-sm font-semibold text-gray-600">배경 색상</span>
                    <input 
                      type="color" 
                      value={config.bgColor} 
                      onChange={(e) => handleColorChange('bgColor', e.target.value)}
                      className="h-8 w-12 rounded cursor-pointer border-none bg-transparent"
                    />
                  </div>
                </div>

                {/* Settings */}
                <div className="space-y-5">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <label className="text-sm font-semibold text-gray-600">해상도</label>
                      <span className="text-xs font-bold text-blue-600">{config.size}px</span>
                    </div>
                    <input 
                      type="range" 
                      min="128" 
                      max="512" 
                      step="32" 
                      value={config.size} 
                      onChange={(e) => setConfig(prev => ({...prev, size: parseInt(e.target.value)}))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-600 block">오류 복구 수준</label>
                    <div className="grid grid-cols-4 gap-2">
                      {['L', 'M', 'Q', 'H'].map((lvl) => (
                        <button
                          key={lvl}
                          onClick={() => setConfig(prev => ({...prev, level: lvl as any}))}
                          className={`py-2 rounded-lg text-xs font-bold border transition-all ${
                            config.level === lvl 
                              ? 'bg-blue-600 text-white border-blue-600' 
                              : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right: Preview Panel */}
        <div className="lg:col-span-5 flex flex-col items-center animate-in fade-in slide-in-from-right duration-700 delay-100">
          <QRPreview config={config} />
          
          <div className="mt-12 p-6 bg-blue-50/50 rounded-2xl border border-blue-100/50 max-w-xs text-center">
            <p className="text-blue-700 text-xs font-medium leading-relaxed">
              💡 <strong>팁:</strong> 복잡한 정보를 담을 때는 오류 복구 수준을 'H'로 설정하는 것이 좋습니다.
            </p>
          </div>
        </div>
      </div>

      <footer className="mt-24 pt-8 border-t border-gray-100 text-center">
        <p className="text-gray-400 text-sm font-medium">
          &copy; 2024 Secure QR Tools. No external API data usage.
        </p>
      </footer>
    </div>
  );
};

export default App;
