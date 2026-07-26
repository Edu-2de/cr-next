"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { tv } from "tailwind-variants";
import { WHATSAPP_HREF } from "@/lib/business-info";

const whatsappButtonStyles = tv({
  slots: {
    wrap: "fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 sm:right-6 sm:bottom-6",
    button:
      "flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_32px_-12px_rgba(0,0,0,0.6)] transition-transform hover:scale-105 sm:size-16",
  },
});

export function WhatsAppButton() {
  const { wrap, button } = whatsappButtonStyles();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
      className={wrap()}
    >
      <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp" className={button()}>
        <FaWhatsapp size={28} />
      </a>
    </motion.div>
  );
}
