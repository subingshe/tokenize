export interface Model {
  id: string;
  name: string;
  provider: string;
  contextWindow: string;
  categories: string[];
  isVision: boolean;
}

export const MODELS: Model[] = [
  // 常见模型
  { id: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash', provider: 'Google', contextWindow: '1M', categories: ['常见模型', '国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro', provider: 'Google', contextWindow: '2M', categories: ['常见模型', '国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'gpt-4o', name: 'GPT-4o', provider: 'OpenAI', contextWindow: '128k', categories: ['常见模型', '国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', provider: 'OpenAI', contextWindow: '128k', categories: ['常见模型', '国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'o3', name: 'o3', provider: 'OpenAI', contextWindow: '200k', categories: ['常见模型', '国际模型', '文本模型'], isVision: false },
  { id: 'claude-3.7-sonnet', name: 'Claude 3.7 Sonnet', provider: 'Anthropic', contextWindow: '200k', categories: ['常见模型', '国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'claude-3.5-sonnet', name: 'Claude 3.5 Sonnet', provider: 'Anthropic', contextWindow: '200k', categories: ['常见模型', '国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'claude-3-opus', name: 'Claude 3 Opus', provider: 'Anthropic', contextWindow: '200k', categories: ['常见模型', '国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'glm-4', name: 'GLM-4', provider: '智谱 AI', contextWindow: '128k', categories: ['常见模型', '国内模型', '文本模型'], isVision: false },
  { id: 'glm-4v', name: 'GLM-4V', provider: '智谱 AI', contextWindow: '128k', categories: ['常见模型', '国内模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'qwen-max', name: 'Qwen-Max', provider: '阿里云', contextWindow: '128k', categories: ['常见模型', '国内模型', '文本模型'], isVision: false },
  { id: 'qwen-vl-max', name: 'Qwen-VL-Max', provider: '阿里云', contextWindow: '128k', categories: ['常见模型', '国内模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'deepseek-v3', name: 'DeepSeek-V3', provider: '深度求索', contextWindow: '128k', categories: ['常见模型', '国内模型', '文本模型'], isVision: false },
  { id: 'deepseek-r1', name: 'DeepSeek-R1', provider: '深度求索', contextWindow: '128k', categories: ['常见模型', '国内模型', '文本模型'], isVision: false },
  { id: 'llama-3.3-70b', name: 'Llama 3.3 70B', provider: 'Meta', contextWindow: '128k', categories: ['常见模型', '国际模型', '文本模型'], isVision: false },
  { id: 'llama-3.1-405b', name: 'Llama 3.1 405B', provider: 'Meta', contextWindow: '128k', categories: ['常见模型', '国际模型', '文本模型'], isVision: false },
  { id: 'mistral-large', name: 'Mistral Large', provider: 'Mistral AI', contextWindow: '128k', categories: ['常见模型', '国际模型', '文本模型'], isVision: false },
  { id: 'minimax-text-01', name: 'MiniMax-Text-01', provider: 'MiniMax', contextWindow: '128k', categories: ['常见模型', '国内模型', '文本模型'], isVision: false },
  { id: 'minimax-vl-01', name: 'MiniMax-VL-01', provider: 'MiniMax', contextWindow: '128k', categories: ['常见模型', '国内模型', '多模态模型', '视觉模型'], isVision: true },

  // 国际模型扩展
  { id: 'gpt-4o-mini', name: 'GPT-4o mini', provider: 'OpenAI', contextWindow: '128k', categories: ['国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'o1', name: 'o1', provider: 'OpenAI', contextWindow: '128k', categories: ['国际模型', '文本模型'], isVision: false },
  { id: 'claude-3-haiku', name: 'Claude 3 Haiku', provider: 'Anthropic', contextWindow: '200k', categories: ['国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'llama-3.2-vision', name: 'Llama 3.2 Vision', provider: 'Meta', contextWindow: '128k', categories: ['国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'llama-3.2-11b-vision', name: 'Llama 3.2 11B Vision', provider: 'Meta', contextWindow: '128k', categories: ['国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'pixtral-large', name: 'Pixtral Large', provider: 'Mistral AI', contextWindow: '128k', categories: ['国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'pixtral-12b', name: 'Pixtral 12B', provider: 'Mistral AI', contextWindow: '128k', categories: ['国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'grok-2-vision', name: 'Grok-2 Vision', provider: 'xAI', contextWindow: '128k', categories: ['国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'grok-2', name: 'Grok-2', provider: 'xAI', contextWindow: '128k', categories: ['国际模型', '文本模型'], isVision: false },
  { id: 'command-r-plus', name: 'Command R+', provider: 'Cohere', contextWindow: '128k', categories: ['国际模型', '文本模型'], isVision: false },
  { id: 'phi-4', name: 'Phi-4', provider: 'Microsoft', contextWindow: '128k', categories: ['国际模型', '文本模型'], isVision: false },
  { id: 'phi-3.5-vision', name: 'Phi-3.5 Vision', provider: 'Microsoft', contextWindow: '128k', categories: ['国际模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'gemma-3-27b', name: 'Gemma 3 27B', provider: 'Google', contextWindow: '128k', categories: ['国际模型', '文本模型'], isVision: false },
  { id: 'gemini-1.5-flash', name: 'Gemini 1.5 Flash', provider: 'Google', contextWindow: '1M', categories: ['国际模型', '多模态模型', '视觉模型'], isVision: true },

  // 国内模型扩展
  { id: 'glm-4-long', name: 'GLM-4-Long', provider: '智谱 AI', contextWindow: '1M', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'glm-4v-plus', name: 'GLM-4V Plus', provider: '智谱 AI', contextWindow: '128k', categories: ['国内模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'qwen-long', name: 'Qwen-Long', provider: '阿里云', contextWindow: '1M', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'qwen-vl-plus', name: 'Qwen-VL-Plus', provider: '阿里云', contextWindow: '128k', categories: ['国内模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'qwq-32b', name: 'QwQ-32B', provider: '阿里云', contextWindow: '128k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'deepseek-vl2', name: 'DeepSeek-VL2', provider: '深度求索', contextWindow: '128k', categories: ['国内模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'ernie-4.0', name: 'ERNIE 4.0', provider: '百度', contextWindow: '128k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'ernie-4.0-turbo', name: 'ERNIE 4.0 Turbo', provider: '百度', contextWindow: '128k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'ernie-vision', name: 'ERNIE Vision', provider: '百度', contextWindow: '128k', categories: ['国内模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'doubao-pro-32k', name: 'Doubao-pro-32k', provider: '字节跳动', contextWindow: '32k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'doubao-vision-pro', name: 'Doubao-vision-pro', provider: '字节跳动', contextWindow: '128k', categories: ['国内模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'hunyuan-pro', name: 'Hunyuan-pro', provider: '腾讯', contextWindow: '128k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'hunyuan-vision', name: 'Hunyuan-vision', provider: '腾讯', contextWindow: '128k', categories: ['国内模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'hunyuan-turbo', name: 'Hunyuan-turbo', provider: '腾讯', contextWindow: '128k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'moonshot-v1-128k', name: 'Moonshot-v1-128k', provider: '月之暗面', contextWindow: '128k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'moonshot-v1-32k', name: 'Moonshot-v1-32k', provider: '月之暗面', contextWindow: '32k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'step-2', name: 'Step-2', provider: '阶跃星辰', contextWindow: '128k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'step-1v', name: 'Step-1V', provider: '阶跃星辰', contextWindow: '128k', categories: ['国内模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'step-1v-32k', name: 'Step-1V-32k', provider: '阶跃星辰', contextWindow: '32k', categories: ['国内模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'yi-large', name: 'Yi-Large', provider: '零一万物', contextWindow: '128k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'yi-vision', name: 'Yi-Vision', provider: '零一万物', contextWindow: '128k', categories: ['国内模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'sensechat-5', name: 'SenseChat-5', provider: '商汤', contextWindow: '128k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'sensechat-vision', name: 'SenseChat-Vision', provider: '商汤', contextWindow: '128k', categories: ['国内模型', '多模态模型', '视觉模型'], isVision: true },
  { id: 'spark-max', name: 'Spark Max', provider: '科大讯飞', contextWindow: '128k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'spark-pro', name: 'Spark Pro', provider: '科大讯飞', contextWindow: '128k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'spark-lite', name: 'Spark Lite', provider: '科大讯飞', contextWindow: '128k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: 'skywork-o1', name: 'Skywork-o1', provider: '昆仑万维', contextWindow: '128k', categories: ['国内模型', '文本模型'], isVision: false },
  { id: '360gpt2-pro', name: '360GPT2 Pro', provider: '360', contextWindow: '128k', categories: ['国内模型', '文本模型'], isVision: false },
];

export const CATEGORIES = ['全部模型', '常见模型', '国际模型', '国内模型', '多模态模型', '文本模型', '视觉模型'];
