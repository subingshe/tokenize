/**
 * 简化的分词逻辑，用于前端演示 Token 拆分效果
 */

export interface TokenSegment {
  text: string;
  colorIndex: number;
}

export const tokenizeText = (text: string, modelId: string): TokenSegment[] => {
  if (!text) return [];

  const segments: TokenSegment[] = [];
  let colorIndex = 0;

  // 简单的正则拆分：中文按字/词，英文按单词，数字/符号独立
  // 注意：这只是为了视觉展示，真实 Tokenizer 远比这复杂
  const regex = /[\u4e00-\u9fa5]|[a-zA-Z]+|[0-9]+|[^\u4e00-\u9fa5a-zA-Z0-9\s]|\s+/g;
  let match;

  while ((match = regex.exec(text)) !== null) {
    segments.push({
      text: match[0],
      colorIndex: colorIndex % 5, // 循环使用 5 种颜色
    });
    colorIndex++;
  }

  return segments;
};

/**
 * 预估 Token 数量
 */
export const estimateTokens = (text: string, modelId: string): number => {
  if (!text) return 0;

  // 粗略估算规则：
  // 中文：平均 1 字符 = 0.6 - 1.5 Token (这里取 1.2)
  // 英文：平均 1 单词 = 1.3 Token
  // 总计：这里简单地按字符数 * 1.5 左右作为安全预估，或者更细化一点
  
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    const charCode = text.charCodeAt(i);
    if (charCode >= 0x4e00 && charCode <= 0x9fa5) {
      count += 1.5; // 中文
    } else if (/\s/.test(text[i])) {
      count += 0.5; // 空格
    } else {
      count += 0.8; // 英文字符/符号
    }
  }

  // 根据不同模型微调系数（模拟）
  if (modelId.includes('gpt-4o')) count *= 0.8; // 压缩率高
  if (modelId.includes('deepseek')) count *= 0.85;
  if (modelId.includes('gemini')) count *= 0.9;
  
  return Math.ceil(count);
};

/**
 * 预估图片 Token
 * 不同模型的计费规则不同，这里采用典型的计算方式
 */
export const estimateImageTokens = (modelId: string, isVisionSupported: boolean): number | string => {
  if (!isVisionSupported) return '该模型不支持图片输入';

  // 典型规则（如 GPT-4o）：
  // 固定基础：85 Token
  // 详细模式（按分辨率）：通常 1024x1024 切片，每个切片 170 Token
  // 这里简化为一个固定值 1105 (高分辨率典型值) 或 85 (低分辨率)
  
  if (modelId.includes('gpt-4o') || modelId.includes('claude-3')) {
    return 1105;
  }
  
  if (modelId.includes('gemini')) {
    return 258; // Gemini 典型的视觉输入消耗
  }

  return 800; // 默认值
};

/**
 * 预估输出 Token
 */
export const estimateOutputTokens = (inputTokens: number): number => {
  if (inputTokens === 0) return 0;
  // 模拟输出通常是输入的一定比例。为了演示真实感，加入 0.8 到 1.2 的随机系数
  const randomFactor = 0.8 + Math.random() * 0.4;
  // 设定基础输出长度，根据输入量动态调整
  const baseOutput = Math.ceil(inputTokens * randomFactor);
  // 对于极短输入，给一个合理的最小对话长度预估
  return Math.max(Math.min(baseOutput, 4096), 50 + Math.floor(Math.random() * 50));
};
