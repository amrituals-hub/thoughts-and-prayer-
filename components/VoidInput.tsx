import React, { useState, useCallback } from 'react';

interface VoidInputProps {
  onSubmit: (text: string) => void;
  isLoading: boolean;
}

const VoidInput: React.FC<VoidInputProps> = ({ onSubmit, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSubmit(text);
    }
  }, [text, isLoading, onSubmit]);

  return (
    <div className="w-full max-w-xl mx-auto mt-10">
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <label htmlFor="complaint" className="text-void-accent text-xs uppercase tracking-[0.2em] font-bold text-center">
          What is bothering you?
        </label>
        <div className="relative">
          <textarea
            id="complaint"
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={isLoading}
            placeholder="e.g. My latte was cold, the Wi-Fi is spotty, my package is late..."
            className="w-full bg-void-900 border border-void-accent text-gray-200 p-6 h-32 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all duration-300 resize-none font-mono text-lg rounded-sm disabled:opacity-50 placeholder-void-700 text-center"
          />
        </div>
        
        <button
          type="submit"
          disabled={!text.trim() || isLoading}
          className="self-center px-10 py-4 bg-black border border-white text-white hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-[0.2em] text-xs font-bold disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
        >
          {isLoading ? 'Processing...' : 'Gain Perspective'}
        </button>
      </form>
    </div>
  );
};

export default VoidInput;