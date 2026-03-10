import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Users, Heart, MessageCircle, Gift as GiftIcon, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, ChatMessage, LiveStream as LiveStreamType } from '../types';
import GiftSelectionModal from './GiftSelectionModal';
import { toast } from 'sonner';

interface LiveStreamProps {
  stream: LiveStreamType;
  onClose: () => void;
  currentUser: User;
  userBalance: number;
  onSendGift: (cost: number) => void;
}

const LiveStream: React.FC<LiveStreamProps> = ({ 
  stream, 
  onClose, 
  currentUser, 
  userBalance,
  onSendGift 
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number }[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Initial messages
  useEffect(() => {
    setMessages([
      { id: '1', userId: 'bot', username: 'System', avatar: '', text: `\u1235\u120b\u121d! \u12c8\u12f0 ${stream.creator.name} \u120b\u12ed\u126d \u1235\u122d\u132a\u1275 \u1260\u1230\u120b\u121d \u1211\u1321\u1362` },
      { id: '2', userId: 'u1', username: 'Abebe', avatar: 'https://i.pravatar.cc/150?u=1', text: '\u1233\u120b\u121d \u12a0\u12f0\u122d\u123d \u1230\u120b\u121d!' },
      { id: '3', userId: 'u2', username: 'Aster', avatar: 'https://i.pravatar.cc/150?u=2', text: '\u126a\u12f2\u12ee\u12cd \u12a0\u122a\u134d \u1290\u12cd \u12a0\u1262\u1270 \u12a0\u12ed\u1270\u1203\u120d?' },
    ]);
  }, [stream]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: currentUser.id,
      username: currentUser.username,
      avatar: currentUser.avatar,
      text: inputText,
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');
  };

  const handleSendGift = (gift: { nameAm: string; cost: number; icon: React.ReactNode }) => {
    onSendGift(gift.cost);
    
    const giftMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: currentUser.id,
      username: currentUser.username,
      avatar: currentUser.avatar,
      text: `\u1235\u1326\u1273 \u120b\u12ad\u120d! ${gift.nameAm}`,
      gift: {
        name: gift.nameAm,
        icon: 'gift'
      }
    };

    setMessages(prev => [...prev, giftMessage]);
    toast.success(`${gift.nameAm} \u1270\u120d\u12b3\u120d!`);
    spawnHearts();
  };

  const spawnHearts = () => {
    const newHeart = { id: Date.now(), x: Math.random() * 80 };
    setHearts(prev => [...prev, newHeart]);
    setTimeout(() => {
      setHearts(prev => prev.filter(h => h.id !== newHeart.id));
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black flex flex-col max-w-md mx-auto">
      {/* Video Background (Mock) */}
      <div className="relative flex-1 bg-zinc-900 overflow-hidden">
        <video 
          ref={videoRef}
          src={stream.videoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

        {/* Top Controls */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md p-1 pr-3 rounded-full border border-white/10">
            <img src={stream.creator.avatar} className="w-10 h-10 rounded-full border border-white/20" alt="" />
            <div>
              <p className="text-white text-xs font-bold">{stream.creator.name}</p>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[10px] text-white/70 font-medium">\u1240\u1325\u1273 \u1235\u122d\u132a\u1275</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
              <Users size={14} className="text-white" />
              <span className="text-white text-xs font-bold">{stream.viewerCount}</span>
            </div>
            <button 
              onClick={onClose}
              className="bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/10 text-white"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Floating Hearts Container */}
        <div className="absolute right-4 bottom-32 w-20 h-64 pointer-events-none overflow-hidden">
          <AnimatePresence>
            {hearts.map(heart => (
              <motion.div
                key={heart.id}
                initial={{ opacity: 0, y: 0, x: heart.x, scale: 0.5 }}
                animate={{ opacity: [0, 1, 0], y: -300, scale: [0.5, 1.2, 0.8] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute bottom-0 text-red-500"
              >
                <Heart fill="currentColor" size={24} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Chat Section */}
        <div className="absolute bottom-20 left-4 right-20 max-h-60 overflow-hidden flex flex-col justify-end">
          <div className="space-y-2 overflow-y-auto hide-scrollbar pr-4">
            {messages.map((msg) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                key={msg.id} 
                className="flex items-start gap-2"
              >
                <div className="bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-yellow-500 text-xs font-bold">{msg.username}</span>
                    {msg.gift && (
                      <span className="bg-yellow-500/20 text-yellow-500 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase">\u1235\u1326\u1273</span>
                    )}
                  </div>
                  <p className="text-white text-sm">{msg.text}</p>
                </div>
              </motion.div>
            ))}
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Side Actions */}
        <div className="absolute right-4 bottom-20 flex flex-col gap-4">
          <button 
            onClick={spawnHearts}
            className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white shadow-lg active:scale-90 transition-transform"
          >
            <Heart size={24} fill="white" />
          </button>
          <button 
            onClick={() => setIsGiftModalOpen(true)}
            className="w-12 h-12 rounded-full bg-yellow-500 flex items-center justify-center text-black shadow-lg active:scale-90 transition-transform animate-bounce"
          >
            <GiftIcon size={24} />
          </button>
          <button 
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20"
          >
            <Share2 size={24} />
          </button>
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-black p-3 border-t border-white/5 flex items-center gap-2">
        <form onSubmit={handleSendMessage} className="flex-1 flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="\u12a0\u1235\u1270\u12eb\u12e8\u1275 \u12ed\u133b\u1349..."
            className="flex-1 bg-white/10 rounded-full px-4 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500"
          />
          <button 
            type="submit"
            disabled={!inputText.trim()}
            className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center text-black disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </form>
      </div>

      <GiftSelectionModal 
        isOpen={isGiftModalOpen}
        onClose={() => setIsGiftModalOpen(false)}
        receiverName={stream.creator.name}
        currentBalance={userBalance}
        onSend={handleSendGift}
      />
    </div>
  );
};

export default LiveStream;