import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, X } from "lucide-react";

export default function ChatbotButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-2xl"
        data-testid="button-chatbot-toggle"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </Button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full h-full sm:h-[600px] sm:max-w-2xl bg-background rounded-none sm:rounded-xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 z-10 bg-background/80 backdrop-blur-sm"
              data-testid="button-chatbot-close"
            >
              <X className="h-5 w-5" />
            </Button>
            <iframe
              src="https://bacchat.audamaur.workers.dev/"
              className="w-full h-full border-0"
              title="Born Again Church Chat"
              allow="microphone"
            />
          </div>
        </div>
      )}
    </>
  );
}
