import React, { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import VideoFeed from './components/VideoFeed';
import TopNav from './components/TopNav';
import BottomNav from './components/BottomNav';
import ProfileView from './components/ProfileView';
import VideoUpload from './components/VideoUpload';
import WalletPage from './components/WalletPage';
import DiamondStorePage from './components/DiamondStorePage';
import LiveStream from './components/LiveStream';
import { Category, LiveStream as LiveStreamType } from './types';
import { CURRENT_USER, MOCK_LIVE_STREAM } from './data/mockVideos';

function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [activeTab, setActiveTab] = useState('home');
  const [balance, setBalance] = useState(1250); // Initial mock balance
  const [activeStream, setActiveStream] = useState<LiveStreamType | null>(null);

  // Listen for navigation events from modals
  useEffect(() => {
    const handleNavigation = (e: any) => {
      if (e.detail) setActiveTab(e.detail);
    };
    window.addEventListener('navigate', handleNavigation);
    return () => window.removeEventListener('navigate', handleNavigation);
  }, []);

  const handleUploadSuccess = () => {
    setActiveTab('profile'); // Redirect to profile after upload
  };

  const handleOpenUpload = () => {
    setActiveTab('upload');
  };

  const handleCloseUpload = () => {
    setActiveTab('home');
  };

  const handlePurchase = (amount: number) => {
    setBalance(prev => prev + amount);
  };

  const handleSendGift = (cost: number) => {
    setBalance(prev => prev - cost);
  };

  const navigateToStore = () => {
    setActiveTab('store');
  };

  const handleGoLive = () => {
    setActiveStream(MOCK_LIVE_STREAM);
  };

  return (
    <div className="h-screen w-screen bg-black overflow-hidden flex flex-col max-w-md mx-auto relative shadow-2xl border-x border-white/5 font-sans">
      <style dangerouslySetInnerHTML={{ __html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        body { background: #000; overflow: hidden; }
        * { box-sizing: border-box; }
      `}} />
      
      <Toaster position="top-center" expand={false} richColors />
      
      <main className="flex-1 relative overflow-hidden">
        {activeTab === 'home' && (
          <>
            <TopNav 
              activeCategory={activeCategory} 
              onCategoryChange={setActiveCategory} 
            />
            <VideoFeed 
              category={activeCategory} 
              userBalance={balance}
              onSendGift={handleSendGift}
              onWatchLive={(stream) => setActiveStream(stream)}
            />
          </>
        )}

        {activeTab === 'profile' && (
          <ProfileView onUploadClick={handleOpenUpload} onGoLiveClick={handleGoLive} />
        )}

        {activeTab === 'upload' && (
          <VideoUpload 
            onClose={handleCloseUpload} 
            onUploadSuccess={handleUploadSuccess} 
          />
        )}

        {activeTab === 'wallet' && (
          <WalletPage 
            balance={balance} 
            onNavigateToStore={navigateToStore}
            onBack={() => setActiveTab('home')}
          />
        )}

        {activeTab === 'store' && (
          <DiamondStorePage 
            onPurchase={handlePurchase}
            onBack={() => setActiveTab('wallet')}
          />
        )}

        {activeTab === 'discover' && (
          <div className="h-full flex flex-col items-center justify-center text-white p-8 text-center bg-zinc-900">
            <h2 className="text-2xl font-bold mb-2 capitalize">{activeTab} Page</h2>
            <p className="text-white/60">This feature is coming soon to connect you with more Ethiopian creators!</p>
            <button 
              onClick={() => setActiveTab('home')}
              className="mt-6 bg-white text-black px-6 py-2 rounded-full font-bold"
            >
              Go Back Home
            </button>
          </div>
        )}
      </main>

      {/* Live Stream Overlay */}
      {activeStream && (
        <LiveStream 
          stream={activeStream} 
          onClose={() => setActiveStream(null)}
          currentUser={CURRENT_USER}
          userBalance={balance}
          onSendGift={handleSendGift}
        />
      )}

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;