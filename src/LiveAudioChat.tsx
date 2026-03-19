import React from 'react';
import { motion } from 'motion/react';
import { Mic, MicOff, Loader2, Volume2 } from 'lucide-react';
import { useLiveAPI } from './useLiveAPI';

export function LiveAudioChat() {
  const { isConnected, isConnecting, isSpeaking, error, connect, disconnect } = useLiveAPI();

  return (
    <div className="fixed bottom-24 right-8 z-50 flex flex-col items-end gap-4">
      {error && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-2 rounded-lg text-sm shadow-lg backdrop-blur-md">
          {error}
        </div>
      )}
      
      {isConnected && (
        <motion.div 
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="bg-black/80 border border-neon-green/30 p-4 rounded-2xl shadow-[0_0_30px_rgba(57,255,20,0.15)] backdrop-blur-md flex items-center gap-4"
        >
          <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-neon-green/10">
            {isSpeaking ? (
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute inset-0 rounded-full bg-neon-green/20"
              />
            ) : null}
            <Volume2 className={`w-6 h-6 ${isSpeaking ? 'text-neon-green' : 'text-gray-400'}`} />
          </div>
          <div>
            <p className="text-sm font-bold text-white">AI Assistant</p>
            <p className="text-xs text-gray-400">
              {isSpeaking ? 'Speaking...' : 'Listening...'}
            </p>
          </div>
        </motion.div>
      )}

      <button
        onClick={isConnected ? disconnect : connect}
        disabled={isConnecting}
        className={`group relative flex items-center justify-center w-16 h-16 rounded-full shadow-2xl transition-all duration-300 ${
          isConnected 
            ? 'bg-red-500 hover:bg-red-600 text-white' 
            : 'bg-neon-green hover:bg-[#32e612] text-black glow-button'
        }`}
      >
        {isConnecting ? (
          <Loader2 className="w-6 h-6 animate-spin" />
        ) : isConnected ? (
          <MicOff className="w-6 h-6" />
        ) : (
          <Mic className="w-6 h-6" />
        )}
        
        {!isConnected && !isConnecting && (
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-black px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl">
            Talk to AI!
          </span>
        )}
      </button>
    </div>
  );
}
