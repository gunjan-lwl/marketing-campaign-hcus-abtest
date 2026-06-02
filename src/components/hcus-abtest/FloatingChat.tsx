import { useState } from "react";
import { MessageCircle, X, Phone } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/15558256202?text=Hi,%20I%20have%20a%20query%20regarding%20the%20HCUS%20Young%20Global%20Leaders%20%E2%80%93%20Summer%20Camp.";

/**
 * Stubbed FloatingChat for the imported A/B test page.
 * The original used a chat edge function and a `queries` Supabase table
 * that do not exist in this project. This minimal version offers WhatsApp
 * as the primary contact channel.
 */
const FloatingChat = () => {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        aria-label="Open chat"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-110 transition-transform duration-300"
      >
        <MessageCircle className="w-7 h-7" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl shadow-2xl border border-border overflow-hidden bg-card">
      <div className="flex items-center justify-between px-4 py-3 bg-primary text-primary-foreground shrink-0">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5" />
          <p className="font-serif text-sm font-semibold">HCUS Summer Camp</p>
        </div>
        <button
          onClick={() => setOpen(false)}
          aria-label="Close chat"
          className="p-1 rounded hover:bg-primary-foreground/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="p-5 space-y-4">
        <p className="font-sans text-sm text-card-foreground leading-relaxed">
          👋 Hi! Have questions about the HCUS Young Global Leaders Summer Camp at Harvard? Chat with our team directly on WhatsApp.
        </p>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full rounded-md py-2.5 text-sm font-semibold transition-colors text-white"
          style={{ backgroundColor: "#25D366" }}
        >
          <Phone className="w-4 h-4" />
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
};

export default FloatingChat;