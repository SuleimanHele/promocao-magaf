import React from "react";
import { MessageCircle } from "lucide-react";
import { whatsappUrl, GENERAL_MESSAGE, cn } from "@/lib/utils";
import { magafContact } from "@/lib/magaf-content";

interface WhatsAppButtonProps {
  phone?: string;
  message?: string;
  label?: string;
  variant?: "primary" | "whatsapp" | "outline" | "ghost" | "floating";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: React.ReactNode;
  iconOnly?: boolean;
  target?: "_blank" | "_self";
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  phone = magafContact.whatsapp,
  message = GENERAL_MESSAGE,
  label = "Falar no WhatsApp",
  variant = "primary",
  size = "md",
  className = "",
  icon,
  iconOnly = false,
  target = "_blank",
}) => {
  const url =
    phone === magafContact.whatsapp
      ? whatsappUrl(message)
      : `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  const variants = {
    primary: "bg-[#E10600] text-white hover:bg-[#B80000] shadow-lg shadow-[#E10600]/25 hover:shadow-[#E10600]/40",
    whatsapp: "bg-[#25D366] text-white hover:bg-[#1DA851] shadow-lg shadow-[#25D366]/25 hover:shadow-[#25D366]/40",
    outline: "border-2 border-[#E10600] text-[#E10600] hover:bg-[#E10600] hover:text-white",
    ghost: "text-[#E10600] hover:bg-[#E10600]/10 hover:text-[#B80000]",
    floating: "fixed bottom-6 right-6 z-50 bg-[#25D366] text-white shadow-lg hover:bg-[#1DA851]",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2.5 text-sm gap-2",
    lg: "px-6 py-3.5 text-base gap-2.5",
  };

  const defaultIcon = (
    <MessageCircle
      className={size === "sm" ? "h-3.5 w-3.5" : size === "lg" ? "h-5 w-5" : "h-4 w-4"}
    />
  );

  const isFloating = variant === "floating";

  // Se for flutuante, forçamos as dimensões e o arredondamento com valores exatos.
  // Caso contrário, usamos as classes normais de tamanho.
  const shapeClasses = isFloating
    ? "flex h-14 w-14 items-center justify-center rounded-[9999px] p-0"
    : cn("inline-flex items-center justify-center rounded-full", sizes[size]);

  return (
    <a
      href={url}
      target={target}
      rel="noopener noreferrer"
      className={cn(
        "font-semibold transition-all duration-300 hover:scale-105",
        shapeClasses,
        variants[variant],
        className
      )}
      aria-label={iconOnly || isFloating ? label : undefined}
    >
      {/* Efeito de onda (apenas no botão flutuante) */}
      {isFloating && (
        <span className="absolute inset-0 -z-10 animate-ping rounded-[9999px] bg-[#25D366] opacity-75" />
      )}
      
      {icon || defaultIcon}
      {!iconOnly && !isFloating && label}
    </a>
  );
};

export default WhatsAppButton;