"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
    Zap,
    Activity,
    Box,
    X,
    Mail,
    Phone,
    MapPin,
    GraduationCap,
    Briefcase,
    Quote,
    ArrowRight,
    Award,
    ShieldCheck,
    MessageSquare,
} from "lucide-react";

// TypeScript Interface for Team Data
export interface TeamMember {
    id: string;
    name: string;
    role: string;
    department?: string;
    email: string;
    phone: string | string[];
    location?: string;
    office?: string;
    education: string[];
    experience: string[];
    responsibilities?: string[];
    teamsManaged?: string[];
    decisionMaking?: string[];
    vision?: string;
    achievements?: string[];
    communication?: string | string[];
    summary: string;
    image: string;
    accentHex: string;
    accentGlow: string;
}

// Single Source of Truth Team Array with Stable Unique IDs and Brand Accents
const teamMembers: TeamMember[] = [
    {
        id: "sairam",
        name: "B. Sairam",
        role: "Founder",
        department: "Not specified",
        email: "srd250997@gmail.com",
        phone: "9347485159",
        office: "Malkajgiri",
        education: [
            "Diploma in Civil Engineering — 2016",
            "Bachelors in Civil Engineering — 2019",
        ],
        experience: [
            "Project Supervisor — 4 years",
            "Project Manager — 5 years — Kapaja Modular",
        ],
        responsibilities: ["Project execution"],
        vision: "Build a family and Grow together.",
        communication: "Mobile, Email and Meetings",
        summary:
            "Civil engineering professional with 9 years of project experience, progressing from project supervision to project management. Focused on project execution, team building and delivering construction projects successfully.",
        image: "/team/b-sairam.webp",
        accentHex: "#FF9A3D", // Orange accent
        accentGlow: "hover:border-[#FF9A3D]/40 hover:shadow-[0_0_30px_rgba(255,154,61,0.15)]",
    },
    {
        id: "pardhu",
        name: "Pardhu Yadav Bandi",
        role: "Company Commercial Manager",
        department: "Commercial Team",
        email: "pardhuyadav73@gmail.com",
        phone: ["+91 7075854574", "+44 7824046466"],
        location: "Newcastle upon Tyne, UK — Ready to Relocate",
        education: [
            "MSc Construction Project Management with Advanced Practice & BIM — Northumbria University",
            "B.Tech Civil Engineering",
            "Diploma in Civil Engineering",
        ],
        experience: [
            "Site Engineer — BAM Crossaig Substation Works, UK (May 2024 – Present)",
            "Construction Project Management Intern — Galliford Try (Boho X), UK (2022–2023)",
            "Junior Site Engineer — Ramky Group, India (2018–2019)",
        ],
        responsibilities: [
            "Supporting RAMS implementation and site audits.",
            "Performing quality audits and supporting continuous improvement.",
        ],
        teamsManaged: [
            "Commercial team",
            "Cost management and cost analysis",
            "Subcontractor coordination",
            "Multidisciplinary team coordination",
        ],
        decisionMaking: [
            "Quality audits",
            "Constructability and drawing/specification review",
            "Subcontractor coordination",
            "Supporting technical queries",
        ],
        vision: "Build Beyond Beautiful",
        achievements: [
            "Experience delivering civil engineering works on major UK infrastructure projects in live operational environments.",
            "Supported Waste-to-Energy power plant construction with Ramky Group.",
            "Strong experience in technical documentation, quality records, Risk Assessments and Method Statements, and subcontractor coordination.",
        ],
        communication: "Mobile, Email, WhatsApp",
        summary:
            "Construction professional with UK infrastructure experience spanning site engineering, project management and commercial coordination. Experienced in quality, RAMS, subcontractor coordination and delivering complex infrastructure projects.",
        image: "/team/pardhu-yadav-bandi.webp",
        accentHex: "#5EA7FF", // Blue accent
        accentGlow: "hover:border-[#5EA7FF]/40 hover:shadow-[0_0_30px_rgba(94,167,255,0.15)]",
    },
    {
        id: "sravan",
        name: "Bulusu Sai Sravan Kumar",
        role: "Co-Founder",
        email: "sravan7kumar26@gmail.com",
        phone: "9391564445",
        office: "Malkajgiri, Hyderabad",
        education: [
            "M.E. in Transportation Engineering — BITS Pilani, Hyderabad Campus (2020–2022)",
            "B.Tech in Civil Engineering — Malla Reddy Engineering College (MREC(A))",
        ],
        experience: [
            "Engineer — Arcadis (2022–2025) — Worked on highway and infrastructure projects across the UK region according to DMRB standards.",
            "Engineer — Dar-al-Handasah (2025–Present) — Working on Road & Highway projects across Middle East and African regions.",
        ],
        achievements: [
            "International experience in UK, Middle East and African road/highway infrastructure projects.",
        ],
        summary:
            "Transportation engineering professional with international experience across UK, Middle Eastern and African infrastructure projects. Specializes in highways, roads and infrastructure engineering across diverse regional standards.",
        image: "/team/bulusu-sai-sravan-kumar.webp",
        accentHex: "#5EA7FF", // Blue accent
        accentGlow: "hover:border-[#5EA7FF]/40 hover:shadow-[0_0_30px_rgba(94,167,255,0.15)]",
    },
    {
        id: "vishnu",
        name: "Vishnuvardhan Gade",
        role: "Co-Founder",
        department: "Commercial Team",
        email: "gadevishnu20@@gmail.com", // Typo preserved exactly as specified
        phone: "+919177547574",
        location: "Hyderabad",
        education: [
            "Post Graduate Diploma in Construction Project Management",
            "B.Tech Civil Engineering",
            "Diploma in Civil Engineering",
        ],
        experience: [
            "Senior Associate — PwC (April 2026 – Present)",
            "Consultant — EY",
            "Junior Site Engineer — Ramky Group, India (2018–2019)",
        ],
        responsibilities: [
            "Supporting RAMS implementation and site audits.",
            "Performing quality audits and supporting continuous improvement.",
        ],
        teamsManaged: [
            "Commercial team",
            "Cost management and cost analysis",
            "Subcontractor coordination",
            "Multidisciplinary team coordination",
        ],
        decisionMaking: [
            "Quality audits",
            "Constructability and drawing/specification review",
            "Subcontractor coordination",
            "Supporting technical queries",
        ],
        vision: "Build Beyond Beautiful",
        achievements: [
            "Experience delivering civil engineering works in live operational environments.",
            "Supported Waste-to-Energy power plant construction with Ramky Group.",
            "Strong experience in technical documentation, quality records, Risk Assessments and Method Statements, and subcontractor coordination.",
        ],
        communication: "Mobile, Email, WhatsApp",
        summary:
            "Construction and commercial professional with experience across engineering, consulting and project environments. Focused on commercial coordination, quality, constructability and multidisciplinary project delivery.",
        image: "/team/vishnuvardhan-gade.webp",
        accentHex: "#FF9A3D", // Orange accent
        accentGlow: "hover:border-[#FF9A3D]/40 hover:shadow-[0_0_30px_rgba(255,154,61,0.15)]",
    },
];

// Member Card Component (Cinematic Default View)
function MemberCard({
    member,
    index,
    onViewProfile,
}: {
    member: TeamMember;
    index: number;
    onViewProfile: () => void;
}) {
    const [imgSrc, setImgSrc] = useState(member.image);

    // Format role display with department if present
    const roleText =
        member.department && member.department !== "Not specified"
            ? `${member.role.toUpperCase()} · ${member.department.toUpperCase()}`
            : member.role.toUpperCase();

    const handleCardClick = () => {
        console.log("Opening profile:", member.id, member.name);
        onViewProfile();
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.21, 0.47, 0.32, 0.98],
            }}
            onClick={handleCardClick}
            className={`group relative p-4 sm:p-5 rounded-2xl bg-black/40 md:bg-black/45 backdrop-blur-xl border border-white/10 shadow-xl transition-all duration-500 hover:border-white/25 ${member.accentGlow} overflow-hidden flex items-center gap-4 sm:gap-5 md:gap-6 cursor-pointer pointer-events-auto z-20`}
        >
            {/* Subtle gradient glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Circular Profile Photo with Accent Border */}
            <div
                className="relative w-18 h-18 sm:w-20 sm:h-20 md:w-22 md:h-22 shrink-0 rounded-full overflow-hidden border-2 shadow-md bg-neutral-900 pointer-events-none"
                style={{ borderColor: member.accentHex }}
            >
                <Image
                    src={imgSrc}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 80px, 96px"
                    onError={() => setImgSrc("/team/placeholder.svg")}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>

            {/* Member Content */}
            <div className="flex flex-col text-left min-w-0 flex-1 relative z-10 pointer-events-auto">
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-white tracking-tight leading-snug break-words">
                    {member.name}
                </h3>
                <p
                    className="text-[11px] sm:text-xs font-bold tracking-wider uppercase mt-0.5"
                    style={{ color: member.accentHex }}
                >
                    {roleText}
                </p>
                <p className="text-xs sm:text-sm text-neutral-300/90 mt-1.5 leading-relaxed line-clamp-2">
                    {member.summary}
                </p>

                {/* View Profile Action Button */}
                <div className="mt-2.5 sm:mt-3 relative z-20">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleCardClick();
                        }}
                        className="relative z-30 inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 hover:text-white transition-colors group/btn cursor-pointer pointer-events-auto"
                    >
                        <span>View Profile</span>
                        <ArrowRight
                            className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform"
                            style={{ color: member.accentHex }}
                        />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}

// Single Reusable Profile Modal Component
function ProfileModal({
    member,
    onClose,
}: {
    member: TeamMember;
    onClose: () => void;
}) {
    const [imgSrc, setImgSrc] = useState(member.image);

    // ESC key listener & body scroll lock
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "unset";
        };
    }, [onClose]);

    const phoneDisplay = Array.isArray(member.phone)
        ? member.phone.join(", ")
        : member.phone;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md pointer-events-auto"
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 15 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-neutral-950/95 backdrop-blur-2xl border border-white/15 shadow-2xl p-6 sm:p-8 text-white space-y-6"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-20"
                    aria-label="Close Profile Modal"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Header */}
                <div className="flex items-center gap-5 border-b border-white/10 pb-6 pr-10">
                    <div
                        className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full overflow-hidden border-2 bg-neutral-900 shadow-lg"
                        style={{ borderColor: member.accentHex }}
                    >
                        <Image
                            src={imgSrc}
                            alt={member.name}
                            fill
                            sizes="96px"
                            onError={() => setImgSrc("/team/placeholder.svg")}
                            className="object-cover"
                        />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white break-words">
                            {member.name}
                        </h2>
                        <p
                            className="text-xs sm:text-sm font-bold tracking-wider uppercase"
                            style={{ color: member.accentHex }}
                        >
                            {member.role}
                        </p>
                        {member.department && member.department !== "Not specified" && (
                            <p className="text-xs text-neutral-400">
                                Department: {member.department}
                            </p>
                        )}
                    </div>
                </div>

                {/* About / Summary */}
                <div className="space-y-2">
                    <h4 className="text-xs font-bold tracking-widest text-neutral-400 uppercase flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-white" />
                        About
                    </h4>
                    <p className="text-sm text-neutral-300 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5">
                        {member.summary}
                    </p>
                </div>

                {/* Education */}
                {member.education && member.education.length > 0 && (
                    <div className="space-y-2">
                        <h4 className="text-xs font-bold tracking-widest text-neutral-400 uppercase flex items-center gap-2">
                            <GraduationCap className="w-4 h-4 text-white" />
                            Education
                        </h4>
                        <ul className="space-y-1.5 text-sm text-neutral-300 pl-2">
                            {member.education.map((edu, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                    <span className="text-neutral-500 mt-1">•</span>
                                    <span>{edu}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Experience */}
                {member.experience && member.experience.length > 0 && (
                    <div className="space-y-2">
                        <h4 className="text-xs font-bold tracking-widest text-neutral-400 uppercase flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-white" />
                            Experience
                        </h4>
                        <ul className="space-y-1.5 text-sm text-neutral-300 pl-2">
                            {member.experience.map((exp, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                    <span className="text-neutral-500 mt-1">•</span>
                                    <span>{exp}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Responsibilities & Teams Managed */}
                {((member.responsibilities && member.responsibilities.length > 0) ||
                    (member.teamsManaged && member.teamsManaged.length > 0)) && (
                    <div className="space-y-2">
                        <h4 className="text-xs font-bold tracking-widest text-neutral-400 uppercase flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-white" />
                            Responsibilities & Teams Managed
                        </h4>
                        <ul className="space-y-1.5 text-sm text-neutral-300 pl-2">
                            {member.responsibilities?.map((item, idx) => (
                                <li key={`resp-${idx}`} className="flex items-start gap-2">
                                    <span className="text-neutral-500 mt-1">•</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                            {member.teamsManaged?.map((item, idx) => (
                                <li key={`team-${idx}`} className="flex items-start gap-2">
                                    <span className="text-neutral-500 mt-1">•</span>
                                    <span>Managed: {item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Decision Making Areas */}
                {member.decisionMaking && member.decisionMaking.length > 0 && (
                    <div className="space-y-2">
                        <h4 className="text-xs font-bold tracking-widest text-neutral-400 uppercase flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-white" />
                            Decision-Making Areas
                        </h4>
                        <ul className="space-y-1.5 text-sm text-neutral-300 pl-2">
                            {member.decisionMaking.map((dm, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                    <span className="text-neutral-500 mt-1">•</span>
                                    <span>{dm}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Achievements */}
                {member.achievements && member.achievements.length > 0 && (
                    <div className="space-y-2">
                        <h4 className="text-xs font-bold tracking-widest text-neutral-400 uppercase flex items-center gap-2">
                            <Award className="w-4 h-4 text-white" />
                            Achievements
                        </h4>
                        <ul className="space-y-1.5 text-sm text-neutral-300 pl-2">
                            {member.achievements.map((ach, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                    <span className="text-neutral-500 mt-1">•</span>
                                    <span>{ach}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Vision */}
                {member.vision && member.vision.trim() !== "" && (
                    <div className="space-y-2">
                        <h4 className="text-xs font-bold tracking-widest text-neutral-400 uppercase flex items-center gap-2">
                            <Quote className="w-4 h-4 text-white" />
                            Vision
                        </h4>
                        <p className="text-sm italic text-neutral-200 bg-white/5 p-4 rounded-xl border border-white/5">
                            &quot;{member.vision}&quot;
                        </p>
                    </div>
                )}

                {/* Contact */}
                <div className="space-y-3 pt-4 border-t border-white/10">
                    <h4 className="text-xs font-bold tracking-widest text-neutral-400 uppercase">
                        Contact Details
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-neutral-300">
                        <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
                            <span className="truncate">{member.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-neutral-400 shrink-0" />
                            <span>{phoneDisplay}</span>
                        </div>
                        {(member.location || member.office) && (
                            <div className="flex items-center gap-2 sm:col-span-2">
                                <MapPin className="w-4 h-4 text-neutral-400 shrink-0" />
                                <span>{member.location || member.office}</span>
                            </div>
                        )}
                        {member.communication && (
                            <div className="flex items-center gap-2 sm:col-span-2">
                                <MessageSquare className="w-4 h-4 text-neutral-400 shrink-0" />
                                <span>Preferred: {member.communication}</span>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function Overlay() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    /* ================= SECTION 1: BRAND (0% - 25%) ================= */
    const s1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
    const s1PointerEvents = useTransform(s1Opacity, (v) => (v > 0.1 ? "auto" : "none"));

    const s1BackgroundY = useTransform(
        scrollYProgress,
        [0, 0.25],
        ["0vh", "-20vh"]
    );

    const s1LogoY = useTransform(
        scrollYProgress,
        [0, 0.25],
        ["0vh", "-40vh"]
    );

    /* ================= SECTION 2: TEAM MEMBERS (28% - 56%) ================= */
    const s2Opacity = useTransform(
        scrollYProgress,
        [0.28, 0.35, 0.52, 0.58],
        [0, 1, 1, 0]
    );
    const s2PointerEvents = useTransform(s2Opacity, (v) => (v > 0.1 ? "auto" : "none"));

    // Subtle parallax positioning centered comfortably in viewport
    const s2Y = useTransform(
        scrollYProgress,
        [0.28, 0.58],
        ["0vh", "-12vh"]
    );

    /* ================= SECTION 3: VALUE (60% - 90%) ================= */
    const s3Opacity = useTransform(
        scrollYProgress,
        [0.60, 0.68, 0.82, 0.90],
        [0, 1, 1, 0]
    );
    const s3PointerEvents = useTransform(s3Opacity, (v) => (v > 0.1 ? "auto" : "none"));

    const s3Y = useTransform(
        scrollYProgress,
        [0.60, 0.90],
        ["15vh", "-35vh"]
    );

    const values = [
        {
            icon: <ShieldCheck className="w-6 h-6" />,
            title: "Structural Integrity",
            desc: "Engineered RCC foundations and framing built to last generations.",
        },
        {
            icon: <Activity className="w-6 h-6" />,
            title: "Precision Execution",
            desc: "Disciplined site supervision from excavation through final handover.",
        },
        {
            icon: <Box className="w-6 h-6" />,
            title: "Design Excellence",
            desc: "Thoughtful residential spaces balancing form, daylight, and durability.",
        },
        {
            icon: <Zap className="w-6 h-6" />,
            title: "Turnkey Home Systems",
            desc: "Integrated plumbing, electrical, waterproofing, and household utilities.",
        },
    ];

    return (
        <div
            ref={containerRef}
            className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none z-10"
        >
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">

                {/* ================= SECTION 1: BRAND ================= */}
                <motion.div
                    style={{ opacity: s1Opacity, pointerEvents: s1PointerEvents }}
                    className="absolute inset-0 flex items-center justify-center z-10"
                >
                    <motion.div
                        style={{ y: s1BackgroundY }}
                        className="absolute whitespace-nowrap opacity-[0.07] font-black text-[clamp(3rem,8vw,8rem)] tracking-tighter text-white select-none mix-blend-overlay pointer-events-none"
                    >
                        BUILD BEYOND BEAUTIFUL
                    </motion.div>

                    <motion.div
                        style={{ y: s1LogoY }}
                        className="relative z-20 flex items-center justify-center pointer-events-none"
                    >
                        <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white drop-shadow-2xl flex items-center gap-4"></h1>
                    </motion.div>
                </motion.div>

                {/* ================= SECTION 2: TEAM MEMBERS ================= */}
                <motion.div
                    style={{ opacity: s2Opacity, y: s2Y, pointerEvents: s2PointerEvents }}
                    className="absolute w-full max-w-[1240px] px-6 flex flex-col items-center gap-5 md:gap-7 z-30"
                >
                    {/* Subtle Heading Container */}
                    <div className="relative px-6 py-2 sm:px-8 sm:py-2.5 rounded-2xl bg-black/30 backdrop-blur-xl border border-white/10 shadow-lg inline-block max-w-fit mx-auto text-center pointer-events-none">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[52px] font-bold tracking-tight text-white leading-tight whitespace-nowrap sm:whitespace-normal md:whitespace-nowrap">
                            The Team{" "}
                            <span className="text-[#5EA7FF] italic font-normal ml-1.5 sm:ml-2">
                                Behind the Vision
                            </span>
                        </h2>
                    </div>

                    {/* Team Members Grid (2x2 desktop, 1-col mobile) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6 w-full pointer-events-auto z-30">
                        {teamMembers.map((member, index) => (
                            <MemberCard
                                key={member.id}
                                member={member}
                                index={index}
                                onViewProfile={() => setSelectedMember(member)}
                            />
                        ))}
                    </div>
                </motion.div>

                {/* ================= SECTION 3: VALUE ================= */}
                <motion.div
                    style={{ opacity: s3Opacity, y: s3Y, pointerEvents: s3PointerEvents }}
                    className="absolute w-full max-w-6xl px-6 flex flex-col items-center gap-16 z-20"
                >
                    <div className="text-center flex flex-col gap-4 pointer-events-none">
                        <span className="text-sm font-semibold tracking-widest text-neutral-400 uppercase">
                            Our Differentiator
                        </span>
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
                            What We Deliver
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full pointer-events-auto">
                        {values.map((val, i) => (
                            <motion.div
                                key={val.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: i * 0.15 }}
                                className="p-8 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 text-center flex flex-col gap-6 hover:border-white/20 transition-all duration-300"
                            >
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-white mx-auto">
                                    {val.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-white">
                                        {val.title}
                                    </h3>
                                    <p className="text-sm text-neutral-400 mt-2">
                                        {val.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Single Reusable Profile Modal */}
                <AnimatePresence>
                    {selectedMember && (
                        <ProfileModal
                            key={selectedMember.id}
                            member={selectedMember}
                            onClose={() => setSelectedMember(null)}
                        />
                    )}
                </AnimatePresence>

            </div>
        </div>
    );
}