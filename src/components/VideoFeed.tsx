import React, { useState, useEffect, useRef } from 'react';
import VideoCard from './VideoCard';
import { MOCK_VIDEOS } from '../data/mockVideos';
import { Category, LiveStream } from '../types';

interface VideoFeedProps {
  category: Category;
  userBalance: number;
  onSendGift: (cost: number) => void;
  onWatchLive?: (stream: LiveStream) => void;
}

const VideoFeed: React.FC<VideoFeedProps> = ({ category, userBalance, onSendGift, onWatchLive }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredVideos = category === 'All' 
    ? MOCK_VIDEOS 
    : MOCK_VIDEOS.filter(v => v.category === category);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const { scrollTop, clientHeight } = containerRef.current;
    const index = Math.round(scrollTop / clientHeight);
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  return (
    <div 
      ref={containerRef}
      onScroll={handleScroll}
      className="h-[calc(100dvh-64px)] w-full overflow-y-scroll snap-y snap-mandatory hide-scrollbar"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      {filteredVideos.map((video, index) => (
        <div key={video.id} className="h-full w-full snap-start">
          <VideoCard 
            video={video} 
            isActive={index === activeIndex} 
            userBalance={userBalance}
            onSendGift={onSendGift}
            onWatchLive={onWatchLive}
          />
        </div>
      ))}
      
      {filteredVideos.length === 0 && (
        <div className="h-full flex items-center justify-center text-white p-6 text-center bg-zinc-950">
          <p className="text-white/40 italic font-medium">\u1260\u12da\u1205 \u12e8\u126a\u12f2\u12ee \u121d\u12f5\u1265 \u126a\u12f2\u12ee \u12a0\u120d\u1270\u1308\u1298\u121d\u1362 \u12a5\u122d\u1235\u12ce \u1218\u1300\u1218\u122a\u12eb \u12ed\u1201\u1291!</p>
        </div>
      )}
    </div>
  );
};

export default VideoFeed;