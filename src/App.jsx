import { useEffect, useState } from 'react';
import DisclaimerBanner from './components/DisclaimerBanner';
import ExtensionWidget from './components/ExtensionWidget';
import GoogleHome from './components/GoogleHome';
import SearchResults from './components/SearchResults';
import FraudAlertPopup from './components/FraudAlertPopup';
import CheckoutPage from './components/CheckoutPage';
import { BRANDS, detectBrand } from './data/brands';
import { CheckCircle2, MegaphoneOff } from 'lucide-react';

function App() {
  const [view, setView] = useState('home'); // 'home' | 'results' | 'checkout'
  const [query, setQuery] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [toast, setToast] = useState(null);

  const brand = detectBrand(query);

  const handleSearch = (q) => {
    setQuery(q);
    setShowAlert(false);
    setToast(null);
    setView('results');
  };

  const goHome = () => {
    setView('home');
    setQuery('');
    setShowAlert(false);
    setToast(null);
  };

  useEffect(() => {
    if (view === 'results' && brand?.key === 'littlebox') {
      const t = setTimeout(() => setShowAlert(true), 2000);
      return () => clearTimeout(t);
    }
  }, [view, brand?.key]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <div className="min-h-screen flex flex-col bg-white pt-8">
      <DisclaimerBanner />
      <ExtensionWidget />

      {view === 'home' && <GoogleHome onSearch={handleSearch} />}

      {view === 'results' && (
        <SearchResults
          initialQuery={query}
          onSearch={handleSearch}
          onHome={goHome}
          onOpenCheckout={() => setView('checkout')}
        />
      )}

      {view === 'checkout' && (
        <CheckoutPage brand={BRANDS.ritukumar} onBack={() => setView('results')} />
      )}

      {view === 'results' && showAlert && brand?.key === 'littlebox' && (
        <FraudAlertPopup
          brand={brand}
          onClose={() => setShowAlert(false)}
          onProceed={() => {
            setShowAlert(false);
            setToast({
              icon: MegaphoneOff,
              text: 'Proceeding with caution. SBI SafeGuard will keep monitoring this session.',
            });
          }}
          onReport={() => {
            setShowAlert(false);
            setToast({
              icon: CheckCircle2,
              text: 'Merchant reported to SBI fraud analysts. Thank you for helping keep shoppers safe.',
            });
          }}
        />
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in">
          <div className="flex items-center gap-2.5 bg-[#041e64] text-white text-sm px-4 py-3 rounded-full shadow-xl max-w-md">
            <toast.icon className="w-4 h-4 shrink-0" />
            <span>{toast.text}</span>
          </div>
        </div>
      )}

      {view === 'home' && (
        <footer className="border-t border-gray-200 bg-gray-50">
          <div className="px-8 py-3 text-sm text-gray-500 border-b border-gray-200">India</div>
          <div className="px-8 py-3 flex flex-col sm:flex-row justify-between gap-2 text-sm text-gray-500">
            <div className="flex gap-6">
              <span className="hover:underline cursor-pointer">About</span>
              <span className="hover:underline cursor-pointer">Advertising</span>
              <span className="hover:underline cursor-pointer">Business</span>
            </div>
            <div className="flex gap-6">
              <span className="hover:underline cursor-pointer">Privacy</span>
              <span className="hover:underline cursor-pointer">Terms</span>
              <span className="hover:underline cursor-pointer">Settings</span>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;
