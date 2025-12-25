
export enum AppTab {
  DEVICE = 'DEVICE',
  LEARNING = 'LEARNING',
  CLASSROOM = 'CLASSROOM',
  DISCOVER = 'DISCOVER',
  COMMUNITY = 'COMMUNITY',
  PROFILE = 'PROFILE'
}

export interface GlassDevice {
  id: string;
  name: string;
  macAddress: string;
  batteryLevel: number;
  isConnected: boolean;
  lensOpacity: number; // 0-100
  isEyeProtectionOn: boolean;
  isAiAssistantOn: boolean; // New: Master switch for AI
  isMicOn: boolean;         // New: Remote mic control
  isGesturePhotoOn: boolean; // New: Gesture photo control
  volume: number;
  
  // New: Health Data
  todayWearTime: number; // in minutes
  postureScore: number;  // 0-100 score for sitting posture
  cervicalHealth: number; // New: 0-100 score for cervical spine health
  fatigueLevel: 'LOW' | 'MODERATE' | 'HIGH';
}

export interface HomeworkResult {
  id: string;
  questionImgUrl: string;
  answer: string;
  analysis: string;
  subject: string;
  timestamp: number;
}

export enum ConnectionStatus {
  DISCONNECTED = 'disconnected',
  SCANNING = 'scanning',
  CONNECTING = 'connecting',
  CONNECTED = 'connected'
}

// --- New Types for AI Learning Module ---

export enum Subject {
  MATH = '数学',
  ENGLISH = '英语',
  PHYSICS = '物理',
  CHEMISTRY = '化学',
  CHINESE = '语文'
}

export interface QuestionRecord {
  id: string;
  subject: Subject;
  title: string; // Auto-generated brief title
  imageUrl: string;
  aiSummary: string;
  similarQuestions: string[]; // List of similar problem types suggested by AI
  timestamp: string;
}

export interface SpeakingLog {
  date: string;
  duration: number; // minutes
  score: number;
}

export enum RecitationMode {
  PHOTO = 'PHOTO',
  KEYWORDS = 'KEYWORDS',
  NORMAL = 'NORMAL'
}
