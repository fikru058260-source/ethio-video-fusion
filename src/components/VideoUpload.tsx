import React, { useState, useRef } from 'react';
import { X, Upload, Hash, Type, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

interface VideoUploadProps {
  onClose: () => void;
  onUploadSuccess: () => void;
}

const VideoUpload: React.FC<VideoUploadProps> = ({ onClose, onUploadSuccess }) => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) { // 50MB limit
        toast.error('ቪዲዮው ከ 50MB መብለጥ የለበትም');
        return;
      }
      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleUpload = async () => {
    if (!videoFile) {
      toast.error('እባክዎ መጀመሪያ ቪዲዮ ይምረጡ');
      return;
    }
    if (!caption.trim()) {
      toast.error('እባክዎ የቪዲዮውን መግለጫ (Caption) ይጻፉ');
      return;
    }

    setUploading(true);
    // Simulate upload
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast.success('ቪዲዮው በተሳካ ሁኔታ ተጭኗል!');
    setUploading(false);
    onUploadSuccess();
  };

  return (
    <div className="h-full bg-zinc-950 flex flex-col animate-in slide-in-from-bottom duration-300">
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-white/10">
        <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
          <X size={24} className="text-white" />
        </button>
        <h2 className="text-white font-bold text-lg">ቪዲዮ ይጫኑ</h2>
        <button 
          onClick={handleUpload}
          disabled={uploading || !videoFile}
          className="bg-white text-black px-4 py-1.5 rounded-full font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? 'በመጫን ላይ...' : 'ይጫኑ'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Video Selection Area */}
        <div 
          onClick={() => !previewUrl && fileInputRef.current?.click()}
          className={`relative aspect-[9/16] max-h-[400px] mx-auto rounded-2xl border-2 border-dashed transition-all cursor-pointer overflow-hidden flex flex-col items-center justify-center ${
            previewUrl ? 'border-transparent' : 'border-white/20 hover:border-white/40 bg-white/5'
          }`}
        >
          {previewUrl ? (
            <div className="w-full h-full relative">
              <video 
                src={previewUrl} 
                className="w-full h-full object-cover" 
                controls
              />
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setPreviewUrl(null);
                  setVideoFile(null);
                }}
                className="absolute top-2 right-2 bg-black/60 p-2 rounded-full hover:bg-black/80 transition-colors"
              >
                <X size={20} className="text-white" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 text-white/40">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                <Upload size={32} />
              </div>
              <div className="text-center px-4">
                <p className="font-bold text-white">ቪዲዮ ይምረጡ</p>
                <p className="text-xs mt-1">ወደ ጋለሪዎ በመሄድ የሚጭኑትን ቪዲዮ ይምረጡ</p>
              </div>
            </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="video/*"
            className="hidden"
          />
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-white/60 text-sm font-medium ml-1">
              <Type size={16} />
              ርዕስ (Caption)
            </label>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="ስለ ቪዲዮው የሆነ ነገር ይጻፉ..."
              className="w-full bg-zinc-900 border border-white/10 rounded-xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20 min-h-[100px] resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-white/60 text-sm font-medium ml-1">
              <Hash size={16} />
              ሃሽታጎች (#)
            </label>
            <input
              type="text"
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
              placeholder="#ethiopia #lifestyle #music"
              className="w-full bg-zinc-900 border border-white/10 rounded-xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20"
            />
          </div>
        </div>

        {/* Info */}
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex gap-3">
          <CheckCircle2 size={20} className="text-blue-400 shrink-0" />
          <p className="text-xs text-blue-200 leading-relaxed">
            ቪዲዮዎ ጥራቱን የጠበቀ እና የማህበረሰቡን ህግ ያከበረ መሆኑን ያረጋግጡ። ቪዲዮዎ አንዴ ከተጫነ በኋላ ለሁሉም ተጠቃሚዎች ይታያል።
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoUpload;