import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MessageSquare, Minus, X } from 'lucide-react';
import { WHATSAPP_CHATBOT_CONFIG, buildChatbotWhatsAppUrl } from '@/config/contact';

function WhatsAppBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.004 3.2C8.94 3.2 3.2 8.94 3.2 16.004c0 2.26.592 4.464 1.716 6.404L3.104 28.8l6.548-1.716a12.752 12.752 0 0 0 6.352 1.692h.004c7.06 0 12.796-5.74 12.796-12.772 0-3.412-1.33-6.62-3.744-9.036A12.712 12.712 0 0 0 16.004 3.2Zm7.448 18.14c-.312.88-1.824 1.68-2.536 1.788-.644.096-1.464.14-2.36-.148-.544-.176-1.244-.404-2.14-.792-3.764-1.624-6.224-5.412-6.412-5.664-.188-.252-1.532-2.04-1.532-3.892 0-1.852.968-2.764 1.312-3.14.344-.376.752-.472 1-.472.252 0 .504.004.724.012.232.012.544-.088.852.652.312.752 1.064 2.596 1.156 2.784.096.188.16.408.032.66-.128.252-.192.408-.376.628-.188.22-.396.488-.564.656-.188.188-.384.392-.164.768.22.376.976 1.608 2.096 2.604 1.44 1.284 2.652 1.68 3.028 1.868.376.188.596.156.816-.096.22-.252.94-1.096 1.192-1.472.252-.376.5-.312.844-.188.344.128 2.188 1.032 2.564 1.22.376.188.628.28.72.44.096.156.096.908-.216 1.788Z" />
    </svg>
  );
}

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setIsMinimized(false);
        triggerRef.current?.focus();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        setIsOpen(false);
        setIsMinimized(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleToggle = () => {
    if (isOpen) {
      setIsOpen(false);
      setIsMinimized(false);
    } else {
      setIsOpen(true);
      setIsMinimized(false);
    }
  };

  const handleOptionSelect = (message: string) => {
    const url = buildChatbotWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div
          ref={panelRef}
          id="whatsapp-chatbot-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="whatsapp-chatbot-title"
          className="w-[calc(100vw-2.5rem)] max-w-[376px] rounded-2xl bg-[#0B1F3A] border border-[#21C8E8]/35 shadow-[0_24px_64px_-12px_rgba(2,8,20,0.95)] overflow-hidden transition-all duration-200"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#10243C] to-[#0E2B4D] px-5 py-4 border-b border-[#B7C8DC]/16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#25D366]/15 border border-[#25D366]/45 text-[#25D366] flex items-center justify-center shrink-0">
                <WhatsAppBrandIcon className="w-5 h-5" />
              </div>
              <div>
                <h2 id="whatsapp-chatbot-title" className="text-sm font-bold text-white leading-tight">
                  RADHE IT NETWORKS
                </h2>
                <p className="text-[11px] text-[#21C8E8] font-medium mt-0.5 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#25D366] inline-block" aria-hidden="true" />
                  WhatsApp Solutions Assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsMinimized((prev) => !prev)}
                aria-label={isMinimized ? 'Expand WhatsApp assistant' : 'Minimize WhatsApp assistant'}
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#B7C8DC] hover:text-white hover:bg-[#071426]/60 transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setIsMinimized(false);
                  triggerRef.current?.focus();
                }}
                aria-label="Close WhatsApp assistant"
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#B7C8DC] hover:text-white hover:bg-[#071426]/60 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Greeting */}
              <div className="px-5 pt-4 pb-3 bg-[#071426]/50 border-b border-[#B7C8DC]/10">
                <div className="rounded-xl bg-[#10243C] border border-[#21C8E8]/20 p-3.5 shadow-sm">
                  <p className="text-sm font-semibold text-white leading-snug">
                    {WHATSAPP_CHATBOT_CONFIG.greeting}
                  </p>
                  <p className="mt-1.5 text-xs text-[#B7C8DC] leading-relaxed">
                    {WHATSAPP_CHATBOT_CONFIG.subtitle}
                  </p>
                </div>
              </div>

              {/* Interactive Service Options */}
              <div className="p-4 max-h-72 overflow-y-auto space-y-2">
                {WHATSAPP_CHATBOT_CONFIG.options.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleOptionSelect(option.message)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#10243C]/95 hover:bg-[#1457C5]/30 border border-[#B7C8DC]/14 hover:border-[#21C8E8]/55 text-left flex items-center justify-between gap-3 group transition-all duration-150 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-white group-hover:text-[#21C8E8] transition-colors">
                      <MessageSquare className="w-4 h-4 text-[#21C8E8] shrink-0" aria-hidden="true" />
                      <span>{option.label}</span>
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#B7C8DC] group-hover:text-[#21C8E8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>

              <div className="px-5 py-2.5 bg-[#071426]/80 border-t border-[#B7C8DC]/10 text-[11px] text-[#8CA2BD] text-center">
                Opens WhatsApp with your selected enquiry prefilled
              </div>
            </>
          )}
        </div>
      )}

      {/* Floating WhatsApp Icon Trigger */}
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        title="WhatsApp Solutions Assistant"
        aria-expanded={isOpen}
        aria-controls="whatsapp-chatbot-panel"
        aria-label={isOpen ? 'Close WhatsApp assistant' : 'Open WhatsApp assistant'}
        className="group relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-[#071426] border-2 border-[#0B1F3A] ring-1 ring-[#25D366]/50 shadow-[0_14px_34px_-6px_rgba(2,8,20,0.9),0_0_24px_-4px_rgba(37,211,102,0.45)] hover:scale-105 transition-all duration-200 cursor-pointer"
      >
        <WhatsAppBrandIcon className="w-7 h-7" />
        <span
          className="absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-[#21C8E8] ring-2 ring-[#071426]"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
