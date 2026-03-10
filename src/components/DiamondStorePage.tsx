import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Gem, CreditCard, Landmark, CheckCircle2, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';

interface Package {
  id: string;
  amount: number;
  price: number;
  bonus?: number;
}

const DIAMOND_PACKAGES: Package[] = [
  { id: '1', amount: 100, price: 10 },
  { id: '2', amount: 500, price: 45, bonus: 50 },
  { id: '3', amount: 1000, price: 85, bonus: 150 },
  { id: '4', amount: 2500, price: 200, bonus: 500 },
  { id: '5', amount: 5000, price: 380, bonus: 1200 },
  { id: '6', amount: 10000, price: 750, bonus: 3000 },
];

interface DiamondStorePageProps {
  onPurchase: (amount: number) => void;
  onBack: () => void;
}

const DiamondStorePage: React.FC<DiamondStorePageProps> = ({ onPurchase, onBack }) => {
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'Telebirr' | 'Bank' | null>(null);
  const [step, setStep] = useState<1 | 2>(1);

  const handleNextStep = () => {
    if (!selectedPackage) {
      toast.error('እባክዎን ፓኬጅ ይምረጡ');
      return;
    }
    setStep(2);
  };

  const handleFinalPurchase = () => {
    if (!paymentMethod) {
      toast.error('እባክዎን የክፍያ ዘዴ ይምረጡ');
      return;
    }
    
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 2000)),
      {
        loading: 'ክፍያ እየተፈጸመ ነው...',
        success: () => {
          onPurchase(selectedPackage!.amount + (selectedPackage!.bonus || 0));
          onBack();
          return 'ክፍያ ተፈጽሟል! አልማዝ ወደ ዋሌትዎ ተጨምሯል።';
        },
        error: 'ክፍያ አልተሳካም። እባክዎን እንደገና ይሞክሩ።',
      }
    );
  };

  return (
    <div className="h-full bg-[#090909] text-white flex flex-col p-6 overflow-y-auto hide-scrollbar">
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => step === 2 ? setStep(1) : onBack()} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-black">{step === 1 ? 'አልማዝ ይግዙ' : 'ክፍያ ይፈጽሙ'}</h1>
        <div className="w-10 h-10" />
      </div>

      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div 
            key="step1"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 20, opacity: 0 }}
            className="flex-1 flex flex-col"
          >
            <div className="grid grid-cols-2 gap-4 mb-20">
              {DIAMOND_PACKAGES.map((pkg) => (
                <button
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg)}
                  className={`relative p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-2 group overflow-hidden ${
                    selectedPackage?.id === pkg.id 
                      ? 'border-yellow-500 bg-yellow-500/10' 
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  {pkg.bonus && (
                    <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded-bl-xl">
                      +{pkg.bonus} በነጻ
                    </div>
                  )}
                  <div className={`p-3 rounded-full transition-transform group-hover:scale-110 ${selectedPackage?.id === pkg.id ? 'bg-yellow-500/20 text-yellow-500' : 'bg-white/10 text-white/40'}`}>
                    <Gem size={32} />
                  </div>
                  <h3 className="text-xl font-black">{pkg.amount}</h3>
                  <p className="text-white/60 font-medium text-sm">ETB {pkg.price}</p>
                  
                  {selectedPackage?.id === pkg.id && (
                    <div className="absolute top-2 left-2 text-yellow-500">
                      <CheckCircle2 size={16} />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="fixed bottom-24 left-6 right-6 max-w-md mx-auto">
              <button 
                onClick={handleNextStep}
                disabled={!selectedPackage}
                className={`w-full py-4 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-2 shadow-xl ${
                  selectedPackage 
                    ? 'bg-yellow-500 text-black shadow-yellow-500/20' 
                    : 'bg-white/5 text-white/20'
                }`}
              >
                <ShoppingCart size={20} />
                ቀጥል
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="step2"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            className="flex-1 flex flex-col"
          >
            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl mb-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-yellow-500/20 text-yellow-500 rounded-2xl">
                   <Gem size={24} />
                </div>
                <div>
                  <h3 className="font-black text-lg">{selectedPackage?.amount} + {selectedPackage?.bonus || 0} አልማዝ</h3>
                  <p className="text-white/40 text-sm">ጠቅላላ ዋጋ: ETB {selectedPackage?.price}</p>
                </div>
              </div>
            </div>

            <h2 className="font-black text-lg mb-6 flex items-center gap-2">
              <CreditCard size={20} className="text-white/40" />
              የክፍያ ዘዴ ይምረጡ
            </h2>

            <div className="space-y-4 mb-10">
              <button
                onClick={() => setPaymentMethod('Telebirr')}
                className={`w-full p-5 rounded-2xl border-2 transition-all flex items-center justify-between ${
                  paymentMethod === 'Telebirr' ? 'border-blue-500 bg-blue-500/10' : 'border-white/10 bg-white/5'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center font-black italic">tb</div>
                  <div className="text-left">
                    <h4 className="font-bold text-lg">Telebirr</h4>
                    <p className="text-white/40 text-xs">በቴሌብር ክፍያዎን ይፈጽሙ</p>
                  </div>
                </div>
                {paymentMethod === 'Telebirr' && <CheckCircle2 size={24} className="text-blue-500" />}
              </button>

              <button
                onClick={() => setPaymentMethod('Bank')}
                className={`w-full p-5 rounded-2xl border-2 transition-all flex items-center justify-between ${
                  paymentMethod === 'Bank' ? 'border-green-500 bg-green-500/10' : 'border-white/10 bg-white/5'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center">
                    <Landmark size={24} />
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-lg">Bank Transfer</h4>
                    <p className="text-white/40 text-xs">በባንክ ሂሳብ ክፍያዎን ይፈጽሙ</p>
                  </div>
                </div>
                {paymentMethod === 'Bank' && <CheckCircle2 size={24} className="text-green-500" />}
              </button>
            </div>

            <div className="fixed bottom-24 left-6 right-6 max-w-md mx-auto">
              <button 
                onClick={handleFinalPurchase}
                disabled={!paymentMethod}
                className={`w-full py-4 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-2 shadow-xl ${
                  paymentMethod 
                    ? 'bg-yellow-500 text-black shadow-yellow-500/20' 
                    : 'bg-white/5 text-white/20'
                }`}
              >
                ክፍያውን ጨርስ
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DiamondStorePage;