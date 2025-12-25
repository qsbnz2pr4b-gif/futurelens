import React from 'react';
import { Settings, User, CreditCard, Bell, LogOut, ChevronRight } from 'lucide-react';
import { MOCK_HISTORY } from '../constants';

const ProfileView = () => {
  return (
    <div className="space-y-8 animate-fade-in">
        {/* User Card */}
        <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gray-200 rounded-full overflow-hidden border-2 border-white shadow-md">
                 <img src="https://picsum.photos/200" alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Alex 同学</h2>
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-md">高一</span>
            </div>
        </div>

        {/* Stats */}
        <div className="flex gap-4">
            <div className="flex-1 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="text-2xl font-bold text-blue-600">12</div>
                <div className="text-xs text-gray-400 font-medium uppercase tracking-wide">连续打卡</div>
            </div>
             <div className="flex-1 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="text-2xl font-bold text-orange-500">85</div>
                <div className="text-xs text-gray-400 font-medium uppercase tracking-wide">累计提问</div>
            </div>
             <div className="flex-1 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="text-2xl font-bold text-green-600">4.8</div>
                <div className="text-xs text-gray-400 font-medium uppercase tracking-wide">平均分</div>
            </div>
        </div>

        {/* Menu List */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            {[
                { icon: User, label: '个人信息' },
                { icon: Bell, label: '消息通知' },
                { icon: CreditCard, label: '会员订阅' },
                { icon: Settings, label: '设置' },
            ].map((item, idx) => (
                <button key={idx} className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 border-b border-gray-50 last:border-none">
                    <div className="flex items-center gap-3">
                        <item.icon size={20} className="text-gray-400" />
                        <span className="font-medium text-gray-700">{item.label}</span>
                    </div>
                    <ChevronRight size={18} className="text-gray-300" />
                </button>
            ))}
        </div>
        
        <button className="w-full py-4 text-red-500 font-medium text-sm flex items-center justify-center gap-2">
            <LogOut size={16} />
            退出登录
        </button>
    </div>
  );
};

export default ProfileView;