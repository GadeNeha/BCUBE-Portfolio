"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { teamMembers, getWhatsAppUrl } from "@/data/teamMembers";

export default function WhatsAppButton() {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Close menu on outside click or Escape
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

    return (
        <div
            ref={containerRef}
            className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3"
        >
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.96 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="w-72 sm:w-80 rounded-2xl bg-neutral-950/95 backdrop-blur-2xl border border-white/15 shadow-2xl p-4 text-white space-y-3"
                    >
                        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                            <div className="flex items-center gap-2">
                                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#25D366]/15 text-[#25D366]">
                                    <WhatsAppIcon className="w-3.5 h-3.5" />
                                </span>
                                <span className="text-xs font-bold tracking-wider uppercase text-white">
                                    Chat on WhatsApp
                                </span>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="p-1 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
                                aria-label="Close WhatsApp menu"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="flex flex-col gap-2">
                            {teamMembers.map((member) => (
                                <a
                                    key={member.id}
                                    href={getWhatsAppUrl(member.phone, member.name)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-[#25D366]/15 border border-white/5 hover:border-[#25D366]/40 transition-all"
                                >
                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-white truncate">
                                            {member.name}
                                        </p>
                                        <p
                                            className="text-[11px] font-medium uppercase tracking-wider truncate"
                                            style={{ color: member.accentHex }}
                                        >
                                            {member.role}
                                        </p>
                                    </div>
                                    <span className="inline-flex items-center gap-1 text-[#25D366] shrink-0">
                                        <WhatsAppIcon className="w-4 h-4" />
                                        <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                    </span>
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label="Contact Team on WhatsApp"
                className="group flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-neutral-950/90 hover:bg-neutral-900 backdrop-blur-xl border border-[#25D366]/40 hover:border-[#25D366] shadow-[0_8px_30px_rgba(37,211,102,0.22)] transition-all duration-300 hover:scale-105"
            >
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#25D366] text-black shadow-sm">
                    <WhatsAppIcon className="w-4 h-4" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-white tracking-tight">
                    WhatsApp Us
                </span>
            </button>
        </div>
    );
}
