import { useState } from 'react';
import { ShieldCheck, X, Power, Radar, FileWarning, Fingerprint } from 'lucide-react';

export default function ExtensionWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed top-10 right-4 z-50 flex flex-col items-end gap-2">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle SBI SafeGuard extension panel"
        className={`relative w-10 h-10 rounded-full flex items-center justify-center shadow-md border transition-all cursor-pointer ${
          open
            ? 'bg-[#041e64] border-[#041e64] scale-105'
            : 'bg-white border-gray-300 hover:border-[#041e64] hover:scale-105'
        }`}
      >
        {!open && <span className="absolute inset-0 rounded-full animate-pulse-ring" />}
        <ShieldCheck
          className={`w-5 h-5 ${open ? 'text-white' : 'text-[#041e64]'}`}
          strokeWidth={2.25}
        />
      </button>

      {open && (
        <div className="w-80 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden animate-fade-in">
          <div className="bg-[#041e64] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-[#041e64]" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-white text-sm font-semibold leading-tight">SBI SafeGuard</p>
                <p className="text-blue-200 text-[11px] leading-tight">Browser Extension</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-blue-200 hover:text-white cursor-pointer"
              aria-label="Close panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="px-4 py-3 space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-green-50 border border-green-200 px-3 py-2">
              <div className="flex items-center gap-2">
                <Power className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-800 font-medium">Protection Active</span>
              </div>
              <span className="w-2 h-2 rounded-full bg-green-500" />
            </div>

            <p className="text-xs text-gray-500 leading-relaxed">
              SBI SafeGuard scans merchant sites and payment destinations in
              real time, flagging fraud risk before you click, checkout, or
              pay &mdash; stopping fraud at the point of intent.
            </p>

            <div className="space-y-2">
              <div className="flex items-start gap-2.5">
                <Radar className="w-4 h-4 text-[#041e64] mt-0.5 shrink-0" />
                <p className="text-xs text-gray-700">
                  <span className="font-semibold">Merchant Risk Scan</span> &mdash;
                  checks dispute history and MCA registration on every search result.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <Fingerprint className="w-4 h-4 text-[#041e64] mt-0.5 shrink-0" />
                <p className="text-xs text-gray-700">
                  <span className="font-semibold">SecureScan Payments</span> &mdash;
                  verifies UPI IDs, QR codes, and account destinations pre-transaction.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <FileWarning className="w-4 h-4 text-[#041e64] mt-0.5 shrink-0" />
                <p className="text-xs text-gray-700">
                  <span className="font-semibold">One-click Reporting</span> &mdash;
                  flag suspicious merchants directly to SBI fraud analysts.
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[11px] text-gray-400">v1.2.0 &middot; Prototype</span>
              <span className="text-[11px] text-gray-400">State Bank of India</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
