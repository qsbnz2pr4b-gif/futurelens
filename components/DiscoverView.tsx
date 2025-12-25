import React, { useState } from 'react';
import { 
  Mic, ArrowRightLeft, Volume2, Globe, Scan, 
  Phone, Navigation, CreditCard, ChevronLeft, 
  Languages, Camera, Zap, Wallet, PhoneCall
} from 'lucide-react';
import { translateText } from '../geminiService';

// --- Sub-View: Real-time Translation (Ported from old TranslateView) ---
const TranslationSubView = ({ onBack }: { onBack: () => void }) => {
  const [sourceLang, setSourceLang] = useState('英语');
  const [targetLang, setTargetLang] = useState('中文');
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    setIsTranslating(true);
    const result = await translateText(inputText, targetLang);
    setTranslatedText(result);
    setIsTranslating(false);
  };

  const swapLangs = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  return (
    <div className="space-y-6 h-full flex flex-col animate-fade-in pb-safe">
       <div className="flex items-center gap-4 mb-2">
            <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
            <h2 className="text-2xl font-bold text-gray-900">AI 实时翻译</h2>
       </div>

       {/* Language Selector */}
       <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100 flex items-center justify-between">
           <button className="flex-1 py-2 font-semibold text-gray-700 text-sm">{sourceLang}</button>
           <button onClick={swapLangs} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
               <ArrowRightLeft size={16} className="text-gray-600" />
           </button>
           <button className="flex-1 py-2 font-semibold text-blue-600 text-sm">{targetLang}</button>
       </div>

       {/* Conversation Area */}
       <div className="flex-1 space-y-4">
           {/* Source Input */}
           <div className="relative">
               <textarea 
                  className="w-full h-32 bg-white rounded-3xl p-5 shadow-sm border border-gray-100 resize-none focus:outline-none focus:ring-2 focus:ring-blue-100 text-lg placeholder:text-gray-300"
                  placeholder="输入文字或说话..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
               />
               <button 
                className="absolute bottom-4 right-4 p-2 bg-gray-100 rounded-full text-gray-500 hover:text-blue-500"
                onClick={handleTranslate} 
               >
                   <Globe size={20} />
               </button>
           </div>

           {/* Translation Output */}
           {translatedText && (
               <div className="bg-blue-600 rounded-3xl p-5 shadow-lg shadow-blue-200 text-white relative animate-fade-in-up">
                   <p className="text-lg font-medium leading-relaxed">{translatedText}</p>
                   <div className="flex justify-end mt-4 gap-2">
                       <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 backdrop-blur">
                           <Volume2 size={20} />
                       </button>
                   </div>
               </div>
           )}
       </div>

       {/* Mic Control */}
       <div className="flex justify-center pb-6">
           <button 
            className={`w-20 h-20 rounded-full flex items-center justify-center shadow-xl transition-all active:scale-90 ${isTranslating ? 'bg-gray-100 animate-pulse' : 'bg-gradient-to-r from-blue-500 to-cyan-500'}`}
            onClick={handleTranslate}
           >
               <Mic size={32} className={isTranslating ? 'text-gray-400' : 'text-white'} />
           </button>
           <div className="absolute mt-24 text-xs font-medium text-gray-400">
               {isTranslating ? '处理中...' : '点击说话'}
           </div>
       </div>
    </div>
  );
};

// --- Sub-View: Generic Placeholder for other features ---
const GenericFeatureView = ({ title, icon: Icon, color, desc, onBack }: any) => (
    <div className="space-y-6 animate-fade-in flex flex-col h-[70vh] justify-center items-center text-center">
         <button onClick={onBack} className="absolute top-0 left-0 p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
         <div className={`p-8 rounded-full ${color} bg-opacity-10 mb-6`}>
             <Icon size={64} className={`${color.replace('bg-', 'text-').replace('100', '600')}`} />
         </div>
         <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
         <p className="text-gray-500 px-10">{desc}</p>
         <div className="mt-8">
             <button className="px-8 py-3 bg-gray-900 text-white rounded-full font-bold shadow-lg active:scale-95 transition-transform">
                 启动功能
             </button>
         </div>
    </div>
);

// --- Main Discover View ---

const DiscoverView = ({ isConnected }: { isConnected: boolean }) => {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  const features = [
      { id: 'translate', title: 'AI 实时翻译', icon: Languages, color: 'bg-blue-100', desc: '支持 30+ 种语言互译，打破沟通障碍。' },
      { id: 'object', title: 'AI 智能识物', icon: Scan, color: 'bg-purple-100', desc: '识别万物信息，百科知识即刻呈现。' },
      { id: 'interpretation', title: 'AI 同声传译', icon: Zap, color: 'bg-orange-100', desc: '低延迟会议级同传，跨国交流无压力。' },
      { id: 'dial', title: '语音拨号', icon: PhoneCall, color: 'bg-green-100', desc: '智能语音通讯录，释放双手随心拨打。' },
      { id: 'nav', title: 'AI 导航', icon: Navigation, color: 'bg-cyan-100', desc: 'AR 实景导航，直观指引前行方向。' },
      { id: 'pay', title: 'AI 支付', icon: Wallet, color: 'bg-red-100', desc: '虹膜/声纹安全验证，便捷支付体验。' },
  ];

  if (activeFeature === 'translate') {
      return <TranslationSubView onBack={() => setActiveFeature(null)} />;
  }

  if (activeFeature) {
      const f = features.find(feat => feat.id === activeFeature);
      return <GenericFeatureView {...f} onBack={() => setActiveFeature(null)} />;
  }

  return (
    <div className="space-y-6 animate-fade-in">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 px-1">发现</h2>
        
        <div className="grid grid-cols-2 gap-4">
            {features.map((feature) => (
                <button
                    key={feature.id}
                    onClick={() => setActiveFeature(feature.id)}
                    className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-4 h-40 active:scale-95 transition-all group relative overflow-hidden"
                >
                    <div className={`absolute inset-0 ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                    <div className={`p-4 rounded-2xl ${feature.color} text-${feature.color.split('-')[1]}-600`}>
                        <feature.icon size={32} />
                    </div>
                    <span className="font-bold text-gray-800">{feature.title}</span>
                </button>
            ))}
        </div>
    </div>
  );
};

export default DiscoverView;