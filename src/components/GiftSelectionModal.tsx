import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Flower, Heart, Gem, Send } from 'lucide-react';
import { toast } from 'sonner';

interface Gift {
  id: string;
  name: string;
  nameAm: string;
  cost: number;
  icon: React.ReactNode;
  color: string;
}

const GIFTS: Gift[] = [
  { id: '1', name: 'Flower', nameAm: 'አበባ', cost: 10, icon: <Flower size={32} />, color: 'text-pink-400' },
  { id: '2', name: 'Heart', nameAm: 'ልብ', cost: 50, icon: <Heart size={32} />, color: 'text-red-500' },
  { id: '3', name: 'Diamond', nameAm: 'አልማዝ', cost: 100, icon: <Gem size={32} />, color: 'text-blue-400' },
];

interface GiftSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  receiverName: string;
  currentBalance: number;
  onSend: (gift: Gift) => void;
}

const GiftSelectionModal: React.FC<GiftSelectionModalProps> = ({ 
  isOpen, 
  onClose, 
  receiverName, 
  currentBalance,
  onSend 
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 z-[101] bg-[#121212] border-t border-white/10 rounded-t-3xl p-6 pb-12 max-w-md mx-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-white font-bold text-xl">ስጦታ ይላኩ</h3>
                <p className="text-white/50 text-sm">ለ {receiverName} ስጦታ ይላኩ</p>
              </div>
              <button onClick={onClose} className="bg-white/10 p-2 rounded-full text-white">
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {GIFTS.map((gift) => (
                <button
                  key={gift.id}
                  onClick={() => {
                    if (currentBalance >= gift.cost) {
                      onSend(gift);
                      onClose();
                    } else {
                      toast.error('በቂ አልማዝ የሎትም! እባክዎን ቀድመው ይግዙ።');
                    }
                  }}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
                >
                  <div className={`${gift.color} mb-1`}>{gift.icon}</div>
                  <span className="text-white font-medium text-sm">{gift.nameAm}</span>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Gem size={12} />
                    <span className="text-xs font-bold">{gift.cost}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between bg-black/40 p-4 rounded-xl">
              <div className="flex items-center gap-2">
                <Gem size={20} className="text-yellow-500" />
                <span className="text-white font-bold">የእርስዎ ቀሪ: {currentBalance}</span>
              </div>
              <button 
                className="text-yellow-500 font-bold text-sm bg-yellow-500/10 px-4 py-2 rounded-lg"
                onClick={() => {
                    onClose();
                    // This will be handled in App.tsx to navigate to store
                    window.dispatchEvent(new CustomEvent('navigate', { detail: 'wallet' }));
                }}
              >
                አልማዝ ይግዙ
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default GiftSelectionModal;