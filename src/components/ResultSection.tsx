import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { TokenSegment } from '@/utils/tokenizer';
import { Info, BarChart3, PieChart, Layers } from 'lucide-react';

interface ResultSectionProps {
  totalTokens: number;
  inputTokens: number;
  outputTokens: number;
  textTokens: number;
  imageTokens: number | string;
  tokenSegments: TokenSegment[];
  isVisionActive: boolean;
}

const ResultSection: React.FC<ResultSectionProps> = ({
  totalTokens,
  inputTokens,
  outputTokens,
  textTokens,
  imageTokens,
  tokenSegments,
  isVisionActive,
}) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 统计汇总 */}
        <Card className="bg-card/50 shadow-none border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <PieChart className="h-4 w-4 text-primary" />
              统计汇总
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[100px] h-9 py-2 text-xs">统计项</TableHead>
                  <TableHead className="h-9 py-2 text-xs text-right">数值 (Token)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow className="hover:bg-transparent">
                  <TableCell className="font-semibold h-9 py-2 text-xs">总 Token 数</TableCell>
                  <TableCell className="text-right h-9 py-2 text-xs font-bold text-primary">{totalTokens}</TableCell>
                </TableRow>
                <TableRow className="hover:bg-transparent border-none">
                  <TableCell className="font-semibold h-9 py-2 text-xs">输入 Token 数</TableCell>
                  <TableCell className="text-right h-9 py-2 text-xs font-semibold">{inputTokens}</TableCell>
                </TableRow>
                <TableRow className="hover:bg-transparent bg-muted/20 border-none">
                  <TableCell className="h-7 py-1 text-[10px] pl-6 text-muted-foreground italic">└ 文本 Token</TableCell>
                  <TableCell className="text-right h-7 py-1 text-[10px] pr-4">{textTokens}</TableCell>
                </TableRow>
                <TableRow className="hover:bg-transparent bg-muted/20">
                  <TableCell className="h-7 py-1 text-[10px] pl-6 text-muted-foreground italic">└ 图片 Token</TableCell>
                  <TableCell className="text-right h-7 py-1 text-[10px] pr-4">
                    {typeof imageTokens === 'number' ? imageTokens : <span className="text-destructive font-normal">{imageTokens}</span>}
                  </TableCell>
                </TableRow>
                <TableRow className="hover:bg-transparent">
                  <TableCell className="h-9 py-2 text-xs font-semibold">输出 Token 数</TableCell>
                  <TableCell className="text-right h-9 py-2 text-xs text-muted-foreground italic">{outputTokens}*</TableCell>
                </TableRow>
              </TableBody>
            </Table>
            <div className="mt-3 flex items-start gap-1.5 text-[10px] text-muted-foreground opacity-70">
               <Info className="h-3 w-3 mt-0.5" />
               <p>* 输出 Token 数基于模型典型响应长度预估</p>
            </div>
          </CardContent>
        </Card>

        {/* 可视化比例 */}
        <Card className="bg-card/50 shadow-none border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-accent" />
              Token 分布预估
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col h-full justify-center pb-8">
             <div className="relative h-4 w-full bg-muted rounded-full overflow-hidden flex">
                <div 
                  className="h-full bg-primary transition-all duration-1000" 
                  style={{ width: `${(inputTokens / totalTokens) * 100}%` }}
                  title={`输入: ${inputTokens}`}
                />
                <div 
                  className="h-full bg-accent transition-all duration-1000" 
                  style={{ width: `${(outputTokens / totalTokens) * 100}%` }}
                  title={`输出: ${outputTokens}`}
                />
             </div>
             <div className="mt-4 flex justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    <span className="text-xs font-medium">输入 (Input)</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground ml-5">{Math.round((inputTokens / totalTokens) * 100)}%</span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-accent" />
                    <span className="text-xs font-medium">输出 (Output)</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground ml-5">{Math.round((outputTokens / totalTokens) * 100)}%</span>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>

      {/* 文本 Token 拆分展示 */}
      <Card className="bg-card/50 shadow-none border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Layers className="h-4 w-4 text-primary" />
            文本 Token 拆分可视化
          </CardTitle>
          <Badge variant="outline" className="text-[10px] font-normal opacity-70">
            共 {tokenSegments.length} 个片段
          </Badge>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-full min-h-[100px] max-h-[300px] rounded-lg border bg-muted/30 p-4">
            <div className="flex flex-wrap gap-1 leading-relaxed">
              {tokenSegments.length > 0 ? (
                tokenSegments.map((segment, idx) => (
                  <span
                    key={idx}
                    className={`inline-block px-1 rounded text-xs transition-colors duration-300 token-${segment.colorIndex}`}
                    title={`Segment ${idx + 1}`}
                  >
                    {segment.text === ' ' ? '\u00A0' : segment.text.replace(/\n/g, '↵\n')}
                  </span>
                ))
              ) : (
                <div className="w-full flex justify-center items-center py-4 text-muted-foreground opacity-50 italic text-xs">
                   暂无文本输入
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResultSection;
