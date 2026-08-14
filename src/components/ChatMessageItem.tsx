import React from 'react';
import { MessageItem } from '../types';

interface ChatMessageItemProps {
  message: MessageItem;
  avatarUrl: string;
}

export const ChatMessageItem: React.FC<ChatMessageItemProps> = ({
  message,
  avatarUrl,
}) => {
  if (message.sender === 'user') {
    return (
      <div className="flex justify-end self-end my-1 animate-pop-in max-w-[85%] sm:max-w-xs ml-auto">
        <div className="bg-[#3797F0] px-4 py-2.5 rounded-2xl rounded-br-sm text-white text-sm shadow-sm select-none break-words">
          <p>{message.text}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-end self-start space-x-2 my-1 animate-pop-in max-w-[92%] sm:max-w-md">
      <img
        src={avatarUrl}
        alt="Avatar"
        className="w-7 h-7 rounded-full flex-shrink-0 object-cover border border-[#333] mb-0.5"
        onError={(e) => {
          (e.target as HTMLImageElement).src =
            'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=120&auto=format&fit=crop&q=80';
        }}
      />
      <div className="bg-[#262626] border border-[#333]/50 rounded-2xl rounded-bl-sm p-3.5 text-white text-sm shadow-md overflow-hidden w-full">
        {message.isVideo ? (
          <div className="w-full">
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-inner border border-neutral-800">
              <iframe
                className="w-full h-full"
                src={message.videoUrl || 'https://www.youtube.com/embed/KUp2B_1Bb4c?autoplay=1&loop=1&playlist=KUp2B_1Bb4c&controls=0&showinfo=0&rel=0&modestbranding=1'}
                title="Demonstração Noskill Sensi"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            {message.text && (
              <div
                className="mt-2.5 text-neutral-200 text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: message.text }}
              />
            )}
          </div>
        ) : (
          <div
            className="text-neutral-100 text-sm leading-relaxed"
            dangerouslySetInnerHTML={{ __html: message.text }}
          />
        )}
      </div>
    </div>
  );
};
