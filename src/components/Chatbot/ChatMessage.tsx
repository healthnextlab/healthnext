import { ChatMessage as ChatMessageType, ChatOption } from "./types";

interface ChatMessageProps {
  message: ChatMessageType;
  onOptionClick?: (option: ChatOption) => void;
}

const ChatMessage = ({ message, onOptionClick }: ChatMessageProps) => {
  if (message.isTyping) {
    return (
      <div className="flex justify-start mb-3">
        <div className="bg-secondary text-secondary-foreground rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
          <div className="flex gap-1.5">
            <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce [animation-delay:0ms]" />
            <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce [animation-delay:150ms]" />
            <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce [animation-delay:300ms]" />
          </div>
        </div>
      </div>
    );
  }

  const isBot = message.role === "bot";

  return (
    <div className={`flex ${isBot ? "justify-start" : "justify-end"} mb-3`}>
      <div
        className={`rounded-2xl px-4 py-3 max-w-[85%] text-sm leading-relaxed ${
          isBot
            ? "bg-secondary text-secondary-foreground rounded-bl-sm"
            : "bg-primary text-primary-foreground rounded-br-sm"
        }`}
      >
        <div className="whitespace-pre-line">{message.content}</div>

        {message.options && message.options.length > 0 && (
          <div className="mt-3 flex flex-col gap-2">
            {message.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => onOptionClick?.(opt)}
                className="text-left px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {opt.icon && <span className="mr-2">{opt.icon}</span>}
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
