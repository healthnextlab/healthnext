import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import ChatMessageComponent from "./ChatMessage";
import { useChatbot } from "./useChatbot";
import { useLocation } from "react-router-dom";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const promptTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const chatEndRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const {
    messages,
    inputValue,
    setInputValue,
    handleOptionClick,
    handleTextSubmit,
    needsInput,
    isLoading,
    resetChat,
  } = useChatbot();

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Proactive trigger: show prompt after 20s if not opened
  useEffect(() => {
    if (isOpen) return;
    promptTimerRef.current = setTimeout(() => {
      if (!isOpen) setShowPrompt(true);
    }, 20000);
    return () => clearTimeout(promptTimerRef.current);
  }, [isOpen]);

  // Contextual prompt on pricing-related pages
  useEffect(() => {
    const isPricingPage =
      location.pathname.includes("/services/pathology") ||
      location.pathname.includes("/tests/") ||
      location.pathname.includes("/packages/");
    if (isPricingPage && !isOpen) {
      const timer = setTimeout(() => setShowPrompt(true), 8000);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, isOpen]);

  const handleOpen = () => {
    setIsOpen(true);
    setShowPrompt(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleTextSubmit();
    }
  };

  // Don't render on staff pages
  if (
    location.pathname.startsWith("/portal") ||
    location.pathname.startsWith("/staff-login")
  )
    return null;

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
          {showPrompt && (
            <div
              className="bg-card border border-border rounded-2xl shadow-lg p-3 pr-8 max-w-[240px] text-sm text-foreground animate-in slide-in-from-bottom-2 cursor-pointer relative"
              onClick={handleOpen}
            >
              <button
                onClick={(e) => { e.stopPropagation(); setShowPrompt(false); }}
                className="absolute top-1 right-1 p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
              {location.pathname.includes("/tests/") || location.pathname.includes("/packages/")
                ? "💡 Need help selecting a test?"
                : "👋 Need help booking a test?"}
            </div>
          )}
          <button
            onClick={handleOpen}
            className="h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center"
            aria-label="Chat with Health Next"
          >
            <MessageCircle className="h-6 w-6" />
          </button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[370px] max-w-[calc(100vw-2rem)] h-[550px] max-h-[calc(100vh-6rem)] bg-background border border-border rounded-2xl shadow-2xl flex flex-col animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-primary text-primary-foreground px-5 py-4 rounded-t-2xl flex items-center justify-between flex-shrink-0">
            <div>
              <h3 className="font-bold text-sm">Health Next Assistant</h3>
              <p className="text-xs text-primary-foreground/70">Online • Typically replies instantly</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={resetChat}
                className="p-1.5 rounded-full hover:bg-primary-foreground/20 transition-colors"
                title="Restart chat"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-primary-foreground/20 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
            {messages.map((msg) => (
              <ChatMessageComponent
                key={msg.id}
                message={msg}
                onOptionClick={handleOptionClick}
              />
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          {needsInput && (
            <div className="px-4 pb-4 pt-2 border-t border-border flex-shrink-0">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your answer..."
                  disabled={isLoading}
                  className="flex-1 rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
                />
                <Button
                  size="icon"
                  onClick={handleTextSubmit}
                  disabled={isLoading || !inputValue.trim()}
                  className="rounded-xl h-10 w-10 bg-primary hover:bg-primary/90"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Powered by */}
          <div className="text-center text-[10px] text-muted-foreground pb-2 flex-shrink-0">
            Powered by Health Next AI
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
