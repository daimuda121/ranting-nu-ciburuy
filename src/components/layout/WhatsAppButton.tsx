import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/6280000000000"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-nu-green text-white shadow-lg transition-transform hover:scale-110 hover:bg-nu-green-dark"
    >
      <MessageCircle className="h-7 w-7" fill="white" />
    </a>
  );
}
