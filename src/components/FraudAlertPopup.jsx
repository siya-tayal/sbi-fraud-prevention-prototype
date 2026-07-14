import { AlertTriangle, BadgeCheck, PhoneOff, ShieldAlert, X } from 'lucide-react';

export default function FraudAlertPopup({ brand, onProceed, onReport, onClose }) {
  return (
    <div className="fixed top-24 right-4 z-50 w-[340px] sm:w-[380px] animate-slide-in-right">
      <div className="rounded-xl shadow-2xl border border-amber-300 bg-white overflow-hidden">
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 flex items-start gap-2.5">
          <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-bold text-amber-900 leading-tight">
              SBI SafeGuard: High Dispute Risk Alert
            </p>
            <p className="text-[11px] text-amber-700 mt-0.5">{brand.domain}</p>
          </div>
          <button
            onClick={onClose}
            className="text-amber-500 hover:text-amber-700 cursor-pointer shrink-0"
            aria-label="Dismiss alert"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 py-3 space-y-3">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
            <p className="text-xs text-gray-700 leading-relaxed">
              <span className="font-semibold">Warning:</span> This platform has
              registered{' '}
              <span className="font-semibold text-red-600">
                {brand.disputeCount} ongoing
              </span>{' '}
              customer delivery/refund disputes within the last 6 months.
            </p>
          </div>

          <div className="flex items-start gap-2.5">
            <BadgeCheck className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
            <p className="text-xs text-gray-700 leading-relaxed">
              <span className="font-semibold">Entity Verification:</span>{' '}
              Legitimately registered under the Ministry of Corporate Affairs
              (MCA) / Companies Act.
            </p>
          </div>

          <div className="flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-100 px-2.5 py-2">
            <PhoneOff className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
            <p className="text-xs text-red-700 leading-relaxed">
              <span className="font-semibold">Critical Alert:</span> No valid
              customer support email or operational contact number is
              currently indexed or listed for this merchant destination.
            </p>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={onProceed}
              className="flex-1 text-xs font-medium px-3 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              Proceed with Caution
            </button>
            <button
              onClick={onReport}
              className="flex-1 text-xs font-medium px-3 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 cursor-pointer transition-colors"
            >
              Report Merchant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
