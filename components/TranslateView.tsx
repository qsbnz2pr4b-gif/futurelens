import React, { useState } from 'react';
import { Mic, ArrowRightLeft, Volume2, Globe } from 'lucide-react';
import { translateText } from '../geminiService';

const TranslateView = ({ isConnected }: { isConnected: boolean }) => {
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
    <div className="space-y-6 h-full flex flex-col">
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
                onClick={handleTranslate} // In a real app, this would be auto-triggered or by enter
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

export default TranslateView;