import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useRef, useState } from "react";

// ─── YOUR WORKS ──────────────────────────────────────────────────────────────
// Replace `image` with your actual project screenshots.
// Replace `link`  with the live URL / Figma file link.
const works = [
  {
    id: 1,
    title: "E-Commerce Mobile App",
    description:
      "End-to-end UI design — from user research & wireframes to a fully interactive Figma prototype with a custom design system.",
    tags: ["Figma", "UX Research", "Prototyping", "Design System"],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&q=80",
    link: "https://figma.com",
    accent: "#7c3aed",
  },
  {
    id: 2,
    title: "Healthcare Dashboard",
    description:
      "A clean, data-dense dashboard redesign for a healthcare SaaS platform focused on accessibility and clear data visualisation.",
    tags: ["Figma", "Dashboard", "Accessibility", "B2B SaaS"],
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&q=80",
    link: "https://figma.com",
    accent: "#0891b2",
  },
  {
    id: 3,
    title: "Travel Booking Website",
    description:
      "High-fidelity web designs with immersive hero sections, intuitive search flows, and a comprehensive component library.",
    tags: ["Web Design", "Figma", "Component Library", "UX"],
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&q=80",
    link: "https://figma.com",
    accent: "#059669",
  },
  {
    id: 4,
    title: "FinTech Wallet App",
    description:
      "Modern wallet app UI with dark-mode-first design, smooth micro-interactions and consistent language across iOS & Android.",
    tags: ["Mobile UI", "Figma", "Dark Mode", "FinTech"],
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900&q=80",
    link: "https://figma.com",
    accent: "#d97706",
  },
  {
    id: 5,
    title: "SaaS Landing Page",
    description:
      "Conversion-focused landing page — bold typography, animated sections, and clear CTAs crafted entirely in Figma.",
    tags: ["Landing Page", "Figma", "Conversion Design", "SaaS"],
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900&q=80",
    link: "https://figma.com",
    accent: "#db2777",
  },
];
// ─────────────────────────────────────────────────────────────────────────────

const DRAG_CLICK_THRESHOLD = 8; // px — less than this = treat as click, not drag

// ── Single card ──────────────────────────────────────────────────────────────
function WorkCard({ work, isActive, index, current, total, onClick }) {
  return (
    <div
      className="relative h-full rounded-2xl overflow-hidden shrink-0"
      style={{ width: "100%" }}
    >
      {/* Image */}
      <img
        src={work.image}
        alt={work.title}
        draggable={false}
        className={`w-full h-full object-cover transition-transform duration-700 ${isActive ? "scale-100" : "scale-105"
          }`}
      />

      {/* Accent colour wash */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          backgroundColor: work.accent,
          opacity: isActive ? 0.18 : 0.35,
          mixBlendMode: "multiply",
        }}
      />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

      {/* Counter */}
      <div className="absolute top-4 right-4 text-[11px] font-mono text-white/40 select-none">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>

      {/* "Preview" label for inactive card */}
      {!isActive && (
        <div className="absolute top-4 left-4 text-[10px] font-mono uppercase tracking-widest text-white/40 select-none">
          Next →
        </div>
      )}

      {/* Bottom info — always visible for active, minimal for preview */}
      <div className={`absolute bottom-0 left-0 right-0 p-5 sm:p-6 transition-all duration-500`}>
        {isActive && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {work.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full border border-white/20 bg-white/10 text-white/75 backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-end justify-between gap-3">
          <div>
            <h3
              className={`font-bold text-white font-poiret tracking-wide leading-tight transition-all duration-300 ${isActive ? "text-xl sm:text-2xl" : "text-base sm:text-lg text-white/70"
                }`}
            >
              {work.title}
            </h3>
            {isActive && (
              <p className="mt-1.5 text-xs sm:text-sm text-neutral-300/75 leading-relaxed line-clamp-2 max-w-sm">
                {work.description}
              </p>
            )}
          </div>

          {/* Visit link — only on active card, stops drag propagation */}
          {isActive && (
            <a
              href={work.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold
                text-white border border-white/25 bg-white/10 backdrop-blur-sm
                hover:bg-white hover:text-black transition-all duration-300 z-10 relative"
            >
              <ExternalLink size={11} />
              <span>Visit</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main component ───────────────────────────────────────────────────────────
export default function WorksSwiper() {
  const [current, setCurrent] = useState(0);
  const [prevHovered, setPrevHovered] = useState(false);
  const [nextHovered, setNextHovered] = useState(false);
  const trackRef = useRef(null);
  const pointerStartX = useRef(0);
  const pointerDelta = useRef(0);
  const isDragging = useRef(false);

  const total = works.length;
  const next = (current + 1) % total;

  // ── navigation ──
  const go = (dir) => {
    setCurrent((prev) => (prev + dir + total) % total);
  };

  // ── pointer handlers (distinguish drag vs click) ──
  const onPointerDown = (e) => {
    pointerStartX.current = e.clientX;
    pointerDelta.current = 0;
    isDragging.current = false;
    // NOTE: NO setPointerCapture — it hijacks hover events on sibling buttons
  };

  const onPointerMove = (e) => {
    pointerDelta.current = e.clientX - pointerStartX.current;
    if (Math.abs(pointerDelta.current) > DRAG_CLICK_THRESHOLD) {
      isDragging.current = true;
    }
  };

  const onPointerUp = () => {
    if (isDragging.current) {
      if (pointerDelta.current < -DRAG_CLICK_THRESHOLD) go(1);
      else if (pointerDelta.current > DRAG_CLICK_THRESHOLD) go(-1);
    }
    isDragging.current = false;
  };

  // Clicking the preview card advances the slider
  const onPreviewClick = (e) => {
    if (isDragging.current) { e.preventDefault(); return; }
    go(1);
  };

  // Clicking the main card opens the link (if not dragging)
  const onMainClick = (e) => {
    if (isDragging.current) { e.preventDefault(); }
  };

  return (
    <section className="w-full py-16 px-4 sm:px-8 md:px-14 flex flex-col gap-8">

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-neutral-500 tracking-widest uppercase mb-1">
            Selected Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-poiret tracking-wide">
            My Projects
          </h2>
        </div>

        {/* Arrows — hover driven by React state, NOT CSS group-hover */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => go(-1)}
            onMouseEnter={() => setPrevHovered(true)}
            onMouseLeave={() => setPrevHovered(false)}
              onPointerDown={(e) => e.stopPropagation()}
            aria-label="Previous project"
            // style={{
            //   cursor: "pointer",
            //   backgroundColor: prevHovered ? "white" : "rgba(255,255,255,0.1)",
            //   borderColor: prevHovered ? "white" : "rgba(255,255,255,0.25)",
            //   transition: "background-color 0.3s, border-color 0.3s",
            // }}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold
                text-white border border-white/25 bg-white/10 backdrop-blur-sm
                hover:bg-white hover:text-black transition-all duration-300 z-10 relative"
          >
            <ArrowLeft
              size={17}
              // style={{ color: prevHovered ? "black" : "white", transition: "color 0.3s" }}
            />
          </button>

          <span className="text-xs font-mono text-neutral-500 tabular-nums w-14 text-center select-none">
            {String(current + 1).padStart(2, "00")} / {String(total).padStart(2, "00")}
          </span>

          <button
            onClick={() => go(1)}
            onMouseEnter={() => setNextHovered(true)}
            onMouseLeave={() => setNextHovered(false)}
            aria-label="Next project"
            // style={{
            //   cursor: "pointer",
            //   backgroundColor: nextHovered ? "white" : "rgba(255,255,255,0.1)",
            //   borderColor: nextHovered ? "white" : "rgba(255,255,255,0.25)",
            //   transition: "background-color 0.3s, border-color 0.3s",
            // }}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold
                text-white border border-white/25 bg-white/10 backdrop-blur-sm
                hover:bg-white hover:text-black transition-all duration-300 z-10 relative"
          >
            <ArrowRight
              size={17}
              style={{ color: nextHovered ? "black" : "white", transition: "color 0.3s" }}
            />
          </button>
        </div>
      </div>

      {/* ── Track ── */}
      <div
        ref={trackRef}
        className="relative w-full touch-pan-y"
        style={{ height: "clamp(280px, 48vw, 500px)", cursor: isDragging.current ? "grabbing" : "grab" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* Two-card layout: main card (left ~60%) + preview card (right ~38%) */}
        <div className="absolute inset-0 flex gap-3 sm:gap-4">

          {/* ── Main (active) card ── */}
          <motion.a
            key={`main-${current}`}
            href={works[current].link}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            onClick={onMainClick}
            initial={{ opacity: 0, scale: 0.94, x: -30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
            className="relative rounded-2xl overflow-hidden shrink-0"
            style={{ width: "60%", height: "100%" }}
          >
            <WorkCard
              work={works[current]}
              isActive={true}
              index={current}
              current={current}
              total={total}
            />
          </motion.a>

          {/* ── Preview (next) card ── */}
          <motion.div
            key={`preview-${next}`}
            onClick={onPreviewClick}
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
            className="relative rounded-2xl overflow-hidden shrink-0 cursor-pointer"
            style={{ width: "calc(40% - 0.75rem)", height: "100%" }}
            title={`Next: ${works[next].title}`}
          >
            {/* Dim overlay + "click to advance" hint */}
            <div className="absolute inset-0 bg-black/30 z-10 rounded-2xl transition-opacity duration-300 hover:bg-black/10" />

            <WorkCard
              work={works[next]}
              isActive={false}
              index={next}
              current={current}
              total={total}
            />

            {/* Centred play hint on hover */}
            <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold">
                <ArrowRight size={13} />
                Next
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Dot indicators ── */}
      <div className="flex items-center justify-center gap-2">
        {works.map((w, i) => (
          <button
            key={w.id}
            onClick={() => setCurrent(i)}
            aria-label={`Go to project ${i + 1}`}
            className="rounded-full transition-all duration-400"
            style={{
              width: i === current ? "26px" : "7px",
              height: "7px",
              backgroundColor:
                i === current ? works[current].accent : "rgba(255,255,255,0.18)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
