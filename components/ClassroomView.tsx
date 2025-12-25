import React, { useState } from 'react';
import { 
  PlayCircle, FileText, Share2, MoreVertical, Clock, 
  Image as ImageIcon, Video, Mic, ChevronLeft, 
  BrainCircuit, List, Layout, Calendar, Search,
  Play, Pause, SkipBack, SkipForward, Maximize2
} from 'lucide-react';

// --- Types ---
interface ClassRecord {
  id: number;
  title: string;
  subject: string;
  date: string;
  duration: string;
  thumbnail: string;
}

// --- Mock Data ---
const CLASS_RECORDS: ClassRecord[] = [
  { id: 1, title: '微积分：导数应用与极值', subject: '数学', date: '今天 10:00', duration: '45:20', thumbnail: 'bg-blue-100' },
  { id: 2, title: '牛顿运动定律进阶', subject: '物理', date: '昨天 14:30', duration: '40:15', thumbnail: 'bg-purple-100' },
  { id: 3, title: '现代诗歌鉴赏', subject: '语文', date: '周一 09:00', duration: '35:00', thumbnail: 'bg-red-100' },
];

const AI_NOTES = [
  { time: '05:20', content: '重点：导数的几何意义是切线斜率。' },
  { time: '12:45', content: '公式记忆：(u/v)\' = (u\'v - uv\') / v²' },
  { time: '28:30', content: '老师强调：极值点不一定是导数为0的点（需判断导数符号变化）。' },
  { time: '41:00', content: '作业布置：课本 P45 第 3, 5, 8 题。' },
];

// --- Sub-Views ---

// 1. Album SubView
const AlbumSubView = ({ onBack }: any) => (
  <div className="space-y-6 animate-fade-in pb-safe">
    <div className="flex items-center gap-4 mb-2">
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
        <h2 className="text-2xl font-bold text-gray-900">Glasses 相册</h2>
    </div>
    
    <div className="grid grid-cols-3 gap-2">
        {[1,2,3,4,5,6,7,8,9].map(i => (
            <div key={i} className="aspect-square bg-gray-200 rounded-xl overflow-hidden relative">
                <img src={`https://picsum.photos/200?random=${i}`} className="w-full h-full object-cover" alt="Capture" />
                {i % 3 === 0 && <div className="absolute top-1 right-1 bg-black/50 p-1 rounded-full"><Video size={12} className="text-white"/></div>}
            </div>
        ))}
    </div>
  </div>
);

// 2. Recordings SubView
const RecordingsSubView = ({ onBack }: any) => (
  <div className="space-y-6 animate-fade-in pb-safe">
     <div className="flex items-center gap-4 mb-2">
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
        <h2 className="text-2xl font-bold text-gray-900">Glasses 录音</h2>
    </div>
    
    <div className="space-y-3">
        {[1,2,3,4].map(i => (
            <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center">
                        <Mic size={20} />
                    </div>
                    <div>
                        <div className="font-bold text-gray-800 text-sm">英语角对话练习_0{i}</div>
                        <div className="text-xs text-gray-400 mt-1">2023-10-2{i} · 15:30</div>
                    </div>
                </div>
                <button className="p-2 text-gray-400 hover:text-blue-600"><PlayCircle size={24} /></button>
            </div>
        ))}
    </div>
  </div>
);

// 3. Playback Detail View (Core Feature)
const PlaybackDetailView = ({ record, onBack }: { record: ClassRecord, onBack: () => void }) => {
    const [activeTab, setActiveTab] = useState<'NOTES' | 'MINDMAP'>('NOTES');

    return (
        <div className="space-y-4 animate-fade-in flex flex-col h-[85vh]">
            {/* Header */}
            <div className="flex items-center gap-3">
                <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
                <div className="flex-1 overflow-hidden">
                    <h2 className="text-lg font-bold text-gray-900 truncate">{record.title}</h2>
                    <p className="text-xs text-gray-500">{record.date}</p>
                </div>
            </div>

            {/* Video Player Placeholder */}
            <div className="w-full aspect-video bg-black rounded-3xl relative overflow-hidden shrink-0 group">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center pl-1 cursor-pointer hover:scale-110 transition-transform">
                        <Play size={32} className="text-white" fill="currentColor" />
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="h-1 bg-gray-600 rounded-full mb-4 overflow-hidden">
                        <div className="w-1/3 h-full bg-blue-500"></div>
                    </div>
                    <div className="flex justify-between text-white">
                        <div className="flex gap-4">
                            <SkipBack size={20} />
                            <Pause size={20} />
                            <SkipForward size={20} />
                        </div>
                        <Maximize2 size={20} />
                    </div>
                </div>
            </div>

            {/* AI Analysis Section */}
            <div className="flex-1 bg-white rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)] flex flex-col overflow-hidden border border-gray-100">
                {/* Tabs */}
                <div className="flex border-b border-gray-100">
                    <button 
                        onClick={() => setActiveTab('NOTES')}
                        className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${activeTab === 'NOTES' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400'}`}
                    >
                        <FileText size={18} /> AI 课堂笔记
                    </button>
                    <button 
                        onClick={() => setActiveTab('MINDMAP')}
                        className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${activeTab === 'MINDMAP' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-400'}`}
                    >
                        <BrainCircuit size={18} /> 思维导图
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-5 no-scrollbar">
                    {activeTab === 'NOTES' ? (
                        <div className="space-y-6">
                            <div className="bg-blue-50 p-3 rounded-xl flex items-start gap-3">
                                <div className="bg-blue-100 p-1.5 rounded-lg text-blue-600 mt-0.5"><Clock size={14}/></div>
                                <p className="text-xs text-blue-800 leading-relaxed">
                                    AI 已自动为你生成本节课的重点摘要。点击时间戳可跳转播放。
                                </p>
                            </div>
                            <div className="relative pl-4 border-l-2 border-gray-100 space-y-6">
                                {AI_NOTES.map((note, idx) => (
                                    <div key={idx} className="relative">
                                        <div className="absolute -left-[21px] top-0 bg-white border-2 border-blue-500 w-3 h-3 rounded-full"></div>
                                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded mb-1 inline-block">{note.time}</span>
                                        <p className="text-sm text-gray-700 leading-relaxed">{note.content}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center">
                            <div className="w-full bg-purple-50 p-4 rounded-2xl mb-4 text-center">
                                <h4 className="font-bold text-purple-800">微积分基础</h4>
                                <span className="text-xs text-purple-500">核心知识结构</span>
                            </div>
                            
                            {/* Simple CSS Mind Map Visualization */}
                            <div className="w-full space-y-4 relative">
                                {/* Branch 1 */}
                                <div className="flex items-center gap-4">
                                    <div className="w-1/3 text-right text-sm font-bold text-gray-600">导数定义</div>
                                    <div className="flex-1 border-l-2 border-purple-200 pl-4 py-2 space-y-2">
                                        <div className="bg-gray-50 p-2 rounded-lg text-xs text-gray-500 border border-gray-100">切线斜率</div>
                                        <div className="bg-gray-50 p-2 rounded-lg text-xs text-gray-500 border border-gray-100">瞬时变化率</div>
                                    </div>
                                </div>
                                {/* Branch 2 */}
                                <div className="flex items-center gap-4">
                                    <div className="w-1/3 text-right text-sm font-bold text-gray-600">求导法则</div>
                                    <div className="flex-1 border-l-2 border-purple-200 pl-4 py-2 space-y-2">
                                        <div className="bg-gray-50 p-2 rounded-lg text-xs text-gray-500 border border-gray-100">链式法则</div>
                                        <div className="bg-gray-50 p-2 rounded-lg text-xs text-gray-500 border border-gray-100">乘积法则</div>
                                        <div className="bg-gray-50 p-2 rounded-lg text-xs text-gray-500 border border-gray-100">商法则</div>
                                    </div>
                                </div>
                                 {/* Branch 3 */}
                                 <div className="flex items-center gap-4">
                                    <div className="w-1/3 text-right text-sm font-bold text-gray-600">极值应用</div>
                                    <div className="flex-1 border-l-2 border-purple-200 pl-4 py-2 space-y-2">
                                        <div className="bg-gray-50 p-2 rounded-lg text-xs text-gray-500 border border-gray-100">单调性判断</div>
                                        <div className="bg-gray-50 p-2 rounded-lg text-xs text-gray-500 border border-gray-100">凹凸性</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// 4. Playback List View
const PlaybackListSubView = ({ onBack, onSelect }: { onBack: () => void, onSelect: (r: ClassRecord) => void }) => (
    <div className="space-y-6 animate-fade-in pb-safe">
        <div className="flex items-center gap-4 mb-2">
            <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-600"><ChevronLeft size={24}/></button>
            <h2 className="text-2xl font-bold text-gray-900">Glasses 回放</h2>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
            <Search size={20} className="text-gray-400" />
            <input type="text" placeholder="搜索课程内容..." className="flex-1 outline-none text-sm text-gray-700 placeholder:text-gray-400" />
        </div>

        <div className="space-y-4">
            {CLASS_RECORDS.map((record) => (
                <div 
                    key={record.id} 
                    onClick={() => onSelect(record)}
                    className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex gap-4 cursor-pointer active:scale-95 transition-all group"
                >
                    <div className={`w-28 h-20 ${record.thumbnail} rounded-xl flex items-center justify-center text-gray-400 relative overflow-hidden`}>
                        <Video size={24} className="opacity-50" />
                        <div className="absolute bottom-1 right-1 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">
                            {record.duration}
                        </div>
                    </div>
                    <div className="flex-1 py-1">
                        <div className="flex justify-between items-start">
                            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">{record.subject}</span>
                            <span className="text-[10px] text-gray-400">{record.date}</span>
                        </div>
                        <h3 className="font-bold text-gray-900 text-sm mt-1 leading-tight line-clamp-2">{record.title}</h3>
                        <div className="mt-2 flex items-center gap-2">
                             <span className="text-[10px] bg-purple-50 text-purple-600 px-1.5 py-0.5 rounded flex items-center gap-1">
                                <BrainCircuit size={10} /> AI 导图
                             </span>
                             <span className="text-[10px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded flex items-center gap-1">
                                <FileText size={10} /> 笔记
                             </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);


// --- Main Classroom View ---

const ClassroomView = ({ isConnected }: { isConnected: boolean }) => {
  const [view, setView] = useState<'HOME' | 'ALBUM' | 'PLAYBACK' | 'RECORDINGS'>('HOME');
  const [selectedRecord, setSelectedRecord] = useState<ClassRecord | null>(null);

  if (selectedRecord) {
      return <PlaybackDetailView record={selectedRecord} onBack={() => setSelectedRecord(null)} />;
  }

  if (view === 'ALBUM') return <AlbumSubView onBack={() => setView('HOME')} />;
  if (view === 'RECORDINGS') return <RecordingsSubView onBack={() => setView('HOME')} />;
  if (view === 'PLAYBACK') return <PlaybackListSubView onBack={() => setView('HOME')} onSelect={setSelectedRecord} />;

  return (
    <div className="space-y-6 animate-fade-in">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 px-1">智慧课堂</h2>
        
        {/* Main Feature: Playback */}
        <button 
            onClick={() => setView('PLAYBACK')}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-blue-200 relative overflow-hidden group active:scale-95 transition-all text-left"
        >
            <div className="absolute right-0 top-0 h-full w-1/2 bg-white/10 skew-x-12 translate-x-12"></div>
            <div className="relative z-10 flex flex-col h-32 justify-between">
                <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md">
                    <Video size={24} fill="currentColor" className="text-white" />
                </div>
                <div>
                    <h3 className="text-2xl font-bold">Glasses 回放</h3>
                    <p className="text-blue-100 text-sm mt-1 flex items-center gap-2">
                        <BrainCircuit size={14} /> AI 笔记 · 思维导图
                    </p>
                </div>
            </div>
        </button>

        {/* Secondary Grid */}
        <div className="grid grid-cols-2 gap-4">
             <button 
                onClick={() => setView('ALBUM')}
                className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-36 active:scale-95 transition-all text-left"
             >
                <div className="bg-purple-100 w-10 h-10 rounded-full flex items-center justify-center text-purple-600">
                    <ImageIcon size={20} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-800">Glasses 相册</h3>
                    <p className="text-xs text-gray-400 mt-1">课堂抓拍 · 板书</p>
                </div>
             </button>

             <button 
                onClick={() => setView('RECORDINGS')}
                className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-36 active:scale-95 transition-all text-left"
             >
                <div className="bg-red-100 w-10 h-10 rounded-full flex items-center justify-center text-red-600">
                    <Mic size={20} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-800">Glasses 录音</h3>
                    <p className="text-xs text-gray-400 mt-1">纯音频记录</p>
                </div>
             </button>
        </div>
    </div>
  );
};

export default ClassroomView;