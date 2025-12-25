
import React, { useState, useEffect } from 'react';
import { 
  Bluetooth, 
  Wifi, 
  Sun, 
  Eye, 
  Camera, 
  Mic, 
  MicOff,
  Loader2,
  Volume2,
  Cloud,
  CloudUpload,
  CloudDownload,
  Sparkles,
  MapPin,
  Contact,
  BellRing,
  Activity,
  Zap,
  Clock,
  Heart,
  BookOpen,
  Focus,
  Coffee,
  Navigation,
  Hand
} from 'lucide-react';
import { GlassDevice, ConnectionStatus } from '../types';
import { MOCK_DEVICES } from '../constants';

interface DeviceViewProps {
  device: GlassDevice | null;
  onDeviceUpdate: (device: GlassDevice | null) => void;
}

const DeviceView: React.FC<DeviceViewProps> = ({ device, onDeviceUpdate }) => {
  const [status, setStatus] = useState<ConnectionStatus>(
    device ? ConnectionStatus.CONNECTED : ConnectionStatus.DISCONNECTED
  );
  const [scannedDevices, setScannedDevices] = useState<GlassDevice[]>([]);
  const [isFinding, setIsFinding] = useState(false);

  const startScan = () => {
    setStatus(ConnectionStatus.SCANNING);
    setTimeout(() => {
      setScannedDevices(MOCK_DEVICES);
    }, 1500);
  };

  const connectToDevice = (targetDevice: GlassDevice) => {
    setStatus(ConnectionStatus.CONNECTING);
    setTimeout(() => {
      const connected = { ...targetDevice, isConnected: true };
      onDeviceUpdate(connected);
      setStatus(ConnectionStatus.CONNECTED);
    }, 1500);
  };

  const disconnect = () => {
    setStatus(ConnectionStatus.DISCONNECTED);
    onDeviceUpdate(null);
    setScannedDevices([]);
  };

  const updateSetting = (key: keyof GlassDevice, value: any) => {
    if (!device) return;
    onDeviceUpdate({ ...device, [key]: value });
  };

  const requestRemoteCam = async () => {
    try {
        await navigator.mediaDevices.getUserMedia({ video: true });
        alert("已获取相机权限。等待眼镜传输画面...");
    } catch (e) {
        alert("权限被拒绝。无法访问相机功能。");
    }
  };

  const handleFindGlasses = () => {
    if (isFinding) return;
    setIsFinding(true);
    setTimeout(() => {
        alert("眼镜正在播放铃声...");
        setIsFinding(false);
    }, 1000);
  };

  const handleSync = (direction: 'up' | 'down') => {
      alert(direction === 'up' ? "正在将眼镜数据同步至云端..." : "正在将云端配置同步至眼镜...");
  };

  // --- Render Helpers ---

  // Shortcut Button Component
  const ShortcutBtn = ({ icon: Icon, label, colorClass, onClick }: any) => (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center p-3 bg-white rounded-2xl shadow-sm border border-gray-100 min-w-[4.5rem] active:scale-95 transition-all"
    >
      <div className={`p-2 rounded-full mb-1 ${colorClass}`}>
        <Icon size={20} />
      </div>
      <span className="text-[10px] font-semibold text-gray-700">{label}</span>
    </button>
  );

  // Toggle Card Component
  const ToggleCard = ({ icon: Icon, label, subLabel, isOn, onToggle, activeColor, activeIconColor }: any) => (
    <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex flex-col justify-between h-28 relative overflow-hidden">
        <div className="flex justify-between items-start z-10">
            <div className={`p-2 rounded-full transition-colors ${isOn ? activeIconColor : 'bg-gray-100 text-gray-400'}`}>
               <Icon size={20} />
            </div>
            <div 
              className={`cursor-pointer relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${isOn ? activeColor : 'bg-gray-200'}`} 
              onClick={(e) => { e.stopPropagation(); onToggle(); }}
            >
               <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition ${isOn ? 'translate-x-5' : 'translate-x-1'}`} />
            </div>
        </div>
        <div className="z-10 mt-2">
            <span className="text-sm font-semibold text-gray-800 block">{label}</span>
            <p className="text-[10px] text-gray-400">{subLabel}</p>
        </div>
    </div>
  );

  // --- Disconnected View ---
  if (status === ConnectionStatus.DISCONNECTED || status === ConnectionStatus.SCANNING) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8 animate-fade-in">
        <div className="relative group">
            <div className="absolute inset-0 bg-blue-400 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            <div className="relative bg-white p-8 rounded-full shadow-xl">
                <Bluetooth size={64} className={`text-blue-500 ${status === ConnectionStatus.SCANNING ? 'animate-pulse' : ''}`} />
            </div>
        </div>
        <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-gray-800">连接眼镜</h2>
            <p className="text-gray-500 text-sm">请确保您的 AI 智教眼镜已开启并在附近。</p>
        </div>
        {status === ConnectionStatus.DISCONNECTED ? (
            <button 
                onClick={startScan}
                className="w-full max-w-xs bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-2xl shadow-lg transition-all active:scale-95"
            >
                扫描设备
            </button>
        ) : (
            <div className="w-full max-w-xs space-y-3">
                 <div className="flex items-center justify-center space-x-2 text-blue-600 pb-4">
                    <Loader2 className="animate-spin" size={20} />
                    <span>扫描中...</span>
                 </div>
                 {scannedDevices.map(d => (
                     <button
                        key={d.id}
                        onClick={() => connectToDevice(d)}
                        className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:bg-blue-50 transition-colors"
                     >
                         <div className="flex items-center space-x-3">
                             <div className="bg-gray-100 p-2 rounded-lg"><Wifi size={18} className="text-gray-600"/></div>
                             <div className="text-left">
                                 <div className="font-semibold text-gray-900">{d.name}</div>
                                 <div className="text-xs text-gray-500">{d.macAddress}</div>
                             </div>
                         </div>
                         <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold">连接</div>
                     </button>
                 ))}
            </div>
        )}
      </div>
    );
  }

  if (status === ConnectionStatus.CONNECTING) {
      return (
          <div className="flex flex-col items-center justify-center min-h-[70vh]">
              <Loader2 size={48} className="text-blue-500 animate-spin mb-4" />
              <p className="text-gray-500">正在配对设备...</p>
          </div>
      )
  }

  // --- CONNECTED View ---
  return (
    <div className="space-y-6 animate-fade-in-up pb-8">
      {/* 1. Status Card */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-6 text-white shadow-lg shadow-blue-200 relative overflow-hidden">
        <div className="flex justify-between items-start mb-4 relative z-10">
            <div>
                <h2 className="text-lg font-semibold opacity-90">已连接</h2>
                <h3 className="text-2xl font-bold">{device?.name}</h3>
            </div>
            <div onClick={disconnect} className="bg-white/10 p-2 rounded-full backdrop-blur-sm cursor-pointer hover:bg-white/20">
                <Bluetooth size={20} className="text-white" />
            </div>
        </div>
        <div className="flex items-center space-x-6 relative z-10">
             <div className="flex items-center gap-2">
                <div className="p-1.5 bg-green-400 rounded-full bg-opacity-80">
                    <Zap size={14} fill="currentColor" />
                </div>
                <span className="font-bold text-xl">{device?.batteryLevel}%</span>
             </div>
             <div className="h-4 w-px bg-white/30"></div>
             <div className="flex items-center gap-2 text-sm opacity-90">
                <span>Mac: {device?.macAddress.slice(-5)}</span>
             </div>
        </div>
      </div>

      {/* 2. Shortcuts Row (New) */}
      <div>
        <h3 className="text-sm font-bold text-gray-500 ml-2 mb-2 uppercase tracking-wider">快捷指令</h3>
        <div className="flex space-x-3 overflow-x-auto pb-2 no-scrollbar px-1">
           <ShortcutBtn 
                icon={Focus} 
                label="专注模式" 
                colorClass="bg-purple-100 text-purple-600" 
                onClick={() => alert('专注模式已开启：屏蔽通知')} 
           />
           <ShortcutBtn 
                icon={BookOpen} 
                label="朗读课文" 
                colorClass="bg-orange-100 text-orange-600" 
                onClick={() => alert('开始朗读当前页面')} 
           />
           <ShortcutBtn 
                icon={Navigation} 
                label="AR 导航" 
                colorClass="bg-blue-100 text-blue-600" 
                onClick={() => alert('AR 导航已启动')} 
           />
           <ShortcutBtn 
                icon={Coffee} 
                label="休息提醒" 
                colorClass="bg-green-100 text-green-600" 
                onClick={() => alert('已设置 20 分钟休息提醒')} 
           />
        </div>
      </div>

      {/* 3. Health Monitoring (UPDATED with Cervical) */}
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
         <div className="flex items-center justify-between mb-4">
             <div className="flex items-center gap-2">
                 <div className="bg-pink-100 p-2 rounded-full text-pink-600">
                     <Heart size={18} />
                 </div>
                 <h3 className="font-bold text-gray-800">健康检测</h3>
             </div>
             <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full border border-green-100 font-medium">状态良好</span>
         </div>
         
         <div className="grid grid-cols-2 gap-3">
             <div className="bg-gray-50 rounded-2xl p-3 text-center">
                 <div className="flex justify-center mb-1 text-gray-400"><Clock size={16}/></div>
                 <div className="text-xl font-bold text-gray-900">{Math.floor((device?.todayWearTime || 0) / 60)}h {(device?.todayWearTime || 0) % 60}m</div>
                 <div className="text-[10px] text-gray-400">今日佩戴</div>
             </div>
             <div className="bg-gray-50 rounded-2xl p-3 text-center">
                 <div className="flex justify-center mb-1 text-gray-400"><Activity size={16}/></div>
                 <div className="text-xl font-bold text-gray-900">{device?.postureScore}</div>
                 <div className="text-[10px] text-gray-400">坐姿评分</div>
             </div>
              <div className="bg-gray-50 rounded-2xl p-3 text-center">
                 <div className="flex justify-center mb-1 text-gray-400"><Eye size={16}/></div>
                 <div className="text-xl font-bold text-gray-900">低</div>
                 <div className="text-[10px] text-gray-400">视疲劳度</div>
             </div>
             {/* New Cervical Spine Monitoring */}
             <div className="bg-gray-50 rounded-2xl p-3 text-center">
                 <div className="flex justify-center mb-1 text-gray-400"><Activity size={16} className="text-orange-400"/></div>
                 <div className="text-xl font-bold text-gray-900">{device?.cervicalHealth}</div>
                 <div className="text-[10px] text-gray-400">颈椎监测</div>
             </div>
         </div>
      </div>

      {/* 4. Controls Grid (Bento Style) - Updated with Gesture Photo */}
      <div>
         <h3 className="text-sm font-bold text-gray-500 ml-2 mb-3 uppercase tracking-wider">设备控制</h3>
         
         <div className="grid grid-cols-2 gap-3">
             {/* Master AI Toggle */}
             <ToggleCard 
                icon={Sparkles}
                label="AI 助手"
                subLabel="语音唤醒 & 识别"
                isOn={device?.isAiAssistantOn}
                onToggle={() => updateSetting('isAiAssistantOn', !device?.isAiAssistantOn)}
                activeColor="bg-purple-500"
                activeIconColor="bg-purple-100 text-purple-600"
             />

             {/* Eye Protection */}
             <ToggleCard 
                icon={Eye}
                label="护眼模式"
                subLabel="蓝光过滤开启"
                isOn={device?.isEyeProtectionOn}
                onToggle={() => updateSetting('isEyeProtectionOn', !device?.isEyeProtectionOn)}
                activeColor="bg-green-500"
                activeIconColor="bg-green-100 text-green-600"
             />

             {/* Mic Control */}
             <ToggleCard 
                icon={device?.isMicOn ? Mic : MicOff}
                label="远程麦克风"
                subLabel={device?.isMicOn ? "收音中" : "已静音"}
                isOn={device?.isMicOn}
                onToggle={() => updateSetting('isMicOn', !device?.isMicOn)}
                activeColor="bg-indigo-500"
                activeIconColor="bg-indigo-100 text-indigo-600"
             />

             {/* Gesture Photo (NEW) */}
             <ToggleCard 
                icon={Hand}
                label="手势拍照"
                subLabel="比“耶”自动拍照"
                isOn={device?.isGesturePhotoOn}
                onToggle={() => updateSetting('isGesturePhotoOn', !device?.isGesturePhotoOn)}
                activeColor="bg-pink-500"
                activeIconColor="bg-pink-100 text-pink-600"
             />
         </div>

         {/* Volume Slider (Custom Card) - Moved down or kept separate */}
         <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex flex-col justify-between h-28 mt-3">
             <div className="flex justify-between items-start">
                 <div className="p-2 rounded-full bg-orange-100 text-orange-600">
                    <Volume2 size={20} />
                 </div>
             </div>
             <div>
                 <span className="text-sm font-semibold text-gray-800">系统音量</span>
                 <div className="flex items-center gap-2 mt-2">
                    <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={device?.volume}
                        onChange={(e) => updateSetting('volume', parseInt(e.target.value))}
                        className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
                    />
                 </div>
             </div>
         </div>
         
         {/* Lens Opacity (Full Width) */}
         <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mt-3 flex items-center gap-4">
             <Sun size={24} className="text-orange-500 shrink-0" />
             <div className="flex-1">
                 <div className="flex justify-between mb-1">
                     <span className="text-xs font-bold text-gray-500">变色镜片浓度</span>
                     <span className="text-xs font-bold text-gray-900">{device?.lensOpacity}%</span>
                 </div>
                 <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={device?.lensOpacity || 0}
                    onChange={(e) => updateSetting('lensOpacity', parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
             </div>
         </div>
      </div>

      {/* 5. Tools & Cloud */}
      <div>
         <h3 className="text-sm font-bold text-gray-500 ml-2 mb-3 uppercase tracking-wider">云端与工具</h3>
         
         <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-3">
             <div className="flex items-center gap-2 mb-3">
                 <Cloud size={18} className="text-sky-500" />
                 <span className="font-bold text-gray-800 text-sm">云端同步</span>
             </div>
             <div className="flex gap-3">
                 <button 
                    onClick={() => handleSync('up')}
                    className="flex-1 bg-sky-50 py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-sky-700 active:scale-95 transition-transform"
                 >
                     <CloudUpload size={16} /> 上传数据
                 </button>
                 <button 
                    onClick={() => handleSync('down')}
                    className="flex-1 bg-indigo-50 py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-indigo-700 active:scale-95 transition-transform"
                 >
                     <CloudDownload size={16} /> 下载配置
                 </button>
             </div>
         </div>

         <div className="grid grid-cols-3 gap-3">
             <button className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 active:scale-95 transition-all">
                  <div className="p-2 bg-emerald-100 rounded-full text-emerald-600"><Contact size={20}/></div>
                  <span className="text-xs font-medium text-gray-700">通讯录</span>
             </button>
             <button onClick={requestRemoteCam} className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 active:scale-95 transition-all">
                  <div className="p-2 bg-pink-100 rounded-full text-pink-600"><Camera size={20}/></div>
                  <span className="text-xs font-medium text-gray-700">远程镜头</span>
             </button>
             <button onClick={handleFindGlasses} className={`bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 active:scale-95 transition-all ${isFinding ? 'ring-2 ring-yellow-400' : ''}`}>
                  <div className="p-2 bg-yellow-100 rounded-full text-yellow-600"><MapPin size={20}/></div>
                  <span className="text-xs font-medium text-gray-700">{isFinding ? '播放中' : '查找'}</span>
             </button>
         </div>
      </div>
    </div>
  );
};

export default DeviceView;
