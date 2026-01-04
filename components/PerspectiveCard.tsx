import React, { useState } from 'react';
import { PerspectiveResponse } from '../types';
import DataVisuals from './InsignificanceChart';

interface PerspectiveCardProps {
  data: PerspectiveResponse;
  onReset: () => void;
}

const PerspectiveCard: React.FC<PerspectiveCardProps> = ({ data, onReset }) => {
  const [copied, setCopied] = useState(false);

  // Prepare share content
  const shareText = `I complained about "${data.complaint}". Turns out, while I whined, ${data.comparisonStats[0].value.toLocaleString()} people dealt with ${data.comparisonStats[0].label}. I am ${data.privilegePercentage}% privileged. #ThoughtsAndPrayers`;
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopy = () => {
    navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    {
      name: 'X',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`
    },
    {
      name: 'Facebook',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.971.95-2.971 3.594v.952h4.978l-.771 3.667h-4.207v7.98C19.61 22.844 24 17.755 24 11.691 24 5.23 18.627 0 12 0S0 5.23 0 11.691c0 6.064 4.388 11.153 10.999 12h-.096l-1.802-.009z" />
        </svg>
      ),
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto mt-8 animate-fade-in-up mb-20">
      <div className="bg-void-900 border border-void-700 shadow-2xl relative overflow-hidden">
        {/* Toxic Header Line */}
        <div className="w-full h-2 bg-gradient-to-r from-red-900 via-red-600 to-red-900"></div>
        
        <div className="p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Column: The Verbal Abuse */}
            <div className="flex flex-col space-y-8">
              <div className="bg-black/40 p-6 border-l-4 border-void-accent">
                <h4 className="text-gray-500 uppercase text-xs tracking-[0.3em] mb-2">You Whined:</h4>
                <p className="text-gray-300 italic text-lg">"{data.complaint}"</p>
              </div>

              <div>
                <h4 className="text-red-500 uppercase text-xs tracking-[0.3em] mb-4 font-bold animate-pulse">Reality Check:</h4>
                <p className="text-2xl md:text-3xl font-serif text-white leading-tight">
                  {data.contrast}
                </p>
              </div>

              <div className="py-6 border-y border-dashed border-void-700">
                 <p className="text-lg font-mono text-void-accent font-bold text-center">
                   ✨ {data.conclusion} ✨
                 </p>
              </div>

              <div className="bg-gray-900 p-4 rounded text-center">
                 <p className="text-xs text-gray-500 mb-1">YOUR PROBLEM'S SIGNIFICANCE SCORE</p>
                 <p className="text-4xl font-mono text-gray-700">{data.significanceScore.toFixed(8)}</p>
                 <p className="text-xs text-red-900 mt-1 uppercase font-bold">Rounding Error Detected</p>
              </div>
            </div>

            {/* Right Column: The Data Shame */}
            <div className="flex flex-col space-y-8">
               <h4 className="text-center text-gray-400 text-xs uppercase tracking-[0.3em]">Objective Proof of Your Drama</h4>
               
               <DataVisuals 
                  userScore={data.significanceScore} 
                  comparisonStats={data.comparisonStats} 
                  privilege={data.privilegePercentage} 
               />
               
               <div className="flex flex-col gap-4 pt-4 border-t border-void-800 mt-4">
                 <div className="flex gap-4">
                   <button 
                     onClick={handleCopy}
                     className={`flex-1 py-4 border border-void-700 transition-all duration-300 text-xs uppercase tracking-[0.2em] font-bold ${copied ? 'bg-green-900 text-green-100 border-green-700' : 'bg-black text-gray-400 hover:bg-void-800'}`}
                   >
                     {copied ? 'Copied' : 'Copy Analysis'}
                   </button>
                   
                   <button 
                     onClick={onReset}
                     className="flex-1 py-4 bg-void-accent text-white hover:bg-red-700 transition-all duration-300 text-xs uppercase tracking-[0.2em] font-bold shadow-[0_0_15px_rgba(220,38,38,0.5)] hover:shadow-[0_0_25px_rgba(220,38,38,0.7)]"
                   >
                     Validate Me Again
                   </button>
                 </div>

                 <div className="flex flex-col items-center mt-2">
                    <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-3">Broadcast Your Entitlement</p>
                    <div className="flex gap-4">
                        {socialLinks.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => window.open(link.url, '_blank', 'width=600,height=400')}
                                className="p-3 bg-black border border-void-700 text-gray-500 hover:text-white hover:border-white hover:bg-void-800 hover:shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-300 rounded-full"
                                title={`Share on ${link.name}`}
                            >
                                {link.icon}
                            </button>
                        ))}
                    </div>
                 </div>
               </div>
            </div>

          </div>
        </div>
        
        {/* Footer of Card */}
        <div className="bg-black/50 p-2 text-center border-t border-void-800">
            <p className="text-[10px] text-gray-600 font-mono">DATA SOURCE: THE COLD HARD TRUTH v2.5</p>
        </div>
      </div>
    </div>
  );
};

export default PerspectiveCard;