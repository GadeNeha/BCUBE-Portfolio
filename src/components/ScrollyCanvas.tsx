"use client";

import { useEffect, useRef } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 75; // 0 to 74

export default function ScrollyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);

  const renderFrame = (index: number) => {
    const imgs = imagesRef.current;
    const canvas = canvasRef.current;
    if (!canvas || imgs.length === 0) return;

    const clampedIndex = Math.max(0, Math.min(FRAME_COUNT - 1, index));
    currentFrameRef.current = clampedIndex;

    // Fall back to nearest loaded frame if target frame is still decoding
    let img = imgs[clampedIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      img = imgs.find((candidate) => candidate && candidate.complete && candidate.naturalWidth > 0) ?? img;
      if (!img || !img.complete || img.naturalWidth === 0) return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // HiDPI / Retina backing resolution prevents blurry scaling on high-DPI screens
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetWidth = Math.floor(window.innerWidth * dpr);
    const targetHeight = Math.floor(window.innerHeight * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // Object-fit: cover logic
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.naturalWidth / img.naturalHeight;

    let drawWidth: number;
    let drawHeight: number;
    let offsetX: number;
    let offsetY: number;

    if (canvasRatio > imgRatio) {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      offsetX = 0;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      drawHeight = canvas.height;
      offsetX = (canvas.width - drawWidth) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Preload images with onload attached before setting src
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = new Array(FRAME_COUNT);
    imagesRef.current = loadedImages;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(2, "0");

      img.onload = () => {
        if (i === currentFrameRef.current || i === 0) {
          renderFrame(currentFrameRef.current);
        }
      };

      img.src = `/sequence/frame_${frameNumber}_delay-0.066s.png`;
      loadedImages[i] = img;

      if (i === 0 && img.complete && img.naturalWidth > 0) {
        renderFrame(0);
      }
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    renderFrame(Math.round(latest));
  });

  // Re-render on window resize
  useEffect(() => {
    const handleResize = () => {
      renderFrame(Math.round(frameIndex.get()));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="h-full w-full block contrast-[1.12] brightness-[1.08] saturate-[1.06]"
        />
      </div>
    </div>
  );
}
