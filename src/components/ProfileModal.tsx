import React from 'react';
import { X, CheckCircle2, Grid3X3, Film, Bookmark, ExternalLink } from 'lucide-react';
import { AppConfig } from '../types';

interface ProfileModalProps {
  config: AppConfig;
  isOpen: boolean;
  onClose: () => void;
  onGoToSales: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  config,
  isOpen,
  onClose,
  onGoToSales,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-pop-in">
      <div className="bg-[#121212] border border-[#262626] rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto no-scrollbar relative shadow-2xl flex flex-col">
        {/* Top Header */}
        <div className="sticky top-0 bg-[#121212]/95 backdrop-blur-md px-4 py-3 border-b border-[#262626] flex items-center justify-between z-10">
          <div className="flex items-center gap-1.5 font-semibold text-white text-base">
            {config.accountName}
            {config.verified && (
              <CheckCircle2 className="w-4 h-4 text-[#3797F0] fill-[#3797F0] text-black" />
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-full hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Details */}
        <div className="p-5">
          <div className="flex items-center gap-6 mb-4">
            <div className="relative w-20 h-20 flex-shrink-0 p-0.5 rounded-full bg-gradient-to-tr from-[#FFD600] via-[#FF0069] to-[#D300C5]">
              <div className="bg-black p-0.5 rounded-full w-full h-full">
                <img
                  src={config.avatarUrl}
                  alt={config.accountName}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>

            <div className="flex-1 grid grid-cols-3 text-center gap-2">
              <div>
                <div className="font-bold text-white text-sm">{config.postsCount}</div>
                <div className="text-[11px] text-neutral-400">publicações</div>
              </div>
              <div>
                <div className="font-bold text-white text-sm">{config.followersCount}</div>
                <div className="text-[11px] text-neutral-400">seguidores</div>
              </div>
              <div>
                <div className="font-bold text-white text-sm">214</div>
                <div className="text-[11px] text-neutral-400">seguindo</div>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold text-white text-sm flex items-center gap-1">
              Noskill Sensi Oficial
            </h3>
            <span className="inline-block text-xs text-neutral-400 font-normal">
              {config.category}
            </span>
            <p className="text-xs text-neutral-200 mt-1 leading-relaxed">
              🎯 A melhor sensibilidade & calibrador para mobile.
              <br />
              🛡️ 100% Seguro, Anti-Ban & Testado.
              <br />
              ⚡ Suba capa com qualquer arma sem esforço.
            </p>
            <button
              onClick={onGoToSales}
              className="text-[#3797F0] text-xs font-medium flex items-center gap-1 mt-1.5 hover:underline"
            >
              <ExternalLink className="w-3.5 h-3.5" /> {config.salesPageUrl.replace('https://', '')}
            </button>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 mb-6">
            <button
              onClick={onGoToSales}
              className="bg-[#3797F0] hover:bg-blue-600 active:scale-95 text-white font-semibold py-2 rounded-lg text-xs transition-all text-center"
            >
              Acessar Site Oficial
            </button>
            <button
              onClick={onClose}
              className="bg-[#262626] hover:bg-[#333] active:scale-95 text-white font-semibold py-2 rounded-lg text-xs transition-all text-center"
            >
              Conversar no Direct
            </button>
          </div>

          {/* Tab navigation */}
          <div className="flex border-t border-[#262626] pt-2 mb-4 justify-around text-neutral-400">
            <button className="text-white py-1 flex items-center gap-1 text-xs border-b-2 border-white pb-2">
              <Grid3X3 className="w-4 h-4" />
              <span>Posts</span>
            </button>
            <button className="py-1 flex items-center gap-1 text-xs hover:text-neutral-200">
              <Film className="w-4 h-4" />
              <span>Reels</span>
            </button>
            <button className="py-1 flex items-center gap-1 text-xs hover:text-neutral-200">
              <Bookmark className="w-4 h-4" />
              <span>Salvos</span>
            </button>
          </div>

          {/* Mock Post Grid */}
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { title: 'Full Capa 99%', views: '142k' },
              { title: 'Anti-Recoil 2.0', views: '98k' },
              { title: 'iPhone & Android', views: '210k' },
              { title: 'Config VIP', views: '88k' },
              { title: 'Feedback Clientes', views: '320k' },
              { title: 'Atualização Nova', views: '175k' },
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={onGoToSales}
                className="aspect-square bg-neutral-900 rounded-md relative group overflow-hidden cursor-pointer border border-neutral-800 flex flex-col justify-end p-2"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-2 group-hover:scale-105 transition-transform">
                  <span className="text-[10px] font-semibold text-white leading-tight">
                    {item.title}
                  </span>
                  <span className="text-[9px] text-blue-400">▶ {item.views}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
