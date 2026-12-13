"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
    ArrowRight,
    Images,
    MapPin,
    X,
    ChevronLeft,
    ChevronRight,
    FolderOpen,
    Plus,
} from "lucide-react";
import type { ProjectSiteData, SitePhoto } from "@/lib/projectGallery";

const INITIAL_GALLERY_COUNT = 12;
const LOAD_MORE_STEP = 12;

export default function Projects({
    projects = [],
}: {
    projects?: ProjectSiteData[];
}) {
    const [activeProject, setActiveProject] = useState<ProjectSiteData | null>(null);
    const [selectedFilter, setSelectedFilter] = useState<string>("all");
    const [visibleCount, setVisibleCount] = useState<number>(INITIAL_GALLERY_COUNT);

    // Lightbox state: list of photos currently browsable + current index
    const [lightboxState, setLightboxState] = useState<{
        photos: SitePhoto[];
        index: number;
    } | null>(null);

    const allPhotos = useMemo(
        () => projects.flatMap((p) => p.photos),
        [projects]
    );

    const filteredPhotos = useMemo(() => {
        if (selectedFilter === "all") return allPhotos;
        return allPhotos.filter((photo) => photo.projectId === selectedFilter);
    }, [allPhotos, selectedFilter]);

    const displayedPhotos = filteredPhotos.slice(0, visibleCount);
    const hasMorePhotos = visibleCount < filteredPhotos.length;

    const projectsWithPhotos = useMemo(
        () => projects.filter((p) => p.photos.length > 0),
        [projects]
    );

    // Reset pagination when filter changes
    const handleFilterChange = (filterId: string) => {
        setSelectedFilter(filterId);
        setVisibleCount(INITIAL_GALLERY_COUNT);
    };

    // Keyboard navigation & scroll lock for modals / lightbox
    useEffect(() => {
        if (!activeProject && !lightboxState) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                if (lightboxState) {
                    setLightboxState(null);
                } else if (activeProject) {
                    setActiveProject(null);
                }
            } else if (lightboxState) {
                if (e.key === "ArrowRight") {
                    setLightboxState((prev) =>
                        prev
                            ? {
                                  ...prev,
                                  index: (prev.index + 1) % prev.photos.length,
                              }
                            : null
                    );
                } else if (e.key === "ArrowLeft") {
                    setLightboxState((prev) =>
                        prev
                            ? {
                                  ...prev,
                                  index:
                                      (prev.index - 1 + prev.photos.length) %
                                      prev.photos.length,
                              }
                            : null
                    );
                }
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "unset";
        };
    }, [activeProject, lightboxState]);

    return (
        <section className="relative w-full bg-[#121212] py-28 md:py-32 px-6 md:px-12 lg:px-24 text-white z-20">
            <div className="max-w-7xl mx-auto flex flex-col gap-20">
                {/* ================= PART 1: FEATURED SITE CASE STUDIES ================= */}
                <div className="flex flex-col gap-12">
                    <div className="flex flex-col gap-3 text-center md:text-left">
                        <h3 className="text-sm font-semibold tracking-widest text-[#5EA7FF] uppercase">
                            Residential Infrastructure
                        </h3>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                            House Projects{" "}
                            <span className="text-white/50 italic font-normal">
                                &amp; Site Execution
                            </span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                        {projects.map((project, index) => {
                            const coverPhoto = project.photos[0];
                            return (
                                <motion.div
                                    key={project.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-80px" }}
                                    transition={{
                                        duration: 0.7,
                                        delay: index * 0.1,
                                        ease: [0.21, 0.47, 0.32, 0.98],
                                    }}
                                    onClick={() => setActiveProject(project)}
                                    className="group relative flex flex-col rounded-2xl md:rounded-3xl bg-neutral-900/40 backdrop-blur-md border border-white/10 overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:border-white/25 hover:shadow-[0_0_40px_rgba(255,255,255,0.06)] cursor-pointer"
                                >
                                    {/* Cover Thumbnail Area */}
                                    <div
                                        className={`w-full h-64 md:h-80 bg-gradient-to-br ${project.imageColor} relative overflow-hidden flex items-center justify-center`}
                                    >
                                        {coverPhoto ? (
                                            <>
                                                <Image
                                                    src={coverPhoto.src}
                                                    alt={project.title}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 50vw"
                                                    loading="lazy"
                                                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />
                                            </>
                                        ) : (
                                            <>
                                                <div className="absolute inset-0 bg-black/20 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500" />
                                                <div className="w-24 h-24 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform duration-700 ease-out">
                                                    <Images className="w-8 h-8 text-white/40" />
                                                </div>
                                            </>
                                        )}

                                        {/* Photo Count Pill */}
                                        <div className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-medium text-white">
                                            <Images
                                                className="w-3.5 h-3.5"
                                                style={{ color: project.accentHex }}
                                            />
                                            <span>
                                                {project.photos.length > 0
                                                    ? `${project.photos.length} Site ${
                                                          project.photos.length === 1
                                                              ? "Photo"
                                                              : "Photos"
                                                      }`
                                                    : "Awaiting Site Photos"}
                                            </span>
                                        </div>

                                        {/* Location Pill */}
                                        <div className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/10 text-[11px] text-neutral-200">
                                            <MapPin className="w-3 h-3 text-neutral-400" />
                                            <span>{project.location}</span>
                                        </div>
                                    </div>

                                    {/* Content Area */}
                                    <div className="p-7 md:p-9 flex flex-col gap-3 relative z-20 flex-1 justify-between">
                                        <div className="flex flex-col gap-2">
                                            <span
                                                className="text-xs font-bold tracking-wider uppercase"
                                                style={{ color: project.accentHex }}
                                            >
                                                {project.category}
                                            </span>
                                            <h4 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                                                {project.title}
                                            </h4>
                                            <p className="text-neutral-400 text-sm md:text-base leading-relaxed mt-1">
                                                {project.description}
                                            </p>
                                        </div>

                                        <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-sm font-medium text-white group-hover:text-neutral-200 transition-colors">
                                            <span className="inline-flex items-center gap-2">
                                                {project.photos.length > 0
                                                    ? "View Site Gallery"
                                                    : "View Project Folder"}
                                                <ArrowRight
                                                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                                                    style={{ color: project.accentHex }}
                                                />
                                            </span>
                                            {project.folder && (
                                                <span className="text-[11px] font-mono text-neutral-500 hidden sm:inline">
                                                    /projects/{project.folder}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* ================= PART 2: SITE INFRASTRUCTURE PHOTO ARCHIVE ================= */}
                <div className="flex flex-col gap-8 pt-10 border-t border-white/10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="flex flex-col gap-2">
                            <span className="text-xs font-semibold tracking-widest text-[#FF9A3D] uppercase">
                                Residential Field Archive
                            </span>
                            <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                                House Infrastructure Gallery
                            </h3>
                            <p className="text-sm text-neutral-400 max-w-xl">
                                {allPhotos.length > 0
                                    ? `Browse ${allPhotos.length} documented site photos across our active and completed residential house projects.`
                                    : "Drop your house site photos into the public/projects/ subfolders and refresh to automatically populate this gallery."}
                            </p>
                        </div>

                        {/* Category Filter Buttons */}
                        {allPhotos.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    onClick={() => handleFilterChange("all")}
                                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                                        selectedFilter === "all"
                                            ? "bg-white text-black border-white"
                                            : "bg-white/5 text-neutral-300 border-white/10 hover:border-white/25 hover:text-white"
                                    }`}
                                >
                                    All Sites ({allPhotos.length})
                                </button>
                                {projectsWithPhotos.map((proj) => (
                                    <button
                                        key={proj.id}
                                        type="button"
                                        onClick={() => handleFilterChange(proj.id)}
                                        className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                                            selectedFilter === proj.id
                                                ? "bg-[#5EA7FF] text-black border-[#5EA7FF]"
                                                : "bg-white/5 text-neutral-300 border-white/10 hover:border-white/25 hover:text-white"
                                        }`}
                                    >
                                        {proj.title} ({proj.photos.length})
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Photo Grid OR Helpful Setup Guide if No Images Yet */}
                    {allPhotos.length > 0 ? (
                        <>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
                                {displayedPhotos.map((photo, idx) => (
                                    <motion.button
                                        key={photo.src}
                                        type="button"
                                        initial={{ opacity: 0, y: 16 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: "-40px" }}
                                        transition={{
                                            duration: 0.4,
                                            delay: Math.min(idx * 0.03, 0.25),
                                        }}
                                        onClick={() =>
                                            setLightboxState({
                                                photos: filteredPhotos,
                                                index: idx,
                                            })
                                        }
                                        className="group relative aspect-[4/3] rounded-xl md:rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 hover:border-white/30 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#5EA7FF]"
                                    >
                                        <Image
                                            src={photo.src}
                                            alt={photo.alt}
                                            fill
                                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                            loading="lazy"
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 text-left">
                                            <span className="text-[11px] font-semibold text-white truncate">
                                                {photo.projectTitle}
                                            </span>
                                            <span className="text-[10px] text-neutral-300 truncate">
                                                {photo.filename}
                                            </span>
                                        </div>
                                    </motion.button>
                                ))}
                            </div>

                            {/* Load More Controls (keeps performance fast with 100+ photos) */}
                            {hasMorePhotos && (
                                <div className="flex items-center justify-center gap-4 pt-4">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setVisibleCount(
                                                (prev) => prev + LOAD_MORE_STEP
                                            )
                                        }
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-semibold text-white transition-all"
                                    >
                                        <Plus className="w-4 h-4 text-[#5EA7FF]" />
                                        Load More Photos (
                                        {Math.min(
                                            LOAD_MORE_STEP,
                                            filteredPhotos.length - visibleCount
                                        )}{" "}
                                        more)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setVisibleCount(filteredPhotos.length)
                                        }
                                        className="px-5 py-3 rounded-full bg-transparent hover:bg-white/5 border border-white/10 text-xs font-medium text-neutral-300 hover:text-white transition-all"
                                    >
                                        Show All ({filteredPhotos.length})
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="rounded-2xl bg-neutral-900/50 border border-dashed border-white/15 p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-[#5EA7FF] shrink-0">
                                    <FolderOpen className="w-6 h-6" />
                                </div>
                                <div className="space-y-1.5">
                                    <h4 className="text-lg font-semibold text-white">
                                        Auto-Gallery Ready for Your Site Photos
                                    </h4>
                                    <p className="text-sm text-neutral-400 leading-relaxed max-w-2xl">
                                        Paste your{" "}
                                        <code className="text-neutral-200 bg-white/10 px-1.5 py-0.5 rounded">
                                            .jpg
                                        </code>
                                        ,{" "}
                                        <code className="text-neutral-200 bg-white/10 px-1.5 py-0.5 rounded">
                                            .png
                                        </code>
                                        , or{" "}
                                        <code className="text-neutral-200 bg-white/10 px-1.5 py-0.5 rounded">
                                            .webp
                                        </code>{" "}
                                        photos into any folder under{" "}
                                        <code className="text-[#5EA7FF] bg-white/5 px-1.5 py-0.5 rounded">
                                            public/projects/
                                        </code>{" "}
                                        (or create new site folders there) and refresh the page — they will appear here automatically with lazy loading and a full-screen lightbox.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* ================= PROJECT GALLERY MODAL ================= */}
            <AnimatePresence>
                {activeProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setActiveProject(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96, y: 15 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 15 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-5xl max-h-[88vh] overflow-y-auto rounded-3xl bg-neutral-950/95 backdrop-blur-2xl border border-white/15 shadow-2xl p-6 sm:p-8 text-white space-y-6"
                        >
                            <button
                                type="button"
                                onClick={() => setActiveProject(null)}
                                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-20"
                                aria-label="Close Site Gallery Modal"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="space-y-2 border-b border-white/10 pb-6 pr-12">
                                <span
                                    className="text-xs font-bold tracking-wider uppercase"
                                    style={{ color: activeProject.accentHex }}
                                >
                                    {activeProject.category} · {activeProject.location}
                                </span>
                                <h3 className="text-2xl sm:text-4xl font-bold tracking-tight">
                                    {activeProject.title}
                                </h3>
                                <p className="text-sm text-neutral-300 max-w-3xl leading-relaxed">
                                    {activeProject.description}
                                </p>
                            </div>

                            {activeProject.photos.length > 0 ? (
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                                    {activeProject.photos.map((photo, idx) => (
                                        <button
                                            key={photo.src}
                                            type="button"
                                            onClick={() =>
                                                setLightboxState({
                                                    photos: activeProject.photos,
                                                    index: idx,
                                                })
                                            }
                                            className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-neutral-900 border border-white/10 hover:border-white/30 transition-all"
                                        >
                                            <Image
                                                src={photo.src}
                                                alt={photo.alt}
                                                fill
                                                sizes="(max-width: 640px) 50vw, 33vw"
                                                loading="lazy"
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="py-12 px-6 rounded-2xl bg-white/5 border border-dashed border-white/15 text-center space-y-2">
                                    <Images className="w-8 h-8 text-neutral-500 mx-auto" />
                                    <p className="text-sm font-medium text-white">
                                        No photos added in this folder yet
                                    </p>
                                    <p className="text-xs text-neutral-400">
                                        Copy site images into{" "}
                                        <code className="text-[#5EA7FF]">
                                            public/projects/{activeProject.folder}
                                        </code>{" "}
                                        and refresh to display them here.
                                    </p>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ================= FULLSCREEN LIGHTBOX VIEWER ================= */}
            <AnimatePresence>
                {lightboxState && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightboxState(null)}
                        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-8"
                    >
                        <button
                            type="button"
                            onClick={() => setLightboxState(null)}
                            className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-30"
                            aria-label="Close Lightbox"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {lightboxState.photos.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setLightboxState((prev) =>
                                            prev
                                                ? {
                                                      ...prev,
                                                      index:
                                                          (prev.index -
                                                              1 +
                                                              prev.photos.length) %
                                                          prev.photos.length,
                                                  }
                                                : null
                                        );
                                    }}
                                    className="absolute left-3 sm:left-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-30"
                                    aria-label="Previous Photo"
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setLightboxState((prev) =>
                                            prev
                                                ? {
                                                      ...prev,
                                                      index:
                                                          (prev.index + 1) %
                                                          prev.photos.length,
                                                  }
                                                : null
                                        );
                                    }}
                                    className="absolute right-3 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-30"
                                    aria-label="Next Photo"
                                >
                                    <ChevronRight className="w-6 h-6" />
                                </button>
                            </>
                        )}

                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-6xl h-[75vh] sm:h-[82vh] flex flex-col items-center justify-center gap-4"
                        >
                            <div className="relative w-full h-full rounded-2xl overflow-hidden">
                                <Image
                                    src={lightboxState.photos[lightboxState.index].src}
                                    alt={lightboxState.photos[lightboxState.index].alt}
                                    fill
                                    sizes="100vw"
                                    priority
                                    className="object-contain"
                                />
                            </div>
                            <div className="flex items-center justify-between w-full max-w-3xl px-2 text-xs sm:text-sm text-neutral-300">
                                <span className="font-medium text-white truncate">
                                    {
                                        lightboxState.photos[lightboxState.index]
                                            .projectTitle
                                    }
                                </span>
                                <span className="text-neutral-400 shrink-0 ml-4">
                                    {lightboxState.index + 1} /{" "}
                                    {lightboxState.photos.length}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
