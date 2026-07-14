import { useState } from 'react';
import { Search, Mic, Camera } from 'lucide-react';
import GoogleLogo from './GoogleLogo';

export default function GoogleHome({ onSearch }) {
  const [value, setValue] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (value.trim()) onSearch(value);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 -mt-16">
      <div className="mb-8">
        <GoogleLogo />
      </div>

      <form onSubmit={submit} className="w-full max-w-[584px]">
        <div className="flex items-center gap-3 w-full border border-gray-200 rounded-full px-4 py-3 shadow-sm hover:shadow-md focus-within:shadow-md transition-shadow">
          <Search className="w-5 h-5 text-gray-400 shrink-0" />
          <input
            autoFocus
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Search Google or type a URL"
            className="flex-1 outline-none text-base text-gray-800 placeholder:text-gray-400"
          />
          <Mic className="w-5 h-5 text-[#4285F4] shrink-0 cursor-pointer" />
          <Camera className="w-5 h-5 text-[#4285F4] shrink-0 cursor-pointer" />
        </div>

        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            type="submit"
            className="bg-gray-50 hover:bg-gray-100 hover:shadow border border-gray-50 text-sm text-gray-700 px-4 py-2 rounded cursor-pointer transition-colors"
          >
            Google Search
          </button>
          <button
            type="button"
            onClick={() => onSearch(value || 'I’m Feeling Lucky')}
            className="bg-gray-50 hover:bg-gray-100 hover:shadow border border-gray-50 text-sm text-gray-700 px-4 py-2 rounded cursor-pointer transition-colors"
          >
            I'm Feeling Lucky
          </button>
        </div>
      </form>

      <p className="text-sm text-gray-500 mt-10">
        Try searching{' '}
        <button
          type="button"
          onClick={() => onSearch('www.littleboxindia.com')}
          className="text-[#1a0dab] hover:underline cursor-pointer"
        >
          www.littleboxindia.com
        </button>{' '}
        or{' '}
        <button
          type="button"
          onClick={() => onSearch('www.ritukumar.com')}
          className="text-[#1a0dab] hover:underline cursor-pointer"
        >
          www.ritukumar.com
        </button>
      </p>

      <div className="mt-6 text-sm text-gray-600">
        Google offered in:{' '}
        <span className="text-[#1a0dab] cursor-pointer hover:underline">हिन्दी</span>{' '}
        <span className="text-[#1a0dab] cursor-pointer hover:underline">বাংলা</span>{' '}
        <span className="text-[#1a0dab] cursor-pointer hover:underline">తెలుగు</span>{' '}
        <span className="text-[#1a0dab] cursor-pointer hover:underline">मराठी</span>{' '}
        <span className="text-[#1a0dab] cursor-pointer hover:underline">தமிழ்</span>
      </div>
    </div>
  );
}
