import React from 'react';
import { ChevronLeft, Phone, Video, CheckCircle2, Settings, RotateCcw } from 'lucide-react';
import { AppConfig } from '../types';

interface ChatHeaderProps {
  config: AppConfig;
  onOpenProfile: () => void;
  onRestartChat: () => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  config,
  onOpenProfile,
  onRestartChat,
}) => {
  return (
    <header className="bg-black/95 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-[#262626] flex-shrink-0 z-20 sticky top-0">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenProfile}
          className="text-white hover:opacity-75 transition-opacity p-1 -ml-1 cursor-pointer"
          aria-label="Voltar"
          title="Ver perfil"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
        </button>

        <button
          onClick={onOpenProfile}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="relative">
            <img
              src={config.avatarUrl}
              alt={config.accountName}
              className="w-10 h-10 rounded-full object-cover border border-[#333] group-hover:scale-105 transition-transform"
              onError={(e) => {
                // Fallback avatar
                (e.target as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=120&auto=format&fit=crop&q=80';
              }}
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-black"></span>
          </div>

          <div>
            <h1 className="font-semibold text-white text-sm flex items-center gap-1.5 leading-tight group-hover:text-blue-400 transition-colors">
              {config.accountName}
              {config.verified && (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3797F0] fill-[#3797F0] text-black" />
              )}
            </h1>
            <p className="text-[11px] text-[#A8A8A8] font-normal leading-none mt-0.5">
              {config.onlineStatus}
            </p>
          </div>
        </button>
      </div>

      <div className="flex items-center gap-3 text-white">
        <button
          id="btn-restart-chat"
          onClick={onRestartChat}
          className="p-2 hover:bg-[#1a1a1a] rounded-full text-neutral-400 hover:text-white transition-colors cursor-pointer"
          title="Reiniciar conversa"
          aria-label="Reiniciar conversa"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <button
          id="btn-audio-call"
          onClick={() => alert('Chamada de áudio iniciada (simulação Instagram)')}
          className="p-1.5 hover:opacity-75 transition-opacity cursor-pointer"
          aria-label="Chamada de áudio"
        >
          <Phone className="w-5 h-5 stroke-[2]" />
        </button>
        <button
          id="btn-video-call"
          onClick={() => alert('Chamada de vídeo iniciada (simulação Instagram)')}
          className="p-1.5 hover:opacity-75 transition-opacity cursor-pointer"
          aria-label="Chamada de vídeo"
        >
          <Video className="w-5 h-5 stroke-[2]" />
        </button>
      </div>
    </header>
  );
};
