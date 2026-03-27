import React, { useState, useCallback } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Upload, X, FileText, Image as ImageIcon, Trash2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface InputSectionProps {
  onTextChange: (text: string) => void;
  onImageChange: (image: string | null) => void;
  onTabChange: (tab: 'text' | 'image') => void;
  textValue: string;
  imageValue: string | null;
  activeTab: 'text' | 'image';
  isModelVisionSupported: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({
  onTextChange,
  onImageChange,
  onTabChange,
  textValue,
  imageValue,
  activeTab,
  isModelVisionSupported,
}) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const validateAndUpload = useCallback((file: File) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!validTypes.includes(file.type)) {
      alert('仅支持 JPG、PNG、WEBP、GIF 格式');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert('图片大小不得超过 10MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      onImageChange(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, [onImageChange]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndUpload(e.dataTransfer.files[0]);
    }
  }, [validateAndUpload]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndUpload(e.target.files[0]);
    }
  }, [validateAndUpload]);

  return (
    <div className="space-y-4">
      <Tabs value={activeTab} onValueChange={(val) => onTabChange(val as 'text' | 'image')} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1">
          <TabsTrigger value="text" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            <span>文本输入</span>
          </TabsTrigger>
          <TabsTrigger value="image" className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4" />
            <span>图片上传</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="text" className="mt-4 space-y-4">
          <div className="relative">
            <Textarea
              placeholder="请输入或粘贴您想要计算 Token 的文本内容..."
              className="min-h-[200px] resize-none pr-4 pb-8"
              value={textValue}
              onChange={(e) => onTextChange(e.target.value)}
            />
            <div className="absolute bottom-2 right-3 text-[10px] text-muted-foreground bg-background/50 px-1 rounded">
              字符数: {textValue.length}
            </div>
          </div>
          <div className="flex justify-end">
            <Button variant="ghost" size="sm" onClick={() => onTextChange('')} disabled={!textValue} className="h-8 text-xs text-muted-foreground hover:text-destructive">
              <Trash2 className="h-3.5 w-3.5 mr-1" />
              清空文本
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="image" className="mt-4 space-y-4">
          {!imageValue ? (
            <div
              className={cn(
                "border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all min-h-[200px] bg-card/30",
                dragActive ? "border-primary bg-primary/5 scale-[0.99]" : "border-border hover:border-primary/30"
              )}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <Upload className="h-10 w-10 mb-4 text-muted-foreground opacity-50" />
              <p className="text-sm text-muted-foreground mb-4">拖拽图片到此处，或点击上传</p>
              <input
                id="image-upload"
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
              />
              <Button asChild variant="secondary" size="sm">
                <label htmlFor="image-upload" className="cursor-pointer">选择图片</label>
              </Button>
              <p className="text-[10px] text-muted-foreground mt-4 opacity-50">支持 JPG, PNG, WEBP, GIF (最大 10MB)</p>
            </div>
          ) : (
            <div className="relative group rounded-xl overflow-hidden border-2 border-border bg-card/30 p-2">
              <img src={imageValue} alt="Preview" className="w-full max-h-[300px] object-contain rounded-lg shadow-sm" />
              <div className="absolute top-4 right-4 flex gap-2">
                <Button 
                  size="icon" 
                  variant="destructive" 
                  className="h-8 w-8 rounded-full shadow-lg"
                  onClick={() => onImageChange(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="bg-black/60 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-full border border-white/20">
                    点击右上角删除以更换图片
                 </div>
              </div>
            </div>
          )}
          
          {!isModelVisionSupported && (
            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
               <p className="text-xs text-destructive text-center">当前所选模型不支持图片输入</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default InputSection;
