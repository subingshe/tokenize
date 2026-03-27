# 需求文档

## 1. 应用概述

- **应用名称**：Tokenize
- **应用描述**：一款用于预估文本与图片在不同大模型上 Token 消耗的工具类应用，支持多模型分类筛选与搜索，覆盖国内外主流大模型，帮助用户快速了解输入/输出的 Token 用量分布。

---

## 2. 页面结构与核心功能

### 2.1 页面总览

```
Tokenize
├── 主工具页（唯一页面）
│   ├── 输入区（Tab 切换）
│   │   ├── 文本输入 Tab
│   │   └── 图片上传 Tab
│   ├── 模型选择区
│   │   ├── 分类筛选
│   │   └── 搜索框
│   ├── Token 统计结果区
│   └── 温馨提示区
```

### 2.2 主工具页

#### 2.2.1 输入区（Tab 切换）

**文本输入 Tab**
- 提供多行文本输入框，支持用户粘贴或手动输入任意文本内容
- 实时显示当前输入字符数
- 支持清空操作

**图片上传 Tab**
- 支持点击上传或拖拽上传图片（支持格式：JPG、PNG、WEBP、GIF）
- 上传后展示图片缩略图预览
- 支持删除已上传图片并重新上传
- 单次最多上传 1 张图片

#### 2.2.2 模型选择区

**分类标签**

| 分类名称 | 说明 |
|---|---|
| 常见模型 | 综合常用的主流模型 |
| 国际模型 | 海外厂商发布的主流模型 |
| 国内模型 | 国内厂商发布的主流模型 |
| 多模态模型 | 同时支持文本与图片输入的模型 |
| 文本模型 | 仅支持文本输入的模型 |
| 视觉模型 | 以图像理解为主的模型 |

- 默认选中「常见模型」分类
- 点击分类标签切换对应模型列表
- 每个分类下以卡片或列表形式展示模型，支持单选

**搜索功能**
- 提供搜索框，支持按模型名称关键词实时过滤模型列表
- 搜索结果跨所有分类展示，不受当前分类限制
- 无匹配结果时展示「未找到相关模型」提示

**模型列表**

常见模型（默认分类，至少包含）：
- Gemini 系列（如 Gemini 2.0 Flash、Gemini 1.5 Pro 等）
- GPT 系列（如 GPT-4o、GPT-4 Turbo、o3 等）
- Claude 系列（如 Claude 3.7 Sonnet、Claude 3.5 Sonnet、Claude 3 Opus 等）
- GLM 系列（如 GLM-4、GLM-4V 等）
- Qwen 系列（如 Qwen-Max、Qwen-Long、Qwen-VL 等）
- DeepSeek 系列（如 DeepSeek-V3、DeepSeek-R1 等）
- Llama 系列（如 Llama 3.3 70B、Llama 3.1 405B 等）
- Mistral 系列（如 Mistral Large、Mistral Small 等）
- MiniMax 系列（如 MiniMax-Text-01、MiniMax-VL-01 等）

国际模型（额外包含，覆盖海外主流）：
- Gemini 系列（Google）：Gemini 2.0 Flash、Gemini 1.5 Pro、Gemini 1.5 Flash 等
- GPT 系列（OpenAI）：GPT-4o、GPT-4o mini、GPT-4 Turbo、o1、o3 等
- Claude 系列（Anthropic）：Claude 3.7 Sonnet、Claude 3.5 Sonnet、Claude 3 Opus、Claude 3 Haiku 等
- Llama 系列（Meta）：Llama 3.3 70B、Llama 3.1 405B、Llama 3.2 Vision 等
- Mistral 系列（Mistral AI）：Mistral Large、Mistral Small、Pixtral 等
- Grok 系列（xAI）：Grok-2、Grok-2 Vision 等
- Command 系列（Cohere）：Command R+、Command R 等
- Phi 系列（Microsoft）：Phi-4、Phi-3.5 Vision 等
- Gemma 系列（Google DeepMind）：Gemma 3 27B 等

国内模型（额外包含，覆盖国内主流）：
- GLM 系列（智谱 AI）：GLM-4、GLM-4V、GLM-4-Long 等
- Qwen 系列（阿里云）：Qwen-Max、Qwen-Long、Qwen-VL-Max、QwQ-32B 等
- DeepSeek 系列（深度求索）：DeepSeek-V3、DeepSeek-R1、DeepSeek-VL2 等
- 百度文心一言系列（百度）：ERNIE 4.0、ERNIE 4.0 Turbo、ERNIE Speed 等
- 豆包 Seed 系列（字节跳动）：Doubao-pro-32k、Doubao-vision-pro 等
- 腾讯大模型系列（腾讯）：Hunyuan-pro、Hunyuan-vision、Hunyuan-turbo 等
- Kimi 系列（月之暗面）：Moonshot-v1-128k、Moonshot-v1-32k 等
- MiniMax 系列（MiniMax）：MiniMax-Text-01、MiniMax-VL-01 等
- 阶跃星辰 Step 系列（阶跃星辰）：Step-2、Step-1V 等
- 零一万物系列（零一万物）：Yi-Large、Yi-Vision 等
- 商汤日日新系列（商汤）：SenseChat-5、SenseChat-Vision 等
- 讯飞星火系列（科大讯飞）：Spark Max、Spark Pro、Spark Lite 等
- 360 智脑系列（360）：360GPT2 Pro 等
- Skywork 系列（昆仑万维）：Skywork-o1 等

每个模型条目展示：模型名称、所属厂商、上下文窗口大小（context window）

#### 2.2.3 Token 统计结果区

用户选择模型并完成输入后，点击「开始预估」按钮触发计算，结果区展示以下内容：

**统计汇总**

| 统计项 | 说明 |
|---|---|
| 总 Token 数 | 输入 Token + 输出 Token 之和 |
| 输入 Token 数 | 文本 Token 数 + 图片 Token 数 |
| 输出 Token 数 | 基于模型默认输出长度的预估值 |
| 文本 Token 数 | 仅文本部分对应的 Token 数 |
| 图片 Token 数 | 仅图片部分对应的 Token 数（无图片时为 0）|

**文本 Token 拆分展示**
- 将输入文本按 Token 边界进行可视化拆分，以高亮色块形式逐段展示每个 Token 对应的文本片段
- 不同 Token 使用交替颜色区分，便于直观理解分词结果

#### 2.2.4 温馨提示区

- 在页面底部或结果区下方固定展示以下文案：
  「结果仅供预估参考，实际消耗可能因具体参数而有所差异」

---

## 3. 业务规则与逻辑

1. **输入与模型均已就绪**：用户完成输入（文本或图片）且已选择模型后，「开始预估」按钮方可点击；否则置灰不可用。
2. **文本 Tab 激活时**：图片 Token 数默认为 0，不参与计算。
3. **图片 Tab 激活时**：若所选模型为纯文本模型，则图片 Token 数显示为「该模型不支持图片输入」，不进行计算。
4. **Token 计算规则**：依据各模型官方公开的 Tokenizer 规则进行预估，不同模型的分词结果可能存在差异。
5. **输出 Token 预估**：输出 Token 数基于模型的典型输出长度进行估算，非精确值，仅供参考。
6. **搜索优先级**：搜索框激活时，分类标签筛选暂时失效，搜索结果跨全量模型展示；清空搜索词后恢复分类筛选状态。
7. **分类归属规则**：同一模型可同时归属多个分类（如 DeepSeek-VL2 同时属于「国内模型」与「多模态模型」）。

---

## 4. 异常与边界情况

| 场景 | 处理方式 |
|---|---|
| 文本输入为空且未上传图片 | 「开始预估」按钮置灰，不可触发计算 |
| 上传图片格式不支持 | 提示「仅支持 JPG、PNG、WEBP、GIF 格式」，阻止上传 |
| 上传图片文件过大（超过 10MB） | 提示「图片大小不得超过 10MB」，阻止上传 |
| 纯文本模型被选中时切换至图片 Tab | 图片 Token 数显示「该模型不支持图片输入」，总 Token 数仅计算文本部分 |
| 搜索无匹配结果 | 展示「未找到相关模型」提示文案 |
| 计算过程中出现异常 | 展示「预估失败，请重试」提示，不展示错误数据 |

---

## 5. 验收标准

1. 文本输入 Tab 与图片上传 Tab 可正常切换，各自状态独立保留。
2. 模型分类标签包含「常见模型」「国际模型」「国内模型」「多模态模型」「文本模型」「视觉模型」，默认展示「常见模型」分类。
3. 常见模型至少包含 Gemini、GPT、Claude、GLM、Qwen、DeepSeek、Llama、Mistral、MiniMax。
4. 国际模型至少包含 Gemini、GPT、Claude、Llama、Mistral、Grok、Command、Phi、Gemma 系列。
5. 国内模型至少包含 GLM、Qwen、DeepSeek、百度文心一言、豆包 Seed、腾讯大模型、Kimi、MiniMax、阶跃星辰 Step、零一万物、商汤日日新、讯飞星火系列。
6. 搜索框可跨分类实时过滤模型，无结果时展示提示文案。
7. 完成输入并选择模型后，点击「开始预估」可正确展示总 Token 数、输入 Token 数（含文本/图片拆分）、输出 Token 数。
8. 文本 Token 拆分结果以高亮色块形式可视化展示，不同 Token 颜色可区分。
9. 纯文本模型在图片 Tab 下正确展示「该模型不支持图片输入」提示。
10. 温馨提示文案「结果仅供预估参考，实际消耗可能因具体参数而有所差异」在页面中持续可见。
11. 各异常场景均有对应提示，不展示错误数据。

---

## 6. 本期不实现功能

- 多图片批量上传与批量 Token 预估
- 历史记录保存与查询
- Token 费用估算（价格换算）
- 模型自定义添加或编辑
- 用户账号体系与登录功能
- 多语言国际化支持
- API 接口对接（当前为本地预估计算）