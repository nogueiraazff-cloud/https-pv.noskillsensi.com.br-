import React from 'react';
import { AppConfig } from '../types';

interface ProfileCardProps {
  config: AppConfig;
  onOpenProfile: () => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ config, onOpenProfile }) => {
  return (
    <div className="text-center my-6 flex-shrink-0 flex flex-col items-center animate-fade-in">
      <div className="relative w-24 h-24 mx-auto mb-2.5 p-[2.5px] rounded-full bg-gradient-to-tr from-[#FFD600] via-[#FF0069] to-[#D300C5] shadow-lg">
        <div className="bg-black p-0.5 rounded-full w-full h-full">
          <img
            src={config.avatarUrl}
            alt={config.accountName}
            className="w-full h-full rounded-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=120&auto=format&fit=crop&q=80';
            }}
          />
        </div>
      </div>
      <h2 className="font-semibold text-white text-base tracking-tight flex items-center gap-1">
        {config.accountName}
      </h2>
      <p className="text-xs text-neutral-400 mt-0.5">{config.category}</p>
      <p className="text-xs text-neutral-500 mt-1">
        {config.followersCount} seguidores • {config.postsCount} publicações
      </p>
      <button
        id="btn-view-profile"
        onClick={onOpenProfile}
        className="mt-3 bg-[#262626] hover:bg-[#333333] active:scale-95 text-white text-xs font-semibold px-5 py-2 rounded-lg transition-all duration-150 border border-neutral-800 cursor-pointer"
      >
        Ver perfil
      </button>
    </div>
  );
};
