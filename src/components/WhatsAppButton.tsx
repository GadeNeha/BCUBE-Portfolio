"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles, Check, ArrowUpRight } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import {
    OFFICE_PHONE_DISPLAY,
    getOfficeWhatsAppUrl,
} from "@/data/teamMembers";

const SERVICES = [
    "Complete Home Interiors",
    "Modular Kitchen & Wardrobes",
    "TV Units & Crockery Units",
    "False Ceiling & Lighting",
    "Custom Furniture & Space Planning",
];

interface ChatReply {
    userText: string;
    botText: string;
}

const SERVICE_AUTO_REPLIES: Record<string, string> = {
    "Complete Home Interiors":
        "Great choice! Our end-to-end home interiors cover design, civil/modular execution, lighting, and handover. Tap below to share your home size (2BHK/3BHK/Villa) & location with Team BCUBE on WhatsApp.",
    "Modular Kitchen & Wardrobes":
        "We craft custom L-shaped, U-shaped, island kitchens, and floor-to-ceiling wardrobes. Tap below to send your floor plan or dimensions on WhatsApp to book your free consultation.",
    "TV Units & Crockery Units":
        "From backlit marble TV walls to fluted wood crockery displays, we tailor every unit to your living room. Tap below to message Team BCUBE on WhatsApp!",
    "False Ceiling & Lighting":
        "We design cove, coffered, and linear LED ceiling systems that elevate every room. Tap below to share your requirements directly on WhatsApp.",
    "Custom Furniture & Space Planning":
        "Our team optimizes every square foot with bespoke beds, study units, pooja mandirs, and space planning. Tap below to book your free consultation on WhatsApp.",
};

export default function WhatsAppButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedService, setSelectedService] = useState<string | null>(null);
    const [customReply, setCustomReply] = useState("");
    const [chatHistory, setChatHistory] = useState<ChatReply[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        const handleClickOutside = (e: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(e.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    const handleServiceClick = (service: string) => {
        setSelectedService(service);
        setChatHistory([
            {
                userText: `I'm interested in ${service}`,
                botText:
                    SERVICE_AUTO_REPLIES[service] ||
                    "Thank you! Tap below to continue your free consultation on WhatsApp with Team BCUBE.",
            },
        ]);
    };

    const handleSendToWhatsApp = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        const message =
            customReply.trim() ||
            (selectedService
                ? `Hello Team BCUBE, I would like to book a free consultation for ${selectedService}.`
                : "Hello Team BCUBE, I would like to book a free consultation.");
        window.open(getOfficeWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    };

    const activeWhatsAppHref = getOfficeWhatsAppUrl(
        customReply.trim() ||
            (selectedService
                ? `Hello Team BCUBE, I would like to book a free consultation for ${selectedService}.`
                : undefined)
    );

    return (
        <div
            ref={containerRef}
            className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3"
        >
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 14, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 14, scale: 0.96 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="w-[calc(100vw-2.5rem)] sm:w-96 max-h-[80vh] flex flex-col rounded-2xl bg-neutral-950/95 backdrop-blur-2xl border border-white/15 shadow-2xl text-white overflow-hidden"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
                            <div className="flex items-center gap-2.5">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#25D366] text-black shadow-sm">
                                    <WhatsAppIcon className="w-4 h-4" />
                                </span>
                                <div>
                                    <p className="text-xs font-bold tracking-wide text-white flex items-center gap-1">
                                        BCUBE Official Concierge
                                        <Sparkles className="w-3 h-3 text-[#FF9A3D]" />
                                    </p>
                                    <p className="text-[11px] text-[#25D366] font-medium">
                                        {OFFICE_PHONE_DISPLAY} · Instant Reply
                                    </p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="p-1.5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
                                aria-label="Close WhatsApp Assistant"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Chat Body */}
                        <div className="p-4 overflow-y-auto space-y-3 text-xs leading-relaxed">
                            {/* Automated Welcome Message Bubble */}
                            <div className="rounded-2xl rounded-tl-sm bg-white/10 border border-white/10 p-3.5 space-y-2.5 text-neutral-200">
                                <div>
                                    <p className="font-bold text-white text-sm">
                                        Welcome to BCUBE ✨
                                    </p>
                                    <p className="text-[#5EA7FF] italic text-[11px] font-medium">
                                        Build Beyond Beautiful
                                    </p>
                                </div>

                                <p>
                                    Hello and thank you for reaching out to BCUBE.
                                </p>
                                <p>
                                    We design and build beautiful, functional interiors for homes and commercial spaces, crafted to match your lifestyle and budget.
                                </p>

                                <div className="space-y-1">
                                    <p className="font-semibold text-white">
                                        Our Services:
                                    </p>
                                    <ul className="space-y-1">
                                        {SERVICES.map((service) => (
                                            <li
                                                key={service}
                                                className="flex items-center gap-1.5 text-neutral-200"
                                            >
                                                <Check className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                                                <span>{service}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <p className="text-neutral-300">
                                    Please explore our portfolio to see our latest designs and completed projects.
                                </p>
                                <p className="text-neutral-200 font-medium">
                                    Reply to this message to book your free consultation. Let&apos;s build your dream space, beyond beautiful.
                                </p>
                                <p className="font-bold text-white">
                                    Team BCUBE
                                </p>
                            </div>

                            {/* Quick Service Selector Pills */}
                            <div className="space-y-1.5">
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                                    Quick Select a Service:
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {SERVICES.map((service) => (
                                        <button
                                            key={service}
                                            type="button"
                                            onClick={() => handleServiceClick(service)}
                                            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all ${
                                                selectedService === service
                                                    ? "bg-[#25D366] text-black border-[#25D366] font-semibold"
                                                    : "bg-white/5 text-neutral-300 border-white/10 hover:border-white/25 hover:text-white"
                                            }`}
                                        >
                                            {service}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Interactive Reply Preview */}
                            {chatHistory.map((item, idx) => (
                                <div key={idx} className="space-y-2 pt-1">
                                    <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#25D366]/20 border border-[#25D366]/35 px-3 py-2 text-white">
                                        {item.userText}
                                    </div>
                                    <div className="mr-auto max-w-[92%] rounded-2xl rounded-tl-sm bg-white/10 border border-white/10 px-3 py-2 text-neutral-200">
                                        {item.botText}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Footer Reply Box + Direct WhatsApp CTA */}
                        <div className="p-3 bg-white/5 border-t border-white/10 space-y-2.5">
                            <form
                                onSubmit={handleSendToWhatsApp}
                                className="flex items-center gap-2"
                            >
                                <input
                                    type="text"
                                    value={customReply}
                                    onChange={(e) => setCustomReply(e.target.value)}
                                    placeholder="Type your message to book consultation..."
                                    className="flex-1 bg-black/50 border border-white/15 focus:border-[#25D366] rounded-full px-3.5 py-2 text-xs text-white placeholder:text-neutral-500 focus:outline-none"
                                />
                                <button
                                    type="submit"
                                    aria-label="Send message on WhatsApp"
                                    className="p-2 rounded-full bg-[#25D366] hover:bg-[#22c35e] text-black transition-colors shrink-0"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </form>

                            <a
                                href={activeWhatsAppHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#22c35e] text-black text-xs font-bold transition-colors shadow-md"
                            >
                                <WhatsAppIcon className="w-4 h-4" />
                                <span>Continue on WhatsApp ({OFFICE_PHONE_DISPLAY})</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label="Contact BCUBE on WhatsApp"
                className="group flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-neutral-950/90 hover:bg-neutral-900 backdrop-blur-xl border border-[#25D366]/40 hover:border-[#25D366] shadow-[0_8px_30px_rgba(37,211,102,0.22)] transition-all duration-300 hover:scale-105"
            >
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#25D366] text-black shadow-sm">
                    <WhatsAppIcon className="w-4 h-4" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-white tracking-tight">
                    WhatsApp BCUBE
                </span>
            </button>
        </div>
    );
}
