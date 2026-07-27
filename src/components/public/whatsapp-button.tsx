import { FaWhatsapp } from "react-icons/fa6";
import { buildWaLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function WhatsappButton({
  phone,
  message,
  className,
  children = "Chat via WhatsApp",
}: {
  phone: string;
  message?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={buildWaLink(phone, message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 rounded-sm bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90",
        className,
      )}
    >
      <FaWhatsapp className="size-5" />
      {children}
    </a>
  );
}
