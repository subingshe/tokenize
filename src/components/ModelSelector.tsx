import React, { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Server, Cpu, X } from 'lucide-react';
import { MODELS, CATEGORIES, Model } from '@/data/models';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface ModelSelectorProps {
  selectedModelId: string | null;
  onSelect: (model: Model) => void;
}

const ModelSelector: React.FC<ModelSelectorProps> = ({ selectedModelId, onSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);

  const filteredModels = useMemo(() => {
    let baseList = MODELS;
    
    // 如果有搜索词，跨分类搜索
    if (searchQuery.trim()) {
      return baseList.filter(m => 
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.provider.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // 否则按分类筛选
    if (activeCategory === '全部模型') return baseList;
    return baseList.filter(m => m.categories.includes(activeCategory));
  }, [searchQuery, activeCategory]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-auto">
            <TabsList className="bg-muted/50 p-1 h-10 border border-border/50">
              {CATEGORIES.map(cat => (
                <TabsTrigger 
                  key={cat} 
                  value={cat} 
                  disabled={!!searchQuery}
                  className={cn(
                    "px-4 py-1.5 transition-all text-xs font-medium",
                    "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm"
                  )}
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
        
        <div className="relative w-full md:w-72 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            placeholder="搜索模型名称或厂商..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-9 bg-card shadow-sm border-border focus:border-primary/50 transition-all"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded-full transition-colors"
              title="清除搜索"
            >
              <X className="h-3 w-3 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      <ScrollArea className="h-[400px] rounded-md border p-4 bg-card/50">
        {filteredModels.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredModels.map((model) => (
              <Card
                key={model.id}
                className={cn(
                  "cursor-pointer transition-all hover:border-primary/50 hover:shadow-sm",
                  selectedModelId === model.id ? "border-primary bg-primary/5 ring-1 ring-primary/20" : "border-border"
                )}
                onClick={() => onSelect(model)}
              >
                <CardContent className="p-4 flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-sm line-clamp-1">{model.name}</h3>
                    {model.isVision && (
                      <Badge variant="outline" className="text-[10px] h-4 px-1 bg-accent/10 text-accent border-accent/20">
                        Vision
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Server className="h-3 w-3" />
                      <span>{model.provider}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Cpu className="h-3 w-3" />
                      <span>{model.contextWindow}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full py-10 text-muted-foreground">
            <Search className="h-10 w-10 mb-2 opacity-20" />
            <p>未找到相关模型</p>
          </div>
        )}
      </ScrollArea>
    </div>
  );
};

export default ModelSelector;
