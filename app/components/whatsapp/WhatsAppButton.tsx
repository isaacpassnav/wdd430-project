"use client";

import { WHATSAPP_CONFIG } from "./WhatsApp.config";

interface WhatsAppButtonProps {
    message?: string;
};

export default function WhatsAppButton({ message }: WhatsAppButtonProps) {
    const finalMessage = encodeURIComponent(message || WHATSAPP_CONFIG.defaultMessage);
    const whatsappUrl = `https://wa.me/${WHATSAPP_CONFIG.phone}?text=${finalMessage}`;

    return (
        <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center
                    w-14 h-14 rounded-full bg-green-500 hover:bg-green-600
                    shadow-lg transition-transform hover:scale-110"
        >
        {/* Icono simple (no librerías aún) */}
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            width="28"
            height="28"
        >
            <path d="M20.52 3.48A11.91 11.91 0 0012 0C5.37 0 0 5.37 0 12c0 2.11.55 4.17 1.6 6L0 24l6.2-1.6A11.94 11.94 0 0012 24c6.63 0 12-5.37 12-12a11.9 11.9 0 00-3.48-8.52zM12 22a9.93 9.93 0 01-5.1-1.4l-.36-.21-3.7.96.99-3.6-.24-.38A9.93 9.93 0 012 12C2 6.49 6.49 2 12 2s10 4.49 10 10-4.49 10-10 10zm5.29-7.71c-.29-.14-1.71-.84-1.97-.93-.26-.1-.45-.14-.64.14-.19.29-.74.93-.9 1.12-.17.19-.33.21-.62.07-.29-.14-1.21-.45-2.3-1.43-.85-.76-1.43-1.7-1.6-1.99-.17-.29-.02-.45.12-.59.12-.12.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.55-.88-2.12-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 1-1 2.43s1.03 2.81 1.17 3c.14.19 2.03 3.1 4.92 4.34.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.12.56-.08 1.71-.7 1.95-1.38.24-.69.24-1.28.17-1.4-.07-.12-.26-.19-.55-.33z" />
        </svg>
        </a>
    );
}

