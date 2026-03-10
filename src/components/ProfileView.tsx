import React, { useState } from 'react';
import { Grid, Bookmark, Heart, Settings, CheckCircle2, MoreVertical, Share2, Grid3X3, Video as VideoIcon, Plus, Radio } from 'lucide-react';
import { CURRENT_USER, MOCK_VIDEOS } from '../data/mockVideos';
import { Video } from '../types';
import { motion } from 'framer-motion';

interface ProfileViewProps {
  onUploadClick: () => void;
  onGoLiveClick: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ onUploadClick, onGoLiveClick }) => {
  const [activeTab, setActiveTab] = useState<'posts' | 'saved' | 'liked'>('posts');
  
  // Filter videos for the current user
  const userVideos = MOCK_VIDEOS.filter(v => v.user.id === CURRENT_USER.id);

  return (
    <div className="h-full bg-zinc-950 text-white overflow-y-auto pb-24 scroll-smooth">
      {/* Top Bar */}
      <div className="sticky top-0 z-10 bg-zinc-950/80 backdrop-blur-md px-4 h-14 flex justify-between items-center border-b border-white/5">
        <h2 className="font-bold text-lg tracking-tight">\u12e8\u12a5\u1294 \u1355\u122e\u134b\u12ed\u120d</h2>
        <div className="flex items-center gap-4">
          <button onClick={onUploadClick} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Plus size={22} />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Settings size={22} />
          </button>
        </div>
      </div>

      {/* User Info Section */}
      <div className="px-6 pt-6 pb-4">
        <div className="flex flex-col items-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-tr from-yellow-400 to-red-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <img 
              src={CURRENT_USER.avatar} 
              className="relative w-28 h-28 rounded-full border-4 border-zinc-950 object-cover" 
              alt={CURRENT_USER.name} 
            />
            {CURRENT_USER.isVerified && (
              <div className="absolute bottom-1 right-1 bg-blue-500 rounded-full p-1 border-4 border-zinc-950">
                <CheckCircle2 size={16} className="text-white fill-current" />
              </div>
            )}
            
            {/* Live Indicator on Profile Picture if Live */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[8px] font-bold px-2 py-0.5 rounded-full border border-zinc-950 animate-bounce">
              \u1240\u1325\u1273 (\u120b\u12ed\u126d)
            </div>
          </div>
          
          <h3 className="mt-4 font-bold text-2xl flex items-center gap-2">
            {CURRENT_USER.name}
          </h3>
          <p className="text-white/40 text-sm font-medium">@{CURRENT_USER.username}</p>

          <div className="flex gap-10 mt-8 w-full justify-center">
            <div className="flex flex-col items-center">
              <span className="font-bold text-lg">{CURRENT_USER.following}</span>
              <span className="text-xs text-white/40 uppercase tracking-widest font-semibold">\u1270\u12a8\u1273\u12ee\u127d</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-lg">{CURRENT_USER.followers}</span>
              <span className="text-xs text-white/40 uppercase tracking-widest font-semibold">\u1270\u12a8\u1273\u12ee\u127d</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-lg">{CURRENT_USER.likesCount}</span>
              <span className="text-xs text-white/40 uppercase tracking-widest font-semibold">\u120b\u12ed\u12ae\u127d</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-8 w-full max-w-sm px-4">
            <button 
              onClick={onGoLiveClick}
              className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg"
            >
              <Radio size={18} className="animate-pulse" />
              \u1240\u1325\u1273 \u1235\u122d\u132a\u1275 \u12ed\u1300\u121d\u1221 (Go Live)
            </button>
            <div className="flex gap-2 w-full">
              <button className="flex-1 bg-zinc-800 text-white font-bold py-3 rounded-xl text-sm transition-transform active:scale-95 border border-white/5">
                \u1355\u122e\u134b\u12ed\u120d \u12a0\u1235\u1270\u12ab\u12ad\u120d
              </button>
              <button className="bg-zinc-800 text-white font-bold px-4 py-3 rounded-xl text-sm transition-transform active:scale-95 border border-white/5">
                <Share2 size={18} />
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm px-4 text-white/70 leading-relaxed max-w-xs">
            {CURRENT_USER.bio}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6">
        <div className="flex border-b border-white/5">
          <button 
            onClick={() => setActiveTab('posts')}
            className={`flex-1 flex justify-center py-4 border-b-2 transition-colors ${
              activeTab === 'posts' ? 'border-white text-white' : 'border-transparent text-white/30'
            }`}
          >
            <Grid3X3 size={22} />
          </button>
          <button 
            onClick={() => setActiveTab('saved')}
            className={`flex-1 flex justify-center py-4 border-b-2 transition-colors ${
              activeTab === 'saved' ? 'border-white text-white' : 'border-transparent text-white/30'
            }`}
          >
            <Bookmark size={22} />
          </button>
          <button 
            onClick={() => setActiveTab('liked')}
            className={`flex-1 flex justify-center py-4 border-b-2 transition-colors ${
              activeTab === 'liked' ? 'border-white text-white' : 'border-transparent text-white/30'
            }`}
          >
            <Heart size={22} />
          </button>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-3 gap-0.5 pt-0.5">
          {activeTab === 'posts' && (
            <>
              {/* Actual user videos */}
              {userVideos.map((video) => (
                <div key={video.id} className="aspect-[3/4] bg-zinc-900 overflow-hidden relative group cursor-pointer">
                  <img 
                    src={video.thumbnail} 
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" 
                    alt="post"
                  />
                  <div className="absolute bottom-2 left-2 flex items-center gap-1 text-white text-[10px] font-bold">
                    <Heart size={10} fill="white" />
                    {video.likes}
                  </div>
                  {video.isLive && (
                    <div className="absolute top-2 right-2 bg-red-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded">
                      LIVE
                    </div>
                  )}
                </div>
              ))}
              
              {/* Fill with placeholders if needed */}
              {[...Array(6)].map((_, i) => (
                <div key={`filler-${i}`} className="aspect-[3/4] bg-zinc-900 overflow-hidden relative group cursor-pointer">
                  <img 
                    src={`https://picsum.photos/seed/p-${i}/400/600`} 
                    className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all" 
                    alt="placeholder"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <VideoIcon className="text-white/40" size={24} />
                  </div>
                </div>
              ))}
            </>
          )}

          {activeTab === 'saved' && (
             <div className="col-span-3 flex flex-col items-center justify-center py-20 text-white/30">
               <Bookmark size={48} className="mb-4 opacity-20" />
               <p className="text-sm font-medium">\u12e8\u1270\u1240\u1218\u1321 \u126a\u12f2\u12ee\u12ce\u127d \u12e8\u1209\u121d</p>
             </div>
          )}

          {activeTab === 'liked' && (
             <div className="col-span-3 flex flex-col items-center justify-center py-20 text-white/30">
               <Heart size={48} className="mb-4 opacity-20" />
               <p className="text-sm font-medium">\u120b\u12ed\u12ad \u12eb\u12f0\u1228\u1313\u1278\u12cd \u12e8\u1209\u121d</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileView;