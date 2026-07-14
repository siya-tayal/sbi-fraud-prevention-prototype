import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Lock,
  QrCode,
  Smartphone,
  Landmark,
  ShieldCheck,
  Loader2,
  CheckCircle2,
} from 'lucide-react';

const TABS = [
  { key: 'upi', label: 'UPI ID Transfer', icon: Smartphone },
  { key: 'qr', label: 'QR Code Scan', icon: QrCode },
  { key: 'bank', label: 'Direct Account Transfer', icon: Landmark },
];

const SCAN_DURATION = 1400;

export default function CheckoutPage({ brand, onBack }) {
  const [activeTab, setActiveTab] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [scanStatus, setScanStatus] = useState('idle'); // idle | scanning | verified
  const [paid, setPaid] = useState(false);
  const timerRef = useRef(null);

  const startScan = () => {
    if (scanStatus === 'scanning' || scanStatus === 'verified') return;
    setScanStatus('scanning');
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setScanStatus('verified'), SCAN_DURATION);
  };

  const resetScan = () => {
    clearTimeout(timerRef.current);
    setScanStatus('idle');
  };

  useEffect(() => {
    resetScan();
    setPaid(false);
    return () => clearTimeout(timerRef.current);
  }, [activeTab]);

  useEffect(() => {
    if (activeTab !== 'upi') return;
    if (scanStatus === 'verified') return;
    clearTimeout(timerRef.current);
    if (upiId.includes('@') && upiId.length >= 6) {
      setScanStatus('scanning');
      timerRef.current = setTimeout(() => setScanStatus('verified'), SCAN_DURATION);
    } else {
      setScanStatus('idle');
    }
    return () => clearTimeout(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [upiId, activeTab]);

  useEffect(() => {
    if (activeTab !== 'bank') return;
    if (scanStatus === 'verified') return;
    clearTimeout(timerRef.current);
    if (accountNumber.length >= 9 && ifsc.length >= 11) {
      setScanStatus('scanning');
      timerRef.current = setTimeout(() => setScanStatus('verified'), SCAN_DURATION);
    } else {
      setScanStatus('idle');
    }
    return () => clearTimeout(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountNumber, ifsc, activeTab]);

  const canPay = scanStatus === 'verified';

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      <div className="border-b border-gray-200 bg-white px-4 sm:px-8 py-4 flex items-center gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to results
        </button>
        <div className="h-5 w-px bg-gray-200" />
        <p className="text-lg tracking-wide text-gray-800" style={{ fontFamily: 'Georgia, serif' }}>
          RITU KUMAR
        </p>
        <div className="ml-auto flex items-center gap-1.5 text-xs text-green-700">
          <Lock className="w-3.5 h-3.5" />
          Secure Checkout (Simulated)
        </div>
      </div>

      <div className="flex-1 px-4 sm:px-8 py-8 flex justify-center">
        <div className="w-full max-w-3xl grid sm:grid-cols-[1.1fr_1.4fr] gap-6">
          <div className="bg-white rounded-xl border border-gray-200 p-5 h-fit">
            <p className="text-xs uppercase tracking-wide text-gray-400 mb-3">Order Summary</p>
            <div className="flex gap-3">
              <div className="w-16 h-20 rounded-lg bg-gradient-to-br from-rose-100 to-amber-100 shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-800 leading-snug">
                  Embroidered Anarkali Kurta Set
                </p>
                <p className="text-xs text-gray-400 mt-1">Size: M &middot; Qty: 1</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span>₹12,499</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-gray-900 font-semibold pt-1.5 border-t border-gray-100">
                <span>Total</span>
                <span>₹12,499</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            {paid ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 gap-3">
                <CheckCircle2 className="w-14 h-14 text-green-500" />
                <p className="text-lg font-semibold text-gray-800">Payment Successful</p>
                <p className="text-sm text-gray-500">(Simulated) ₹12,499 paid via {TABS.find((t) => t.key === activeTab)?.label}</p>
                <button
                  onClick={onBack}
                  className="mt-4 text-sm px-4 py-2 rounded-lg bg-[#041e64] text-white hover:bg-[#062a85] cursor-pointer"
                >
                  Back to search results
                </button>
              </div>
            ) : (
              <>
                <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-5">
                  {TABS.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`flex-1 flex items-center justify-center gap-1.5 text-xs font-medium px-2 py-2 rounded-md cursor-pointer transition-colors ${
                          activeTab === tab.key
                            ? 'bg-white shadow-sm text-[#041e64]'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {activeTab === 'upi' && (
                  <div>
                    <label className="text-xs font-medium text-gray-600">UPI ID</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@okbank"
                      className="mt-1.5 w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#041e64] focus:ring-1 focus:ring-[#041e64]"
                    />
                  </div>
                )}

                {activeTab === 'qr' && (
                  <div className="flex flex-col items-center">
                    <div
                      onMouseEnter={startScan}
                      className="w-40 h-40 rounded-lg border border-gray-200 bg-white p-2 grid grid-cols-5 grid-rows-5 gap-0.5 cursor-pointer relative overflow-hidden"
                    >
                      {Array.from({ length: 25 }).map((_, i) => (
                        <div
                          key={i}
                          className={(i * 7) % 3 === 0 ? 'bg-gray-900 rounded-[1px]' : 'bg-transparent'}
                        />
                      ))}
                      {scanStatus === 'scanning' && (
                        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-blue-400/50 to-transparent animate-scan-sweep" />
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-2">Hover over the QR to scan destination</p>
                  </div>
                )}

                {activeTab === 'bank' && (
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-gray-600">Account Number</label>
                      <input
                        type="text"
                        value={accountNumber}
                        onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))}
                        placeholder="XXXXXXXXXXXX"
                        className="mt-1.5 w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#041e64] focus:ring-1 focus:ring-[#041e64]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-600">IFSC Code</label>
                      <input
                        type="text"
                        value={ifsc}
                        onChange={(e) => setIfsc(e.target.value.toUpperCase())}
                        placeholder="SBIN0001234"
                        className="mt-1.5 w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#041e64] focus:ring-1 focus:ring-[#041e64]"
                      />
                    </div>
                  </div>
                )}

                <div className="mt-4 min-h-[52px]">
                  {scanStatus === 'scanning' && (
                    <div className="flex items-center gap-2 text-xs text-blue-700 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2.5 animate-fade-in">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      SBI SecureScan is verifying this payment destination&hellip;
                    </div>
                  )}
                  {scanStatus === 'verified' && (
                    <div className="flex items-start gap-2 text-xs text-green-800 bg-green-50 border border-green-200 rounded-lg px-3 py-2.5 animate-fade-in">
                      <ShieldCheck className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                      <span>
                        <span className="font-semibold">SBI Verified Destination:</span>{' '}
                        Destination account, UPI registration, and QR integrity
                        checked. Safe to pay. Stopping fraud at the point of intent.
                      </span>
                    </div>
                  )}
                  {scanStatus === 'idle' && (
                    <div className="flex items-center gap-2 text-xs text-gray-400 px-1">
                      Enter payment details to run SBI SecureScan.
                    </div>
                  )}
                </div>

                <button
                  disabled={!canPay}
                  onClick={() => setPaid(true)}
                  className={`mt-3 w-full text-sm font-medium py-2.5 rounded-lg transition-colors ${
                    canPay
                      ? 'bg-[#041e64] text-white hover:bg-[#062a85] cursor-pointer'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Pay Now &middot; ₹12,499
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
