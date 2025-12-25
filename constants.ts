
import { GlassDevice } from './types';

export const APP_COLORS = {
  primary: '#2196F3',
  secondary: '#E3F2FD',
  accent: '#FF9800',
  success: '#34C759',
  text: '#1C1C1E',
  background: '#F2F2F7',
};

export const MOCK_DEVICES: GlassDevice[] = [
  {
    id: '1',
    name: 'AI 智教眼镜 Pro',
    macAddress: 'AA:BB:CC:DD:EE:01',
    batteryLevel: 85,
    isConnected: false,
    lensOpacity: 0,
    isEyeProtectionOn: false,
    isAiAssistantOn: true,
    isMicOn: true,
    isGesturePhotoOn: true,
    volume: 50,
    todayWearTime: 245, // minutes
    postureScore: 92,
    cervicalHealth: 88,
    fatigueLevel: 'LOW'
  },
  {
    id: '2',
    name: 'AI 智教眼镜 Lite',
    macAddress: 'AA:BB:CC:DD:EE:02',
    batteryLevel: 32,
    isConnected: false,
    lensOpacity: 10,
    isEyeProtectionOn: true,
    isAiAssistantOn: false,
    isMicOn: true,
    isGesturePhotoOn: false,
    volume: 60,
    todayWearTime: 120,
    postureScore: 75,
    cervicalHealth: 95,
    fatigueLevel: 'MODERATE'
  }
];

export const MOCK_HISTORY = [
  { id: 1, title: '微积分习题 #4', date: '2 小时前', subject: '数学', score: 'A' },
  { id: 2, title: '物理：速度与加速度', date: '昨天', subject: '物理', score: 'B+' },
  { id: 3, title: '英语作文：莎士比亚', date: '2 天前', subject: '英语', score: 'A-' },
];
