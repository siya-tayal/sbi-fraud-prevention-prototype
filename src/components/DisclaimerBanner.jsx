import { AlertTriangle } from 'lucide-react';

export default function DisclaimerBanner() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-amber-100 border-b border-amber-300 text-amber-900 text-xs sm:text-sm px-3 py-1.5 flex items-center justify-center gap-2 text-center">
      <AlertTriangle className="w-4 h-4 shrink-0" />
      <span>
        <strong>DISCLAIMER:</strong> This is a conceptual prototype for
        demonstration purposes and is <strong>NOT</strong> the real Google
        Search engine.
      </span>
    </div>
  );
}
