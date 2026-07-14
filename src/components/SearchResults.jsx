import { useState } from 'react';
import { Search, Mic, ArrowLeft, ShieldQuestion } from 'lucide-react';
import GoogleLogo from './GoogleLogo';
import { BRANDS, detectBrand } from '../data/brands';

function ResultCard({ brand, onOpenCheckout }) {
  const isRitukumar = brand.key === 'ritukumar';

  const Title = (
    <p className="text-xl text-[#1a0dab] group-hover:underline leading-snug truncate">
      {brand.title}
    </p>
  );

  return (
    <div className="max-w-[600px] group cursor-default">
      <div className="flex items-center gap-3 mb-1">
        <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-xs font-semibold text-gray-500 shrink-0">
          {brand.domain.replace('www.', '')[0].toUpperCase()}
        </div>
        <div className="leading-tight">
          <p className="text-sm text-[#202124]">{brand.domain.replace('www.', '')}</p>
          <p className="text-xs text-[#4d5156]">{brand.displayUrl}</p>
        </div>
      </div>
      {isRitukumar ? (
        <button
          type="button"
          onClick={onOpenCheckout}
          className="text-left cursor-pointer"
        >
          {Title}
        </button>
      ) : (
        <div>{Title}</div>
      )}
      <p className="text-sm text-[#4d5156] mt-1 leading-relaxed">{brand.description}</p>
    </div>
  );
}

export default function SearchResults({ initialQuery, onSearch, onHome, onOpenCheckout }) {
  const [value, setValue] = useState(initialQuery);
  const brand = detectBrand(initialQuery);

  const submit = (e) => {
    e.preventDefault();
    if (value.trim()) onSearch(value);
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="border-b border-gray-200 px-4 sm:px-8 py-4 flex items-center gap-6">
        <button onClick={onHome} className="shrink-0 cursor-pointer" aria-label="Back to Google home">
          <GoogleLogo size="small" />
        </button>
        <form onSubmit={submit} className="flex-1 max-w-[584px]">
          <div className="flex items-center gap-3 w-full border border-gray-200 rounded-full px-4 py-2 shadow-sm hover:shadow-md focus-within:shadow-md transition-shadow">
            <button type="button" onClick={onHome} className="shrink-0 cursor-pointer" aria-label="Back">
              <ArrowLeft className="w-4 h-4 text-gray-400" />
            </button>
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="flex-1 outline-none text-sm text-gray-800"
            />
            <Search className="w-4 h-4 text-[#4285F4] shrink-0 cursor-pointer" onClick={submit} />
            <Mic className="w-4 h-4 text-[#4285F4] shrink-0 cursor-pointer" />
          </div>
        </form>
      </div>

      <div className="px-4 sm:px-8 pt-2 pb-2 text-xs text-[#70757a] max-w-[600px]">
        About {brand ? '128,000' : '3,40,00,000'} results (0.{brand ? '31' : '52'} seconds)
      </div>

      <div className="flex-1 px-4 sm:px-8 py-4">
        {brand ? (
          <ResultCard brand={brand} onOpenCheckout={onOpenCheckout} />
        ) : (
          <div className="max-w-[600px] flex flex-col items-start gap-4">
            <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-4">
              <ShieldQuestion className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm text-gray-700 font-medium">
                  This prototype only simulates results for two demo journeys.
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Try searching one of the brands below to see SBI SafeGuard in action.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <button
                    onClick={() => onSearch('www.littleboxindia.com')}
                    className="text-xs px-3 py-1.5 rounded-full border border-gray-300 bg-white hover:bg-gray-100 text-gray-700 cursor-pointer"
                  >
                    www.littleboxindia.com
                  </button>
                  <button
                    onClick={() => onSearch('www.ritukumar.com')}
                    className="text-xs px-3 py-1.5 rounded-full border border-gray-300 bg-white hover:bg-gray-100 text-gray-700 cursor-pointer"
                  >
                    www.ritukumar.com
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
