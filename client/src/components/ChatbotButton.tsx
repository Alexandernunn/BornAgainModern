import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, X } from "lucide-react";

export default function ChatbotButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-24 right-6 z-50 px-6 py-3 h-auto rounded-full shadow-2xl bg-gradient-to-br from-[#1c4cbb] to-[#2166cc] hover:from-[#2166cc] hover:to-[#1736b2] transition-all duration-300 hover:scale-105 group"
        data-testid="button-chatbot-toggle"
      >
        <div className="absolute inset-0 rounded-full bg-white/20 group-hover:bg-white/30 transition-all duration-300" />
        <div className="flex items-center gap-2 relative z-10">
          {isOpen ? (
            <>
              <X className="h-5 w-5 text-white transform group-hover:rotate-90 transition-transform duration-300" />
              <span className="text-white font-semibold text-sm">Close Chat</span>
            </>
          ) : (
            <>
              <MessageCircle className="h-5 w-5 text-white transform group-hover:scale-110 transition-transform duration-300" />
              <span className="text-white font-semibold text-sm">Chat with Us</span>
            </>
          )}
        </div>
        <div className="absolute inset-0 rounded-full bg-primary/50 blur-xl group-hover:blur-2xl transition-all duration-300" />
      </Button>

      <div
        className={`fixed top-0 right-0 h-screen w-full sm:w-[450px] md:w-[500px] z-40 transition-transform duration-500 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="relative h-full bg-background shadow-2xl border-l-2 border-primary/20">
          <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-r from-[#1c4cbb] to-[#2166cc] flex items-center justify-between px-4 z-10">
            <h3 className="text-white font-semibold text-lg">Chat with Us</h3>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsOpen(false)}
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white transition-all duration-300 hover:scale-110"
              data-testid="button-chatbot-close"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <iframe
            src="https://bacchat.audamaur.workers.dev/"
            className="w-full h-full border-0 pt-16"
            title="Born Again Church Chat"
            allow="microphone"
          />
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
