import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { 
  GraduationCap, 
  Video, 
  User, 
  Glasses,
  Battery,
  Compass,
  Users
} from 'lucide-react';
import { AppTab, GlassDevice, ConnectionStatus } from './types';
import DeviceView from './components/DeviceView';
import AIView from './components/AIView';
import ClassroomView from './components/ClassroomView';
import DiscoverView from './components/DiscoverView';
import CommunityView from './components/CommunityView';
import ProfileView from './components/ProfileView';

// --- Shared Layout Components ---

const BottomNav = ({ activeTab, onTabChange }: { activeTab: AppTab, onTabChange: (tab: AppTab) => void }) => {
  const navItems = [
    { id: AppTab.DEVICE, icon: Glasses, label: '设备' },
    { id: AppTab.LEARNING, icon: GraduationCap, label: '学习' },
    { id: AppTab.CLASSROOM, icon: Video, label: '课堂' },
    { id: AppTab.DISCOVER, icon: Compass, label: '发现' },
    { id: AppTab.COMMUNITY, icon: Users, label: '社区' },
    { id: AppTab.PROFILE, icon: User, label: '我的' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 glass-panel border-t border-gray-200 pb-safe pt-2 px-4 pb-4 z-50">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center space-y-1 transition-all duration-300 min-w-[3rem] ${
                isActive ? 'text-blue-600 scale-105' : 'text-gray-400'
              }`}
            >
              <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const Header = ({ title, device }: { title: string, device: GlassDevice | null }) => (
  <header className="fixed top-0 left-0 right-0 glass-panel z-40 px-6 py-4 flex justify-between items-center">
    <h1 className="text-xl font-bold tracking-tight text-gray-900">{title}</h1>
    
    <div className="flex items-center space-x-3">
        {device?.isConnected && (
             <div className="flex items-center space-x-1 bg-green-100 px-2 py-1 rounded-full border border-green-200">
                <Battery size={14} className="text-green-600" />
                <span className="text-xs font-semibold text-green-700">{device.batteryLevel}%</span>
             </div>
        )}
        <div className={`p-2 rounded-full ${device?.isConnected ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'}`}>
            <Glasses size={20} />
        </div>
    </div>
  </header>
);

// --- Main App ---

const AppContent = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DEVICE);
  const [device, setDevice] = useState<GlassDevice | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Sync internal tab state with URL
  useEffect(() => {
    const path = location.pathname.substring(1).toUpperCase();
    if (Object.values(AppTab).includes(path as AppTab)) {
      setActiveTab(path as AppTab);
    }
  }, [location]);

  const handleTabChange = (tab: AppTab) => {
    setActiveTab(tab);
    navigate(`/${tab.toLowerCase()}`);
  };

  const handleDeviceUpdate = (updatedDevice: GlassDevice | null) => {
    setDevice(updatedDevice);
  };

  const getTitle = () => {
      switch(activeTab) {
          case AppTab.DEVICE: return '我的眼镜';
          case AppTab.LEARNING: return 'AI 助教';
          case AppTab.CLASSROOM: return '课堂记录';
          case AppTab.DISCOVER: return '发现';
          case AppTab.COMMUNITY: return '学习社区';
          case AppTab.PROFILE: return '个人中心';
          default: return 'AI 智教眼镜';
      }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-gray-900 pb-24 font-sans selection:bg-blue-200">
      <Header title={getTitle()} device={device} />
      
      <main className="pt-20 px-4 max-w-md mx-auto w-full">
        <Routes>
          <Route path="/" element={<Navigate to="/device" replace />} />
          <Route path="/device" element={<DeviceView device={device} onDeviceUpdate={handleDeviceUpdate} />} />
          <Route path="/learning" element={<AIView isConnected={!!device?.isConnected} />} />
          <Route path="/classroom" element={<ClassroomView isConnected={!!device?.isConnected} />} />
          <Route path="/discover" element={<DiscoverView isConnected={!!device?.isConnected} />} />
          <Route path="/community" element={<CommunityView />} />
          <Route path="/profile" element={<ProfileView />} />
        </Routes>
      </main>

      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
};

export default function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}