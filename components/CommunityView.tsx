
import React, { useState } from 'react';
import { Heart, MessageSquare, Share2, MoreHorizontal, Image as ImageIcon, ShoppingBag, Gift, Download } from 'lucide-react';

const CommunityView = () => {
  const [activeTab, setActiveTab] = useState<'RECOMMEND' | 'FOLLOW' | 'STORE'>('RECOMMEND');

  const posts = [
      {
          id: 1,
          user: "Alex 同学",
          avatar: "https://picsum.photos/200?random=1",
          time: "2小时前",
          content: "今天的微积分导数应用终于搞懂了！AI 老师生成的思维导图太清晰了，分享给大家~ 🎓 #学习打卡 #微积分",
          image: "https://picsum.photos/400/300?random=10",
          likes: 128,
          comments: 32
      },
      {
          id: 2,
          user: "PhysicsMaster",
          avatar: "https://picsum.photos/200?random=2",
          time: "5小时前",
          content: "【物理挑战】牛顿第二定律在非惯性系下的应用，有同学能解出这道题吗？ Glasses 拍题也没能完全解析出来，求大神指点！🤔",
          image: null,
          likes: 56,
          comments: 89
      },
      {
          id: 3,
          user: "Sarah_English",
          avatar: "https://picsum.photos/200?random=3",
          time: "昨天",
          content: "Day 15 口语打卡！Today's topic is about environmental protection. 🌳",
          image: "https://picsum.photos/400/300?random=11",
          likes: 245,
          comments: 12
      }
  ];

  const storeItems = [
      { id: 1, title: 'DeepFocus 专注', type: 'APP', price: 'Free', desc: 'AI 深度专注模式插件，屏蔽一切干扰。', icon: 'bg-purple-100 text-purple-600' },
      { id: 2, title: '历史 AR 复原', type: 'APP', price: '¥12', desc: '在博物馆看到文物的原貌。', icon: 'bg-amber-100 text-amber-600' },
      { id: 3, title: '赛博朋克 HUD', type: 'SKIN', price: '¥6', desc: '炫酷的眼镜界面皮肤。', icon: 'bg-cyan-100 text-cyan-600' },
      { id: 4, title: '磁吸快充底座', type: 'GEAR', price: '¥199', desc: '官方配件，极速回血。', icon: 'bg-gray-100 text-gray-600' },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-safe">
        {/* Header Tabs */}
        <div className="flex items-center gap-6 px-2">
            <button 
                onClick={() => setActiveTab('RECOMMEND')}
                className={`text-lg font-bold transition-colors ${activeTab === 'RECOMMEND' ? 'text-gray-900 scale-105' : 'text-gray-400'}`}
            >
                推荐
            </button>
            <button 
                onClick={() => setActiveTab('FOLLOW')}
                className={`text-lg font-bold transition-colors ${activeTab === 'FOLLOW' ? 'text-gray-900 scale-105' : 'text-gray-400'}`}
            >
                关注
            </button>
            <button 
                onClick={() => setActiveTab('STORE')}
                className={`text-lg font-bold transition-colors flex items-center gap-1 ${activeTab === 'STORE' ? 'text-blue-600 scale-105' : 'text-gray-400'}`}
            >
                未来商城
                {activeTab === 'STORE' && <span className="w-1.5 h-1.5 bg-red-500 rounded-full mb-2"></span>}
            </button>
        </div>

        {/* Store View */}
        {activeTab === 'STORE' ? (
            <div className="space-y-5 animate-fade-in">
                {/* Banner */}
                <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
                    <div className="relative z-10">
                        <span className="bg-white/20 text-xs font-bold px-2 py-1 rounded backdrop-blur-md">新品首发</span>
                        <h3 className="text-2xl font-bold mt-2">AI 记忆胶囊</h3>
                        <p className="text-violet-100 text-sm mt-1 mb-4">随时回溯你的重要时刻。</p>
                        <button className="bg-white text-indigo-600 px-5 py-2 rounded-full font-bold text-sm shadow-md active:scale-95 transition-transform">
                            查看详情
                        </button>
                    </div>
                    <div className="absolute right-0 bottom-0 opacity-20 transform translate-x-4 translate-y-4">
                        <ShoppingBag size={120} />
                    </div>
                </div>

                {/* Categories */}
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                    {['全部', '学习插件', 'AR 体验', '界面皮肤', '实体配件'].map((cat, i) => (
                        <button key={i} className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap ${i === 0 ? 'bg-gray-900 text-white' : 'bg-white text-gray-500 border border-gray-100'}`}>
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Items Grid */}
                <div className="grid grid-cols-2 gap-4">
                    {storeItems.map((item) => (
                        <div key={item.id} className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-48 relative group active:scale-95 transition-all">
                            <div>
                                <div className={`w-10 h-10 ${item.icon} rounded-xl flex items-center justify-center mb-3`}>
                                    <Gift size={20} />
                                </div>
                                <h4 className="font-bold text-gray-900">{item.title}</h4>
                                <span className="text-[10px] font-bold text-gray-400 border border-gray-100 px-1.5 py-0.5 rounded mt-1 inline-block">{item.type}</span>
                                <p className="text-xs text-gray-500 mt-2 leading-snug">{item.desc}</p>
                            </div>
                            <div className="flex items-center justify-between mt-3">
                                <span className="font-bold text-blue-600">{item.price}</span>
                                <button className="p-1.5 bg-gray-50 rounded-full text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                    <Download size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        ) : (
            /* Feed View (Recommend & Follow) */
            <div className="space-y-4 animate-fade-in">
                {posts.map((post) => (
                    <div key={post.id} className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
                        {/* Post Header */}
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-3">
                                <img src={post.avatar} className="w-10 h-10 rounded-full border border-gray-100" alt="Avatar"/>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm">{post.user}</h4>
                                    <p className="text-xs text-gray-400">{post.time}</p>
                                </div>
                            </div>
                            <button className="text-gray-400"><MoreHorizontal size={20}/></button>
                        </div>

                        {/* Content */}
                        <p className="text-gray-800 text-sm leading-relaxed mb-3">{post.content}</p>
                        
                        {post.image && (
                            <div className="rounded-2xl overflow-hidden mb-3 border border-gray-100">
                                <img src={post.image} className="w-full h-48 object-cover" alt="Post Content" />
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                            <button className="flex items-center gap-1.5 text-gray-500 text-xs font-medium hover:text-red-500 transition-colors">
                                <Heart size={18} /> {post.likes}
                            </button>
                            <button className="flex items-center gap-1.5 text-gray-500 text-xs font-medium hover:text-blue-500 transition-colors">
                                <MessageSquare size={18} /> {post.comments}
                            </button>
                            <button className="flex items-center gap-1.5 text-gray-500 text-xs font-medium hover:text-green-500 transition-colors">
                                <Share2 size={18} /> 分享
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        )}
    </div>
  );
};

export default CommunityView;
