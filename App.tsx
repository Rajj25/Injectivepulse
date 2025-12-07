import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { NewsFeed } from './components/NewsFeed';
import { Sidebar } from './components/Sidebar';
import { MOCK_NEWS, MOCK_PRICES } from './utils/mockData';

function App() {
  const [isWalletConnected, setIsWalletConnected] = useState(false);

  const handleConnect = () => {
    setIsWalletConnected(!isWalletConnected);
  };

  const topGainers = [
    MOCK_PRICES.INJ,
    MOCK_PRICES.SEI,
    MOCK_PRICES.TIA,
    MOCK_PRICES.ATOM
  ];

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary/30">
      <Navbar isConnected={isWalletConnected} onConnect={handleConnect} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <Hero injData={MOCK_PRICES.INJ} btcData={MOCK_PRICES.BTC} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <NewsFeed news={MOCK_NEWS} />
          </div>
          
          <div className="lg:col-span-1">
            <Sidebar tokens={topGainers} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
