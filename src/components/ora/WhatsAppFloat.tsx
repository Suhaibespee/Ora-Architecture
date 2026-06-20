import { MessageCircle } from "lucide-react";

export function WhatsAppFloat({ phone = "919946633988", message = "Hello ORA, I need help with my project." }: { phone?: string; message?: string }) {
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-[90] inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg shadow-black/20 hover:scale-105 transition-transform"
    >
      <MessageCircle size={20} fill="white" />
      <span className="text-xs uppercase tracking-[0.18em] font-medium">Need Help?</span>
    </a>
  );
}
