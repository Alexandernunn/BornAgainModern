import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, X } from "lucide-react";

export default function ChatbotButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>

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
