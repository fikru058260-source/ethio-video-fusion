import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Gem, History, TrendingUp, CreditCard, ChevronRight, Landmark } from 'lucide-react';

interface WalletPageProps {
  balance: number;
  onNavigateToStore: () => void;
  onBack: () => void;
}

const WalletPage: React.FC<WalletPageProps> = ({ balance, onNavigateToStore, onBack }) => {
  const transactions = [
    { id: '1', type: 'Purchase', amount: 1000, date: 'ጥቅምት 10, 2016', description: 'Telebirr ዴፖዚት' },
    { id: '2', type: 'Gift', amount: -50, date: 'ጥቅምት 08, 2016', description: 'ለ @abel_official ልብ' },
    { id: '3', type: 'Gift', amount: -10, date: 'ጥቅምት 05, 2016', description: 'ለ @selam_leather አበባ' },
    { id: '4', type: 'Purchase', amount: 500, date: 'መስከረም 28, 2015', description: 'Bank transfer ዴፖዚት' },
  ];

  return (
    <div className="h-full bg-black text-white flex flex-col p-6 overflow-y-auto hide-scrollbar">
      <div className="flex items-center justify-between mb-10">
        <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-black">የእኔ ዋሌት</h1>
        <div className="w-10 h-10" />
      </div>

      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 border border-yellow-500/30 p-8 rounded-3xl mb-8 flex flex-col items-center gap-4 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 blur-3xl -mr-16 -mt-16" />
        <div className="p-4 bg-yellow-500/20 rounded-full border border-yellow-500/30">
          <Gem size={48} className="text-yellow-500" />
        </div>
        <div className="text-center">
          <p className="text-yellow-500/70 font-bold text-sm tracking-wider uppercase mb-1">ጠቅላላ ቀሪ ሂሳብ</p>
          <h2 className="text-6xl font-black flex items-baseline justify-center gap-2">
            {balance.toLocaleString()}
            <span className="text-2xl font-bold text-yellow-500/50">አልማዝ</span>
          </h2>
        </div>
        <motion.button 
          whileTap={{ scale: 0.95 }}
          onClick={onNavigateToStore}
          className="mt-4 bg-yellow-500 text-black px-10 py-4 rounded-2xl font-black text-lg shadow-xl shadow-yellow-500/20 flex items-center gap-2"
        >
          <TrendingUp size={20} />
          አልማዝ ይግዙ
        </motion.button>
      </motion.div>

      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-black text-xl flex items-center gap-2">
            <History size={20} className="text-white/40" />
            የቅርብ ጊዜ እንቅስቃሴዎች
          </h3>
          <button className="text-yellow-500 font-bold text-sm">ሁሉንም እይ</button>
        </div>

        <div className="space-y-4">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${tx.type === 'Purchase' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                   {tx.type === 'Purchase' ? <Landmark size={20} /> : <Gem size={20} />}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{tx.description}</h4>
                  <p className="text-white/40 text-[10px]">{tx.date}</p>
                </div>
              </div>
              <div className={`font-black text-sm ${tx.type === 'Purchase' ? 'text-green-500' : 'text-red-500'}`}>
                {tx.type === 'Purchase' ? '+' : '-'}{tx.amount}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-4 pb-6">
        <div className="bg-zinc-900 border border-white/5 p-4 rounded-2xl flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="bg-blue-500/20 p-2 rounded-lg text-blue-500">
               <CreditCard size={20} />
             </div>
             <p className="text-sm font-medium">የክፍያ ዘዴ ይምረጡ</p>
          </div>
          <ChevronRight size={20} className="text-white/20" />
        </div>
      </div>
    </div>
  );
};

export default WalletPage;