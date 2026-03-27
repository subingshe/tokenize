import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Calculator, Zap, AlertCircle, Info, RefreshCcw } from 'lucide-react';
import ModelSelector from '@/components/ModelSelector';
import InputSection from '@/components/InputSection';
import ResultSection from '@/components/ResultSection';
import { Model, MODELS } from '@/data/models';
import { estimateTokens, estimateImageTokens, estimateOutputTokens, tokenizeText, TokenSegment } from '@/utils/tokenizer';

const MainPage: React.FC = () => {
  // 状态管理
  const [selectedModel, setSelectedModel] = useState<Model | null>(MODELS[0]);
  const [inputText, setInputText] = useState('');
  const [inputImage, setInputImage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'text' | 'image'>('text');
  const [isCalculating, setIsCalculating] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // 计算结果状态
  const [results, setResults] = useState<{
    totalTokens: number;
    inputTokens: number;
    outputTokens: number;
    textTokens: number;
    imageTokens: number | string;
    tokenSegments: TokenSegment[];
  } | null>(null);

  // 判断是否可以开始预估
  const canEstimate = useMemo(() => {
    const hasInput = inputText.trim().length > 0 || inputImage !== null;
    return selectedModel !== null && hasInput && !isCalculating;
  }, [selectedModel, inputText, inputImage, isCalculating]);

  // 开始计算逻辑
  const handleEstimate = useCallback(async () => {
    if (!canEstimate || !selectedModel) return;

    setIsCalculating(true);
    // 模拟计算过程
    await new Promise((resolve) => setTimeout(resolve, 800));

    const textTokens = estimateTokens(inputText, selectedModel.id);
    const imageTokensResult = activeTab === 'image' 
      ? estimateImageTokens(selectedModel.id, selectedModel.isVision) 
      : 0;
    
    const imageTokensValue = typeof imageTokensResult === 'number' ? imageTokensResult : 0;
    const inputTokensTotal = textTokens + imageTokensValue;
    const outputTokensEst = estimateOutputTokens(inputTokensTotal);
    const totalTokensEst = inputTokensTotal + outputTokensEst;
    const segments = tokenizeText(inputText, selectedModel.id);

    setResults({
      totalTokens: totalTokensEst,
      inputTokens: inputTokensTotal,
      outputTokens: outputTokensEst,
      textTokens: textTokens,
      imageTokens: imageTokensResult,
      tokenSegments: segments,
    });

    setIsCalculating(false);
    setShowResult(true);
  }, [canEstimate, selectedModel, inputText, inputImage, activeTab]);

  // 重置状态
  const handleReset = () => {
    setShowResult(false);
    setResults(null);
  };

  // 当输入或模型改变时，如果当前显示的是结果，可以考虑自动重置或提示重新计算
  // 这里选择在输入改变时保留结果，直到用户再次点击计算

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* 顶部 Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary rounded-lg p-1.5 shadow-sm shadow-primary/20">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold tracking-tight gradient-text">Tokenize</h1>
          </div>
          <div className="hidden md:flex items-center gap-4">
             <Button variant="ghost" size="sm" onClick={() => window.open('https://github.com', '_blank')} className="text-xs">
               关于我们
             </Button>
             <Button 
               variant="outline" 
               size="sm" 
               className="text-xs h-8 px-3 rounded-full"
               onClick={() => alert('感谢您的反馈！')}
             >
               反馈建议
             </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 pt-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* 左侧控制区 (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            <section className="space-y-4">
               <div className="flex items-center gap-2 mb-2">
                  <div className="h-6 w-1 bg-primary rounded-full" />
                  <h2 className="text-lg font-semibold">1. 内容输入</h2>
               </div>
               <InputSection 
                onTextChange={(val) => {
                   setInputText(val);
                   handleReset();
                }}
                onImageChange={(val) => {
                   setInputImage(val);
                   handleReset();
                }}
                onTabChange={(tab) => {
                   setActiveTab(tab);
                   handleReset();
                }}
                textValue={inputText}
                imageValue={inputImage}
                activeTab={activeTab}
                isModelVisionSupported={selectedModel?.isVision ?? true}
               />
            </section>

            <section className="space-y-4">
               <div className="flex items-center gap-2 mb-2">
                  <div className="h-6 w-1 bg-primary rounded-full" />
                  <h2 className="text-lg font-semibold">2. 选择模型</h2>
               </div>
               <ModelSelector 
                selectedModelId={selectedModel?.id ?? null}
                onSelect={(m) => {
                   setSelectedModel(m);
                   handleReset();
                }}
               />
            </section>

            <div className="flex flex-col md:flex-row gap-4 pt-4">
              <Button 
                type="button"
                className="flex-1 h-12 text-md font-semibold shadow-lg shadow-primary/20 group"
                disabled={!canEstimate}
                onClick={handleEstimate}
              >
                {isCalculating ? (
                  <>
                    <RefreshCcw className="mr-2 h-4 w-4 animate-spin" />
                    计算中...
                  </>
                ) : (
                  <>
                    <Calculator className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                    开始预估
                  </>
                )}
              </Button>
              {showResult && (
                <Button variant="outline" className="h-12 px-6" onClick={handleReset}>
                  重置结果
                </Button>
              )}
            </div>
          </div>

          {/* 右侧结果区 (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <section className="space-y-4 sticky top-24">
               <div className="flex items-center gap-2 mb-2">
                  <div className="h-6 w-1 bg-accent rounded-full" />
                  <h2 className="text-lg font-semibold">预估结果</h2>
               </div>
               
               {!showResult ? (
                 <Card className="border-dashed border-2 bg-muted/20 min-h-[400px] flex flex-col items-center justify-center p-8 text-center text-muted-foreground transition-all">
                    <div className="mb-6 p-4 bg-background rounded-full shadow-inner shadow-black/5">
                      <Calculator className="h-12 w-12 opacity-20" />
                    </div>
                    <p className="text-sm font-medium mb-1">等待预估...</p>
                    <p className="text-[10px] opacity-60 leading-relaxed">
                       请先完成文本输入或图片上传，<br />并选择想要使用的 AI 模型
                    </p>
                    <div className="mt-8 grid grid-cols-1 gap-2 w-full max-w-[200px]">
                       <div className="h-1 w-full bg-muted rounded-full" />
                       <div className="h-1 w-3/4 bg-muted rounded-full" />
                       <div className="h-1 w-1/2 bg-muted rounded-full" />
                    </div>
                 </Card>
               ) : results && (
                 <ResultSection 
                   {...results}
                   isVisionActive={activeTab === 'image'}
                 />
               )}

               {/* 温馨提示 */}
               <div className="flex gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10 text-[11px] text-muted-foreground leading-relaxed animate-in fade-in slide-in-from-right-4 duration-700 delay-300">
                  <AlertCircle className="h-4 w-4 text-accent shrink-0" />
                  <p>温馨提示：结果仅供预估参考，实际消耗可能因具体参数（如 Temperature, Top P 等）而有所差异。</p>
               </div>
            </section>
          </div>
        </div>
      </main>

      {/* 底部 Footer (Mobile only) */}
      <footer className="mt-20 border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
           <div className="flex justify-center gap-8 mb-6 text-sm text-muted-foreground">
             <a href="#" className="hover:text-primary transition-colors">隐私政策</a>
             <a href="#" className="hover:text-primary transition-colors">使用条款</a>
             <a href="#" className="hover:text-primary transition-colors">联系我们</a>
           </div>
           <p className="text-xs text-muted-foreground opacity-60">
             © 2026 Tokenize • 帮助开发者更好地管理 AI 成本
           </p>
        </div>
      </footer>
    </div>
  );
};

export default MainPage;
