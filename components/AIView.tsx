import React, { useState, useRef } from 'react';
import { 
  Camera, Search, BookOpen, Loader2, Upload, AlertCircle, X, 
  ChevronLeft, Mic, PenTool, Target, Globe, Library, CheckCircle2,
  Clock, BrainCircuit, FileText, ChevronRight, Layers, Sparkles,
  Users, Bot, Swords, RefreshCcw, GitPullRequest, Map, MessageCircle,
  Play, Calendar, Image as ImageIcon, Database, Languages, Check,
  ArrowRight, GraduationCap
} from 'lucide-react';
import { analyzeHomeworkImage, getSimilarProblems } from '../geminiService';
import { Subject, QuestionRecord, RecitationMode } from '../types';

// --- Sub-Components (Internal) ---

// 1. Dashboard Card Component
const DashboardCard = ({ icon: Icon, title, color, onClick, subtitle, size = 'normal' }: any) => (
  <button 
    onClick={onClick}
    className={`bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all active:scale-95 text-left
      ${size === 'large' ? 'col-span-2 h-40' : 'h-36'}`}
  >
    <div className={`absolute top-0 right-0 p-12 rounded-full opacity-10 -mr-6 -mt-6 transition-transform group-hover:scale-110 ${color}`}></div>
    <div className={`p-3 rounded-2xl w-fit ${color} bg-opacity-10 text-${color.split('-')[1]}-600 mb-2`}>
      <Icon size={24} className={`text-${color.split('-')[1]}-600`} />
    </div>
    <div className="z-10">
      <h3 className="font-bold text-gray-800 text-lg leading-tight">{title}</h3>
      {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
    </div>
  </button>
);

// 2. Glass Search SubView
const SearchSubView = ({ onBack, onOpenCamera }: any) => {
  const [activeSubject, setActiveSubject] = useState<Subject | 'ALL'>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Mock Data
  const records: QuestionRecord[] = [
    { 
      id: '1', subject: Subject.MATH, title: '二次函数求极值', timestamp: '10:05', 
      imageUrl: '', 
      aiSummary: '考察二次函数顶点公式的应用及区间最值判断。',
      similarQuestions: ['已知抛物线 y=ax^2+bx+c 经过点(1,0)...', '求函数 f(x) = x^2 - 4x + 3 在区间 [0, 5] 上的最大值']
    },
    { 
      id: '2', subject: Subject.PHYSICS, title: '牛顿第二定律滑块模型', timestamp: '昨天', 
      imageUrl: '', 
      aiSummary: '考察受力分析与牛顿第二定律 F=ma 的结合，特别是摩擦力的计算。',
      similarQuestions: ['斜面物块下滑加速度计算', '传送带模型受力分析']
    },
    { 
      id: '3', subject: Subject.ENGLISH, title: '定语从句语法填空', timestamp: '昨天', 
      imageUrl: '', 
      aiSummary: '考察关系代词 which 与 that 的区别限制性定语从句。',
      similarQuestions: ['The house ___ he lives in is old.', 'All ___ glitters is not gold.']
    },
  ];

  const filtered = activeSubject === 'ALL' ? records : records.filter(r => r.subject === activeSubject);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
        <h2 className="text-2xl font-bold text-gray-900">Glass 搜题</h2>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        {['ALL', ...Object.values(Subject)].map((sub) => (
          <button
            key={sub}
            onClick={() => setActiveSubject(sub as any)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeSubject === sub ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white text-gray-600 border border-gray-100'
            }`}
          >
            {sub === 'ALL' ? '全部' : sub}
          </button>
        ))}
      </div>

      <div 
        onClick={onOpenCamera}
        className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-3xl p-6 text-white shadow-lg shadow-blue-200 flex items-center justify-between cursor-pointer active:scale-95 transition-transform"
      >
        <div>
          <h3 className="font-bold text-lg">拍题搜索</h3>
          <p className="text-blue-100 text-sm opacity-90">AI 快速解析，举一反三</p>
        </div>
        <div className="bg-white/20 p-3 rounded-full backdrop-blur-md">
          <Camera size={24} />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-800 ml-1">搜题记录</h3>
        {filtered.map(record => (
          <div key={record.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div 
              className="flex justify-between items-start cursor-pointer"
              onClick={() => setExpandedId(expandedId === record.id ? null : record.id)}
            >
              <div className="flex gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-sm
                  ${record.subject === Subject.MATH ? 'bg-blue-400' : 
                    record.subject === Subject.PHYSICS ? 'bg-purple-400' : 
                    record.subject === Subject.ENGLISH ? 'bg-orange-400' : 'bg-gray-400'}`}
                >
                  {record.subject.substring(0, 1)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{record.title}</h4>
                  <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                    <Clock size={12} /> {record.timestamp}
                  </div>
                </div>
              </div>
              <ChevronRight size={20} className={`text-gray-300 transition-transform ${expandedId === record.id ? 'rotate-90' : ''}`} />
            </div>

            {expandedId === record.id && (
              <div className="mt-4 pt-4 border-t border-gray-50 animate-fade-in">
                <div className="bg-blue-50 rounded-xl p-4 mb-3">
                  <div className="flex items-center gap-2 text-blue-700 font-bold text-sm mb-2">
                    <Sparkles size={14} /> AI 知识点总结
                  </div>
                  <p className="text-sm text-blue-900 leading-relaxed">{record.aiSummary}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-gray-700 font-bold text-sm mb-2">
                    <Layers size={14} /> 相似题型推荐
                  </div>
                  <ul className="space-y-2">
                    {record.similarQuestions.map((q, idx) => (
                      <li key={idx} className="text-xs text-gray-600 bg-gray-50 p-2 rounded-lg border border-gray-100">
                        {idx + 1}. {q}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// 3. Learning Partner SubView
const PartnerSubView = ({ onBack }: any) => {
  return (
    <div className="space-y-6 animate-fade-in pb-safe">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
        <h2 className="text-2xl font-bold text-gray-900">学习伙伴</h2>
      </div>

      {/* AI Avatar Section */}
      <div className="bg-gradient-to-b from-indigo-500 to-purple-600 rounded-3xl p-8 text-center relative overflow-hidden shadow-lg shadow-indigo-200">
         <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
         
         <div className="relative z-10 flex flex-col items-center">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-4 border-2 border-white/30 shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                <Bot size={48} className="text-white" />
            </div>
            <h3 className="text-white font-bold text-xl">AI 助教 · Nova</h3>
            <p className="text-indigo-100 text-sm mt-2 mb-6 max-w-xs">"Hi Alex，今天想挑战什么？我已经准备好陪你练习口语了！"</p>
            
            <button className="flex items-center gap-2 bg-white text-indigo-600 px-6 py-3 rounded-full font-bold shadow-lg active:scale-95 transition-transform">
                <MessageCircle size={18} />
                开始对话
            </button>
         </div>
      </div>

      {/* Social Learning Modules */}
      <div className="grid grid-cols-2 gap-4">
          <button className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center gap-3 active:scale-95 transition-all relative overflow-hidden">
             <div className="absolute top-2 right-2 flex items-center gap-1 bg-green-100 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] text-green-700 font-bold">128人在线</span>
             </div>
             <div className="bg-orange-100 p-4 rounded-full text-orange-600 mb-1">
                <Swords size={28} />
             </div>
             <div className="text-center">
                <span className="font-bold text-gray-800 block">组队刷题</span>
                <span className="text-xs text-gray-400">PK 竞技场</span>
             </div>
          </button>

          <button className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center gap-3 active:scale-95 transition-all">
             <div className="bg-blue-100 p-4 rounded-full text-blue-600 mb-1">
                <RefreshCcw size={28} />
             </div>
             <div className="text-center">
                <span className="font-bold text-gray-800 block">互抽背诵</span>
                <span className="text-xs text-gray-400">随机匹配伙伴</span>
             </div>
          </button>
      </div>

      {/* Partner List */}
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
             <Users size={18} className="text-indigo-500"/>
             在线好友
          </h3>
          <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gray-200 border border-white shadow-sm flex items-center justify-center text-xs font-bold text-gray-500">
                              U{i}
                          </div>
                          <div>
                              <div className="font-medium text-sm text-gray-900">同学 {i}</div>
                              <div className="text-xs text-gray-400">正在复习数学...</div>
                          </div>
                      </div>
                      <button className="p-2 bg-gray-50 text-gray-600 rounded-full hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                          <Play size={16} fill="currentColor" />
                      </button>
                  </div>
              ))}
          </div>
      </div>
    </div>
  );
};

// 4. Mistake Tracing SubView
const TracingSubView = ({ onBack }: any) => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-4 mb-2">
                <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
                <h2 className="text-2xl font-bold text-gray-900">错题溯源</h2>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                    <div className="bg-red-100 p-2 rounded-xl text-red-600">
                        <AlertCircle size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800">本次错误：导数运算错误</h3>
                        <p className="text-xs text-gray-400">来源：昨日数学作业 #4</p>
                    </div>
                </div>

                {/* Tracing Timeline */}
                <div className="relative pl-4 space-y-8 before:absolute before:left-[27px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                    
                    <div className="relative flex items-start gap-4">
                        <div className="absolute left-0 w-6 h-6 rounded-full bg-red-500 border-4 border-white shadow-md z-10"></div>
                        <div className="bg-red-50 p-4 rounded-2xl w-full border border-red-100">
                            <h4 className="font-bold text-red-800 text-sm">表层原因</h4>
                            <p className="text-red-600 text-xs mt-1">复合函数求导忘记使用链式法则。</p>
                        </div>
                    </div>

                    <div className="relative flex items-start gap-4">
                         <div className="absolute left-0 w-6 h-6 rounded-full bg-orange-400 border-4 border-white shadow-md z-10 mt-1"></div>
                         <div className="bg-orange-50 p-4 rounded-2xl w-full border border-orange-100">
                            <h4 className="font-bold text-orange-800 text-sm">知识断点</h4>
                            <p className="text-orange-600 text-xs mt-1">对“中间变量”的识别不够熟练。</p>
                        </div>
                    </div>

                    <div className="relative flex items-start gap-4">
                         <div className="absolute left-0 w-6 h-6 rounded-full bg-blue-500 border-4 border-white shadow-md z-10 mt-1"></div>
                         <div className="bg-blue-50 p-4 rounded-2xl w-full border border-blue-100 flex justify-between items-center">
                            <div>
                                <h4 className="font-bold text-blue-800 text-sm">根源知识点</h4>
                                <p className="text-blue-600 text-xs mt-1">高二数学 · 导数链式法则</p>
                            </div>
                            <button className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">
                                去复习
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <button className="w-full bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center text-gray-500 text-sm font-medium">
                查看更多溯源记录
            </button>
        </div>
    );
};

// 5. Scenario Learning SubView
const ScenarioSubView = ({ onBack }: any) => {
    const scenarios = [
        { title: "超市购物", lang: "English", level: "Lv.1", color: "bg-green-100 text-green-600", icon: Map },
        { title: "物理实验室", lang: "Physics", level: "Lv.3", color: "bg-blue-100 text-blue-600", icon: PenTool },
        { title: "历史博物馆", lang: "History", level: "Lv.2", color: "bg-amber-100 text-amber-600", icon: Library },
        { title: "机场问询", lang: "English", level: "Lv.4", color: "bg-purple-100 text-purple-600", icon: Globe },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
             <div className="flex items-center gap-4 mb-2">
                <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
                <h2 className="text-2xl font-bold text-gray-900">场景化学习</h2>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {scenarios.map((s, i) => (
                    <div key={i} className="bg-white rounded-3xl p-1 shadow-sm border border-gray-100 overflow-hidden group active:scale-95 transition-all cursor-pointer">
                        <div className="flex h-24">
                            <div className={`w-24 ${s.color.split(' ')[0]} flex items-center justify-center rounded-2xl m-1`}>
                                <s.icon size={32} className={s.color.split(' ')[1]} />
                            </div>
                            <div className="flex-1 p-4 flex flex-col justify-center">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-lg text-gray-800">{s.title}</h3>
                                    <span className="text-xs font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded-md">{s.level}</span>
                                </div>
                                <p className="text-sm text-gray-400 mt-1">{s.lang} · 沉浸式对话练习</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

// 6. Speaking SubView (UPDATED)
const SpeakingSubView = ({ onBack }: any) => {
  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const checked = [true, true, false, true, false, false, false];

  return (
    <div className="space-y-6 animate-fade-in">
        <div className="flex items-center gap-4 mb-2">
            <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
            <h2 className="text-2xl font-bold text-gray-900">口语练习</h2>
        </div>
        
        {/* Daily Check-in Card */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h3 className="font-bold text-gray-800 flex items-center gap-2">
                        <Calendar size={18} className="text-orange-500" />
                        每日打卡
                    </h3>
                    <p className="text-xs text-gray-400">已连续练习 12 天</p>
                </div>
                <button className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold">
                    今日未打卡
                </button>
            </div>
            <div className="flex justify-between">
                {weekDays.map((day, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${checked[i] ? 'bg-orange-500 text-white shadow-md shadow-orange-200' : 'bg-gray-100 text-gray-400'}`}>
                            {checked[i] ? <Check size={14} strokeWidth={3} /> : day}
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div className="flex flex-col items-center justify-center h-48 text-gray-400 bg-white rounded-3xl border border-gray-100">
            <Mic size={48} className="mb-4 text-orange-300" />
            <p>点击开始跟读练习</p>
        </div>
    </div>
  );
};

// 7. Recitation SubView (UPDATED)
const RecitationSubView = ({ onBack, onOpenCamera }: any) => {
    const [mode, setMode] = useState<'NORMAL' | 'KEYWORDS' | 'PHOTO'>('NORMAL');

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-4 mb-2">
                <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
                <h2 className="text-2xl font-bold text-gray-900">辅助背诵</h2>
            </div>

            {/* Mode Selector */}
            <div className="grid grid-cols-3 gap-3">
                <button 
                    onClick={() => onOpenCamera()}
                    className="flex flex-col items-center justify-center p-3 bg-white rounded-2xl shadow-sm border border-gray-100 active:scale-95 transition-all"
                >
                    <div className="p-2 bg-purple-100 text-purple-600 rounded-full mb-1"><Camera size={18} /></div>
                    <span className="text-xs font-bold text-gray-700">拍照录入</span>
                </button>
                <button 
                    onClick={() => setMode('KEYWORDS')}
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl shadow-sm border active:scale-95 transition-all ${mode === 'KEYWORDS' ? 'bg-purple-600 border-purple-600' : 'bg-white border-gray-100'}`}
                >
                    <div className={`p-2 rounded-full mb-1 ${mode === 'KEYWORDS' ? 'bg-white/20 text-white' : 'bg-blue-100 text-blue-600'}`}><BrainCircuit size={18} /></div>
                    <span className={`text-xs font-bold ${mode === 'KEYWORDS' ? 'text-white' : 'text-gray-700'}`}>提示词模式</span>
                </button>
                <button 
                    onClick={() => setMode('NORMAL')}
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl shadow-sm border active:scale-95 transition-all ${mode === 'NORMAL' ? 'bg-purple-600 border-purple-600' : 'bg-white border-gray-100'}`}
                >
                    <div className={`p-2 rounded-full mb-1 ${mode === 'NORMAL' ? 'bg-white/20 text-white' : 'bg-green-100 text-green-600'}`}><FileText size={18} /></div>
                    <span className={`text-xs font-bold ${mode === 'NORMAL' ? 'text-white' : 'text-gray-700'}`}>常规背诵</span>
                </button>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 min-h-[16rem]">
                 <h3 className="font-bold text-gray-800 mb-2 border-b border-gray-100 pb-2">出师表 (节选)</h3>
                 <p className="leading-loose text-gray-600 text-justify">
                    {mode === 'KEYWORDS' 
                        ? "先帝 ___ 未半而 ___，今天下 ___，益州 ___，此诚危急 ___ 之秋也..." 
                        : "先帝创业未半而中道崩殂，今天下三分，益州疲弊，此诚危急存亡之秋也。然侍卫之臣不懈于内，忠志之士忘身于外者..."
                    }
                 </p>
                 <div className="mt-6 flex justify-center">
                      <button className="px-6 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-bold flex items-center gap-2">
                          <CheckCircle2 size={16} /> 检查背诵
                      </button>
                 </div>
            </div>
        </div>
    );
};

// 8. Homework SubView (UPDATED)
const HomeworkSubView = ({ onBack, onOpenCamera }: any) => (
   <div className="space-y-6 animate-fade-in pb-safe">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
        <h2 className="text-2xl font-bold text-gray-900">作业批改</h2>
      </div>
      
      {/* Top Actions */}
      <div 
        onClick={onOpenCamera}
        className="bg-gradient-to-r from-red-500 to-pink-600 rounded-3xl p-6 text-white shadow-lg shadow-red-200 flex items-center justify-between cursor-pointer active:scale-95 transition-transform"
      >
        <div>
          <h3 className="font-bold text-lg">作业拍照</h3>
          <p className="text-red-100 text-sm opacity-90">智能批改 · 错题归档</p>
        </div>
        <div className="bg-white/20 p-3 rounded-full backdrop-blur-md">
          <Camera size={24} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
          <button className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 active:scale-95 transition-all">
               <div className="p-3 bg-red-100 rounded-full text-red-600"><BookOpen size={24}/></div>
               <span className="font-bold text-gray-800">错题本</span>
          </button>
           <button className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 active:scale-95 transition-all">
               <div className="p-3 bg-gray-100 rounded-full text-gray-600"><FileText size={24}/></div>
               <span className="font-bold text-gray-800">录入记录</span>
          </button>
      </div>

      <div>
          <h3 className="font-bold text-gray-800 mb-3 ml-1">最近批改</h3>
          <div className="space-y-3">
              {[1, 2].map(i => (
                  <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                       <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                           <ImageIcon size={20} />
                       </div>
                       <div>
                           <div className="font-bold text-gray-900 text-sm">数学练习册 P{12+i}</div>
                           <div className="text-xs text-gray-400 mt-1">2023-10-2{i} · 错题 2 道</div>
                       </div>
                       <ChevronRight size={18} className="ml-auto text-gray-300" />
                  </div>
              ))}
          </div>
      </div>
  </div>
);

// 9. Translation SubView (NEW)
const TranslationSubView = ({ onBack }: any) => (
    <div className="space-y-6 animate-fade-in">
        <div className="flex items-center gap-4 mb-2">
            <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
            <h2 className="text-2xl font-bold text-gray-900">实时翻译</h2>
        </div>
        <div className="flex flex-col items-center justify-center h-64 bg-white rounded-3xl border border-gray-100 shadow-sm text-gray-500">
            <Languages size={48} className="text-blue-500 mb-4" />
            <p>已开启实时语音翻译...</p>
            <p className="text-xs text-gray-400 mt-2">眼镜正在收听并翻译</p>
        </div>
    </div>
);

// 10. Exam DB SubView (NEW)
const ExamDbSubView = ({ onBack }: any) => (
    <div className="space-y-6 animate-fade-in">
        <div className="flex items-center gap-4 mb-2">
            <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
            <h2 className="text-2xl font-bold text-gray-900">名校真题库</h2>
        </div>
        <div className="space-y-4">
             {["人大附中高一期中数学", "衡水中学高三物理模拟", "上海中学高二英语月考"].map((title, i) => (
                 <div key={i} className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex justify-between items-center group active:scale-95 transition-all cursor-pointer">
                     <div className="flex items-center gap-4">
                         <div className="bg-indigo-50 p-3 rounded-xl text-indigo-600">
                             <GraduationCap size={24} />
                         </div>
                         <div>
                             <h4 className="font-bold text-gray-900">{title}</h4>
                             <p className="text-xs text-gray-400 mt-1">2024年春季 · 难度 ⭐⭐⭐⭐</p>
                         </div>
                     </div>
                     <ArrowRight size={20} className="text-gray-300 group-hover:text-indigo-500" />
                 </div>
             ))}
        </div>
    </div>
);


// --- Main AI View Component ---

const AIView = ({ isConnected }: { isConnected: boolean }) => {
  type ViewMode = 'HOME' | 'SEARCH' | 'SPEAKING' | 'RECITATION' | 'HOMEWORK' | 'TRAINING' | 'PARTNER' | 'TRACING' | 'SCENARIO' | 'TRANSLATION' | 'EXAMDB';
  
  const [currentView, setCurrentView] = useState<ViewMode>('HOME');
  
  // Camera logic ...
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => { /*...*/ };
  const startCamera = async () => { setShowCamera(true); };
  const stopCamera = () => { setShowCamera(false); };
  const captureFrame = () => { /* ... */ };
  
  const renderCameraOverlay = () => (
     showCamera && (
      <div className="fixed inset-0 z-[100] bg-black flex flex-col animate-fade-in">
        <div className="relative flex-1 bg-black">
          <video ref={videoRef} className="w-full h-full object-cover" playsInline muted autoPlay />
          <button onClick={stopCamera} className="absolute top-safe right-6 mt-4 p-3 bg-black/40 text-white rounded-full backdrop-blur-md border border-white/10">
            <X size={24} />
          </button>
        </div>
        <div className="h-32 bg-black/90 flex items-center justify-center pb-safe">
          <button onClick={captureFrame} className="w-20 h-20 rounded-full border-[6px] border-white/30 flex items-center justify-center transition-all active:scale-95">
            <div className="w-16 h-16 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.5)]" />
          </button>
        </div>
      </div>
    )
  );

  if (currentView !== 'HOME') {
    return (
      <>
        {renderCameraOverlay()}
        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
        
        {currentView === 'SEARCH' && <SearchSubView onBack={() => setCurrentView('HOME')} onOpenCamera={startCamera} />}
        {currentView === 'SPEAKING' && <SpeakingSubView onBack={() => setCurrentView('HOME')} />}
        {currentView === 'RECITATION' && <RecitationSubView onBack={() => setCurrentView('HOME')} onOpenCamera={startCamera} />}
        {currentView === 'HOMEWORK' && <HomeworkSubView onBack={() => setCurrentView('HOME')} onOpenCamera={startCamera} />}
        {currentView === 'PARTNER' && <PartnerSubView onBack={() => setCurrentView('HOME')} />}
        {currentView === 'TRACING' && <TracingSubView onBack={() => setCurrentView('HOME')} />}
        {currentView === 'SCENARIO' && <ScenarioSubView onBack={() => setCurrentView('HOME')} />}
        {currentView === 'TRANSLATION' && <TranslationSubView onBack={() => setCurrentView('HOME')} />}
        {currentView === 'EXAMDB' && <ExamDbSubView onBack={() => setCurrentView('HOME')} />}
      </>
    );
  }

  // --- HOME VIEW (Dashboard) ---
  return (
    <div className="space-y-6">
      <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
      {renderCameraOverlay()}

      {!isConnected && (
         <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 flex items-start gap-3">
            <AlertCircle className="text-yellow-600 shrink-0 mt-0.5" size={18} />
            <p className="text-sm text-yellow-800">眼镜未连接，部分功能将使用手机替代。</p>
         </div>
      )}

      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6 px-1">AI 学习中心</h2>
        <div className="grid grid-cols-2 gap-4">
          
          {/* Row 1: Search & Partner */}
          <DashboardCard 
            title="Glass 搜题" 
            subtitle="拍题 · 记录 · 举一反三"
            icon={Search} 
            color="bg-blue-100" 
            onClick={() => setCurrentView('SEARCH')} 
          />
          <DashboardCard 
            title="学习伙伴" 
            subtitle="AI 陪练 · 组队"
            icon={Users} 
            color="bg-indigo-100" 
            onClick={() => setCurrentView('PARTNER')} 
          />

          {/* Row 2: Scenario Learning (Full Width) */}
          <div className="col-span-2">
             <button 
                onClick={() => setCurrentView('SCENARIO')}
                className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 p-6 rounded-3xl shadow-lg shadow-teal-200 relative overflow-hidden group active:scale-95 transition-all text-left"
            >
                <div className="absolute top-0 right-0 p-16 bg-white opacity-10 rounded-full -mr-8 -mt-8 group-hover:scale-125 transition-transform"></div>
                <div className="relative z-10 flex justify-between items-center">
                    <div>
                        <h3 className="text-white font-bold text-xl">场景化学习</h3>
                        <p className="text-teal-100 text-sm mt-1">沉浸式环境 · 跨学科应用</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-full">
                        <Map size={28} className="text-white" />
                    </div>
                </div>
             </button>
          </div>

          {/* Row 3: Standard Modules */}
          <DashboardCard 
            title="口语练习" 
            subtitle="每日打卡"
            icon={Mic} 
            color="bg-orange-100" 
            onClick={() => setCurrentView('SPEAKING')} 
          />
          <DashboardCard 
            title="辅助背诵" 
            subtitle="提示词 · 拍照"
            icon={BookOpen} 
            color="bg-purple-100" 
            onClick={() => setCurrentView('RECITATION')} 
          />

          {/* Row 4: Mistake Tracing & Homework */}
           <DashboardCard 
            title="错题溯源" 
            subtitle="知识图谱诊疗"
            icon={GitPullRequest} 
            color="bg-pink-100" 
            onClick={() => setCurrentView('TRACING')} 
          />
          <DashboardCard 
            title="作业批改" 
            subtitle="拍照 · 错题本"
            icon={PenTool} 
            color="bg-red-100" 
            onClick={() => setCurrentView('HOMEWORK')} 
          />

          {/* Row 5: Translation & Exams */}
           <DashboardCard 
            title="实时翻译" 
            subtitle="多语言互译"
            icon={Globe} 
            color="bg-cyan-100" 
            onClick={() => setCurrentView('TRANSLATION')} 
          />
          <DashboardCard 
            title="名校真题" 
            subtitle="试卷库"
            icon={Database} 
            color="bg-emerald-100" 
            onClick={() => setCurrentView('EXAMDB')} 
          />
        </div>
      </div>
    </div>
  );
};

export default AIView;