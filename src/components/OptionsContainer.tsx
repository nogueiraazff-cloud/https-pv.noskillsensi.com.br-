import React from 'react';
import { ChatOption } from '../types';
import { Sparkles, ArrowRight } from 'lucide-react';

interface OptionsContainerProps {
  options: ChatOption[];
  onSelectOption: (option: ChatOption) => void;
  disabled?: boolean;
}

export const OptionsContainer: React.FC<OptionsContainerProps> = ({
  options,
  onSelectOption,
  disabled = false,
}) => {
  if (!options || options.length === 0) return null;

  return (
    <div className="p-3.5 sm:p-4 border-t border-[#262626] bg-black/90 backdrop-blur-sm mt-auto flex-shrink-0 z-10 animate-pop-in">
      <div className="flex flex-col items-center justify-center gap-2.5 max-w-lg mx-auto w-full">
        {options.map((option, idx) => {
          const isHighlight = option.highlight || option.action === 'redirect';

          return (
            <button
              key={idx}
              id={`chat-opt-btn-${idx}`}
              disabled={disabled}
              onClick={() => onSelectOption(option)}
              className={`w-full text-center font-semibold py-3 px-4 rounded-full text-sm transition-all duration-200 cursor-pointer active:scale-[0.98] flex items-center justify-center gap-2 ${
                isHighlight
                  ? 'bg-gradient-to-r from-[#3797F0] to-[#2563EB] text-white shadow-lg shadow-blue-500/25 hover:brightness-110 border border-blue-400/30'
                  : 'border border-[#3797F0] text-[#3797F0] hover:bg-[#3797F0] hover:text-white bg-transparent'
              } disabled:opacity-50 disabled:pointer-events-none`}
            >
              {isHighlight && <Sparkles className="w-4 h-4 animate-pulse" />}
              <span>{option.text}</span>
              {isHighlight && <ArrowRight className="w-4 h-4" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
