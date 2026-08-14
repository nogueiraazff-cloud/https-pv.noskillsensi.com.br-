import React, { useState, useEffect, useRef } from 'react';
import { initialConfig } from './data/initialConfig';
import { AppConfig, MessageItem, ChatOption } from './types';
import { ChatHeader } from './components/ChatHeader';
import { ProfileCard } from './components/ProfileCard';
import { ChatMessageItem } from './components/ChatMessageItem';
import { TypingIndicator } from './components/TypingIndicator';
import { OptionsContainer } from './components/OptionsContainer';
import { ProfileModal } from './components/ProfileModal';
import { InteractivePanelModal } from './components/InteractivePanelModal';

export default function App() {
  const [config, setConfig] = useState<AppConfig>(() => {
    const saved = localStorage.getItem('noskill_config_v1') || localStorage.getItem('noskill_config_v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Only update the video URL to the requested one, preserving all user edits (avatar, name, etc.)
        const updatedFlow = (parsed.flow || initialConfig.flow).map((step: any) => {
          if (step.isVideo || (step.message && step.message.includes('iframe'))) {
            return {
              ...step,
              videoUrl: 'https://www.youtube.com/embed/KUp2B_1Bb4c?autoplay=1&loop=1&playlist=KUp2B_1Bb4c&controls=0&showinfo=0&rel=0&modestbranding=1',
            };
          }
          return step;
        });

        return {
          ...parsed,
          videoEmbedUrl: 'https://www.youtube.com/embed/KUp2B_1Bb4c?autoplay=1&loop=1&playlist=KUp2B_1Bb4c&controls=0&showinfo=0&rel=0&modestbranding=1',
          flow: updatedFlow,
        };
      } catch (e) {
        console.error('Error loading saved config', e);
      }
    }
    return initialConfig;
  });

  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [currentOptions, setCurrentOptions] = useState<ChatOption[]>([]);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isPanelModalOpen, setIsPanelModalOpen] = useState<boolean>(false);

  const chatContainerRef = useRef<HTMLDivElement>(null);
  const flowTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto scroll to bottom
  const scrollToBottom = (smooth = true) => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: smooth ? 'smooth' : 'auto',
      });
    }
  };

  useEffect(() => {
    scrollToBottom(true);
  }, [messages, isTyping, currentOptions]);

  // Execute a specific step in the chat flow
  const runChatStep = (stepIdx: number) => {
    if (!config.flow || stepIdx >= config.flow.length) {
      return;
    }

    const step = config.flow[stepIdx];
    setCurrentOptions([]);
    setIsTyping(true);

    const delay = step.delay !== undefined ? step.delay : 1500;

    flowTimerRef.current = setTimeout(() => {
      setIsTyping(false);

      const newMsg: MessageItem = {
        id: `msg_${Date.now()}_${Math.random()}`,
        sender: 'bot',
        text: step.message,
        isVideo: !!step.isVideo,
        videoUrl: step.videoUrl || config.videoEmbedUrl,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, newMsg]);

      // If this step has options, display them to user
      if (step.options && step.options.length > 0) {
        setTimeout(() => {
          setCurrentOptions(step.options || []);
        }, 300);
      } else {
        // Auto proceed to next step
        const nextIdx = step.next !== undefined ? step.next : stepIdx + 1;
        if (nextIdx < config.flow.length) {
          setCurrentStepIndex(nextIdx);
          runChatStep(nextIdx);
        }
      }
    }, delay);
  };

  // Start chat on mount or on restart
  const startChat = () => {
    if (flowTimerRef.current) {
      clearTimeout(flowTimerRef.current);
    }
    setMessages([]);
    setCurrentOptions([]);
    setIsTyping(false);
    setCurrentStepIndex(0);

    // Initial brief delay before starting the flow
    setTimeout(() => {
      runChatStep(0);
    }, 400);
  };

  useEffect(() => {
    startChat();
    return () => {
      if (flowTimerRef.current) clearTimeout(flowTimerRef.current);
    };
  }, [config]);

  // Handle User selecting an option button
  const handleSelectOption = (option: ChatOption) => {
    // 1. Add user reply bubble
    const userMsg: MessageItem = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: option.text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setCurrentOptions([]);

    // 2. Action: Redirect with preserved UTMs
    if (option.action === 'redirect') {
      const salesUrl = config.salesPageUrl || 'https://noskillsensi.com.br';
      const currentSearchParams = window.location.search || '';
      const finalUrl = salesUrl.includes('?') && currentSearchParams.startsWith('?')
        ? `${salesUrl}&${currentSearchParams.substring(1)}`
        : `${salesUrl}${currentSearchParams}`;

      // Trigger redirect preserving UTM parameters
      setTimeout(() => {
        try {
          window.location.href = finalUrl;
        } catch (e) {
          window.open(finalUrl, '_blank');
        }
      }, 500);
      return;
    }

    // 3. Action: Simulated Panel preview
    if (option.action === 'panel_preview') {
      setTimeout(() => {
        setIsPanelModalOpen(true);
      }, 400);
      return;
    }

    // 4. Next Step
    if (option.next !== undefined) {
      setCurrentStepIndex(option.next);
      runChatStep(option.next);
    }
  };

  const handleDirectRedirect = () => {
    const salesUrl = config.salesPageUrl || 'https://noskillsensi.com.br';
    const currentSearchParams = window.location.search || '';
    const finalUrl = salesUrl.includes('?') && currentSearchParams.startsWith('?')
      ? `${salesUrl}&${currentSearchParams.substring(1)}`
      : `${salesUrl}${currentSearchParams}`;
    window.location.href = finalUrl;
  };

  return (
    <div className="w-full min-h-screen bg-black flex items-center justify-center font-sans antialiased text-white">
      {/* Mobile container centered on desktop with Instagram Direct frame */}
      <div className="w-full max-w-lg h-[100dvh] bg-black flex flex-col relative border-x border-[#1a1a1a] shadow-2xl overflow-hidden">
        {/* Instagram Direct Header */}
        <ChatHeader
          config={config}
          onOpenProfile={() => setIsProfileModalOpen(true)}
          onRestartChat={startChat}
        />

        {/* Chat Scroll Area */}
        <div
          ref={chatContainerRef}
          id="chat-container"
          className="flex-1 p-4 overflow-y-auto no-scrollbar flex flex-col space-y-1.5"
        >
          {/* Top Instagram Profile info header */}
          <ProfileCard
            config={config}
            onOpenProfile={() => setIsProfileModalOpen(true)}
          />

          {/* Conversation history */}
          {messages.map((msg) => (
            <ChatMessageItem
              key={msg.id}
              message={msg}
              avatarUrl={config.avatarUrl}
            />
          ))}

          {/* Animated 3-dots typing indicator */}
          {isTyping && <TypingIndicator avatarUrl={config.avatarUrl} />}
        </div>

        {/* Interactive Options Footer */}
        <OptionsContainer
          options={currentOptions}
          onSelectOption={handleSelectOption}
          disabled={isTyping}
        />

        {/* Instagram Profile Bottom Modal */}
        <ProfileModal
          config={config}
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          onGoToSales={handleDirectRedirect}
        />

        {/* Simulated Interactive Sensitivity Panel Modal */}
        <InteractivePanelModal
          config={config}
          isOpen={isPanelModalOpen}
          onClose={() => setIsPanelModalOpen(false)}
          onConfirmRedirect={handleDirectRedirect}
        />
      </div>
    </div>
  );
}
