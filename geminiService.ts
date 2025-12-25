import { GoogleGenAI } from "@google/genai";

// Initialize the API client
// Note: In a production app, handle the missing API key more gracefully.
const apiKey = process.env.API_KEY || '';
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const analyzeHomeworkImage = async (base64Image: string): Promise<string> => {
  if (!ai) return "错误：缺少 API 密钥。请配置环境变量。";

  try {
    const model = 'gemini-2.5-flash-image';
    const prompt = `
      你是一位专业的学生 AI 辅导老师。
      请分析这张作业图片。
      1. 识别科目（数学、物理、化学等）。
      2. 一步步解决问题。
      3. 提供清晰、简洁的讲解，适合学生理解。
      请使用简体中文回答，排版整洁。
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg', // Assuming JPEG for simplicity
              data: base64Image
            }
          },
          { text: prompt }
        ]
      }
    });

    return response.text || "无法分析该图片。";
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    return "图片分析失败，请重试。";
  }
};

export const getSimilarProblems = async (questionContext: string): Promise<string> => {
  if (!ai) return "AI 服务不可用。";
  
  try {
    const model = 'gemini-3-flash-preview';
    const prompt = `
      针对以下题目或知识点："${questionContext}"
      1. 用一句话总结该题目的考察重点。
      2. 列举 2 个同类型的变式题目（仅题目，无需解答）。
      请以 JSON 格式返回，包含 summary (字符串) 和 problems (字符串数组) 字段。
      如果无法 JSON 化，请直接用文本列出。
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt
    });
    return response.text || "无法生成相似题型。";
  } catch (error) {
    return "生成失败。";
  }
};

export const translateText = async (text: string, targetLang: string): Promise<string> => {
  if (!ai) return "错误：缺少 API 密钥。";

  try {
    const model = 'gemini-3-flash-preview';
    const prompt = `将以下文本翻译成${targetLang}。仅提供翻译结果。文本："${text}"`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt
    });

    return response.text || "翻译失败。";
  } catch (error) {
    console.error("Gemini Translation Error:", error);
    return "翻译过程中发生错误。";
  }
};

export const getAIResponse = async (query: string): Promise<string> => {
    if (!ai) return "AI 助手不可用（缺少密钥）。";

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: query,
            config: {
                systemInstruction: "你是一个内置于 AI 智能眼镜中的乐于助人的助手。请用简体中文回答。"
            }
        });
        return response.text || "无响应。";
    } catch (e) {
        return "抱歉，连接暂时出现问题。";
    }
}