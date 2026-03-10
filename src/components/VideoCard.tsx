import React, { useState, useRef, useEffect } from 'react';
import { Heart, Share2, MessageCircle, Phone, Send, CheckCircle2, Music2, Gift as GiftIcon, Radio } from 'lucide-react';
import { Video as VideoType, LiveStream } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import GiftSelectionModal from './GiftSelectionModal';

interface VideoCardProps {
  video: VideoType;
  isActive: boolean;
  userBalance?: number;
  onSendGift?: (giftAmount: number) => void;
  onWatchLive?: (stream: any) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ 
  video, 
  isActive, 
  userBalance = 0, 
  onSendGift,
  onWatchLive 
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(video.likes);
  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false);

  useEffect(() => {
    if (isActive && videoRef.current) {
      videoRef.current.play().catch(err => console.log("Auto-play blocked", err));
    } else if (videoRef.current) {
      videoRef.current.pause();
    }
  }, [isActive]);

  const handleLike = () => {
    setLiked(!liked);
    setLikesCount(prev => liked ? prev - 1 : prev + 1);
    if (!liked) toast.success('\u12a0\u122a\u134d! \u12c8\u12f0 \u12a0\u12cd\u122b\u12ec\u127d \u1270\u12a8\u1270\u120d');
  };

  const handleShare = () => {
    toast.info('\u120a\u1295\u12a9 \u1270\u1240\u12f0');
  };

  const handleCTA = () => {
    if (video.ctaLink) {
      window.open(video.ctaLink, '_blank');
    }
  };

  const handleSendGift = (gift: { nameAm: string; cost: number }) => {
    if (onSendGift) {
      onSendGift(gift.cost);
      toast.success(`\u1235\u1326\u1273 \u1208 ${video.user.name} \u1270\u120d\u12b3\u120d! (${gift.nameAm})`);
    }
  };

  return (
    <div className="relative h-full w-full bg-black flex items-center justify-center snap-start overflow-hidden">
      <video
        ref={videoRef}
        src={video.url}
        loop
        playsInline
        className="h-full w-full object-cover"
        onClick={() => videoRef.current?.paused ? videoRef.current.play() : videoRef.current?.pause()}
      />

      {/* Overlay UI */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />

      {/* Live Badge */}
      {video.isLive && (
        <div className="absolute top-20 left-4 z-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-1.5 bg-red-600 text-white px-2.5 py-1 rounded-md text-[10px] font-bold shadow-lg"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>\u1240\u1325\u1273 (\u120b\u12ed\u126d)</span>
          </motion.div>
        </div>
      )}

      {/* Right Side Actions */}
      <div className="absolute right-4 bottom-32 flex flex-col gap-6 items-center z-20">
        <div className="flex flex-col items-center gap-1 group">
          <button 
            onClick={handleLike}
            className={`p-2 rounded-full transition-transform active:scale-125 ${liked ? 'text-red-500' : 'text-white'}`}
          >
            <Heart size={36} fill={liked ? "currentColor" : "none"} />
          </button>
          <span className="text-white text-xs font-semibold">{likesCount.toLocaleString()}</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button className="text-white p-2">
            <MessageCircle size={36} />
          </button>
          <span className="text-white text-xs font-semibold">124</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button onClick={() => setIsGiftModalOpen(true)} className="text-yellow-500 p-2 animate-pulse">
            <GiftIcon size={36} />
          </button>
          <span className="text-white text-xs font-semibold">\u1235\u1326\u1273</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button onClick={handleShare} className="text-white p-2">
            <Share2 size={36} />
          </button>
          <span className="text-white text-xs font-semibold">{video.shares}</span>
        </div>

        {/* Music Record Spin */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 rounded-full border-4 border-gray-600 bg-gray-900 flex items-center justify-center mt-4 overflow-hidden shadow-xl"
        >
          <img src={video.user.avatar} className="w-full h-full object-cover opacity-80" alt="music" />
        </motion.div>
      </div>

      {/* Bottom Info Section */}
      <div className="absolute bottom-4 left-4 right-20 z-20 pointer-events-none">
        <div className="flex flex-col gap-3 pointer-events-auto">
          {/* User Info */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src={video.user.avatar} className="w-12 h-12 rounded-full border-2 border-white" alt={video.user.name} />
              {video.user.isVerified && (
                <div className="absolute -right-1 -bottom-1 text-blue-500 bg-white rounded-full">
                  <CheckCircle2 size={16} fill="currentColor" className="text-white fill-blue-500" />
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <h3 className="text-white font-bold text-lg flex items-center gap-1">
                @{video.user.username}
              </h3>
              {video.isLive && (
                <button 
                  onClick={() => onWatchLive?.({
                    id: 'live-' + video.id,
                    creator: video.user,
                    viewerCount: 842,
                    videoUrl: video.url,
                    title: video.caption
                  })}
                  className="flex items-center gap-1 text-[10px] text-red-500 font-bold uppercase tracking-wider bg-black/40 w-fit px-2 py-0.5 rounded border border-red-500/30"
                >
                  <Radio size={10} />
                  \u1240\u1325\u1273 \u1235\u122d\u132a\u1275 \u12ed\u1211\u1321
                </button>
              )}
            </div>
          </div>

          {/* Caption */}
          <p className="text-white text-sm line-clamp-2 leading-tight">
            {video.caption}
          </p>

          {/* Audio Info */}
          <div className="flex items-center gap-2 text-white/90 text-sm">
            <Music2 size={14} className="animate-pulse" />
            <span className="truncate">\u12e8\u1219\u12da\u1243 \u1235\u121d - {video.user.name}</span>
          </div>

          {/* CTA Button */}
          {video.ctaText && (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleCTA}
              className="w-full mt-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg"
            >
              {video.ctaText === 'Buy Now' ? <Send size={20} /> : <Phone size={20} />}
              {video.ctaText}
            </motion.button>
          )}
        </div>
      </div>

      <GiftSelectionModal 
        isOpen={isGiftModalOpen}
        onClose={() => setIsGiftModalOpen(false)}
        receiverName={video.user.name}
        currentBalance={userBalance}
        onSend={handleSendGift}
      />
    </div>
  );
};

export default VideoCard;