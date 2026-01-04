import React, { useState } from 'react';
import { AppState, PerspectiveResponse } from './types';
import { generatePerspective } from './services/geminiService';
import VoidInput from './components/VoidInput';
import PerspectiveCard from './components/PerspectiveCard';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [perspective, setPerspective] = useState<PerspectiveResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmission = async (complaint: string) => {
    setState(AppState.THINKING);
    setErrorMsg(null);
    try {
      const result = await generatePerspective(complaint);
      setPerspective(result);
      setState(AppState.ENLIGHTENED);
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message || "An unknown error occurred.");
      setState(AppState.ERROR);
    }
  };

  const handleReset = () => {
    setState(AppState.IDLE);
    setPerspective(null);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-void-950 text-gray-300 flex flex-col font-sans selection:bg-void-accent selection:text-white">
      {/* Header */}
      <header className="p-6 md:p-10 border-b border-void-800 flex justify-center sticky top-0 bg-void-950/90 backdrop-blur-md z-50">
        <div className="cursor-pointer text-center" onClick={handleReset}>
          <h1 className="text-2xl md:text-3xl font-black tracking-tighter text-white uppercase">
            Thoughts <span className="text-void-accent">&</span> Prayers
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center p-6 w-full max-w-6xl mx-auto relative">
        
        {/* Background Ambient Effect */}
        {state === AppState.IDLE && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
             <div className="w-[500px] h-[500px] bg-red-900 rounded-full blur-[150px] animate-pulse-slow"></div>
          </div>
        )}

        {state === AppState.IDLE && (
          <div className="z-10 w-full animate-fade-in">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 tracking-tight">
                Your problems aren't problems.
              </h2>
              <p className="text-xl md:text-2xl text-gray-500 font-light leading-relaxed">
                While you forgot your password, a bomb came through someone's apartment building.
              </p>
            </div>
            <VoidInput onSubmit={handleSubmission} isLoading={false} />
          </div>
        )}

        {state === AppState.THINKING && (
          <div className="flex flex-col items-center justify-center space-y-8 z-10">
            <div className="relative w-16 h-16">
               <div className="absolute inset-0 border-t-2 border-void-accent rounded-full animate-spin"></div>
            </div>
            <div className="text-center">
              <p className="text-sm font-mono text-gray-500 uppercase tracking-widest">
                Calculating Privilege...
              </p>
            </div>
          </div>
        )}

        {state === AppState.ENLIGHTENED && perspective && (
          <PerspectiveCard data={perspective} onReset={handleReset} />
        )}

        {state === AppState.ERROR && (
          <div className="text-center max-w-md mx-auto z-10 bg-void-900 p-8 border border-red-900 rounded-sm">
             <h2 className="text-void-accent text-xl mb-4 font-bold uppercase">Error</h2>
             <p className="text-gray-400 mb-8">{errorMsg}</p>
             <button 
               onClick={handleReset}
               className="bg-white text-black px-6 py-2 uppercase font-bold hover:bg-gray-300 transition-colors text-sm"
             >
               Try Again
             </button>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="p-6 text-center border-t border-void-800 text-[10px] text-gray-700 font-mono uppercase tracking-widest">
        <p>curing toxic positivity since 2025</p>
      </footer>
    </div>
  );
};

export default App;