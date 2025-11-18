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
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-2xl bg-gradient-to-br from-[#1c4cbb] to-[#2166cc] hover:from-[#2166cc] hover:to-[#1736b2] transition-all duration-300 hover:scale-110 group"
        data-testid="button-chatbot-toggle"
      >
        <div className="absolute inset-0 rounded-full bg-white/20 group-hover:bg-white/30 transition-all duration-300" />
        {isOpen ? (
          <X className="h-6 w-6 relative z-10 text-white transform group-hover:rotate-90 transition-transform duration-300" />
        ) : (
          <MessageCircle className="h-6 w-6 relative z-10 text-white transform group-hover:scale-110 transition-transform duration-300" />
        )}
        <div className="absolute inset-0 rounded-full bg-primary/50 blur-xl group-hover:blur-2xl transition-all duration-300" />
      </Button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4 animate-in fade-in duration-300 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full h-full sm:h-[600px] sm:max-w-2xl bg-background rounded-none sm:rounded-xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 border-2 border-primary/20"
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 z-10 bg-background/80 backdrop-blur-sm hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110"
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
