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
    isFounder?: boolean;
}

export const teamMembers: TeamMember[] = [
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
        accentHex: "#FF9A3D",
        accentGlow: "hover:border-[#FF9A3D]/40 hover:shadow-[0_0_30px_rgba(255,154,61,0.15)]",
        isFounder: true,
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
        accentHex: "#5EA7FF",
        accentGlow: "hover:border-[#5EA7FF]/40 hover:shadow-[0_0_30px_rgba(94,167,255,0.15)]",
        isFounder: false,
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
        accentHex: "#5EA7FF",
        accentGlow: "hover:border-[#5EA7FF]/40 hover:shadow-[0_0_30px_rgba(94,167,255,0.15)]",
        isFounder: true,
    },
    {
        id: "vishnu",
        name: "Vishnuvardhan Gade",
        role: "Co-Founder",
        department: "Commercial Team",
        email: "gadevishnu20@gmail.com",
        phone: "+919177547574",
        location: "Hyderabad",
        education: [
            "Post Graduate Diploma in Construction Project Management",
            "B.Tech Civil Engineering",
            "Diploma in Civil Engineering",
        ],
        experience: [
            "Sr. Associate — PwC (April 2026 – Present)",
            "Consultant — EY",
            "Planning & QS Engineer — PS Associates (PMC), Hyderabad (2023–2025)",
        ],
        responsibilities: [
            "Supporting RAMS implementation, site audits.",
            "Performing quality audits and supporting continuous improvement.",
        ],
        teamsManaged: [
            "Commercial team, managing costs and cost analysis.",
            "Coordinating subcontractors and working with multidisciplinary teams.",
        ],
        decisionMaking: [
            "Quality audits",
            "Constructability and drawing/specification review",
            "Subcontractor coordination",
            "Supporting technical queries",
        ],
        vision: "Build Beyond Beautiful",
        achievements: [
            "Strong experience in technical documentation, quality records, Risk Assessments and Method Statements, and subcontractor coordination.",
        ],
        communication: "Mobile, Email, WhatsApp",
        summary:
            "Construction and commercial professional with experience across PwC, EY, and PMC planning & QS environments. Focused on commercial coordination, cost analysis, quality, constructability and multidisciplinary project delivery.",
        image: "/team/vishnuvardhan-gade.webp",
        accentHex: "#FF9A3D",
        accentGlow: "hover:border-[#FF9A3D]/40 hover:shadow-[0_0_30px_rgba(255,154,61,0.15)]",
        isFounder: true,
    },
];

export function getWhatsAppUrl(phone: string | string[], memberName?: string): string {
    const raw = Array.isArray(phone) ? phone[0] : phone;
    let digits = raw.replace(/\D/g, "");
    if (digits.length === 10) {
        digits = `91${digits}`;
    }
    const text = memberName
        ? `Hello ${memberName}, I would like to connect regarding a BCUBE residential project.`
        : "Hello, I would like to connect regarding a BCUBE residential project.";
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
