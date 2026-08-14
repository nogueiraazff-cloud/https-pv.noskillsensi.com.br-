import React from 'react';

interface TypingIndicatorProps {
  avatarUrl: string;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({ avatarUrl }) => {
  return (
    <div className="flex items-end self-start space-x-2 my-1.5 animate-pop-in">
      <img
        src={avatarUrl}
        alt="Bot"
        className="w-7 h-7 rounded-full flex-shrink-0 object-cover border border-[#333]"
        onError={(e) => {
          (e.target as HTMLImageElement).src =
            'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=120&auto=format&fit=crop&q=80';
        }}
      />
      <div className="bg-[#262626] px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1.5 border border-[#303030]/60 shadow-sm">
        <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
        <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
        <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce"></span>
      </div>
    </div>
  );
};
