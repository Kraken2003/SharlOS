import createGlobe from "cobe";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function Globe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const r = useRef(0);

  useEffect(() => {
    let phi = 0;
    let width = 0;
    let height = 0;

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth;
        height = canvasRef.current.offsetHeight;
      }
    };
    
    // Initial size check
    window.addEventListener('resize', onResize);
    onResize();

    if (!canvasRef.current) return;

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: width * 2 || 1000, // Fallback width
      height: height * 2 || 1000, // Fallback height
      phi: 0,
      theta: 0.2,
      dark: 1, // 0 to 1
      diffuse: 1.2,
      mapSamples: 20000,
      mapBrightness: 6,
      baseColor: [0.05, 0.05, 0.08], // Dark background
      markerColor: [0.5, 0.8, 1], // Light blue highlight
      glowColor: [0.02, 0.02, 0.05], // Subtle glow
      markers: [{ location: [28.6139, 77.209], size: 0.06 }],
      offset: [0, 0],
      scale: 1,
      onRender: (state) => {
        // Update phi based on auto-rotation + drag
        // Determine rotation speed
        state.phi = phi + r.current;
        state.width = width * 2;
        state.height = height * 2;
        
        // Make it auto-rotate slowly
        phi += 0.003;
      },
    });

    // Cleanup
    return () => {
      globe.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, []); // Empty dependency array ensures it runs only once!

  return (
    <div
      className={cn(
        "relative w-full h-full flex items-center justify-center cursor-move",
        className
      )}
      onPointerDown={(e) => {
        pointerInteracting.current =
          e.clientX - pointerInteractionMovement.current;
        e.currentTarget.style.cursor = "grabbing";
      }}
      onPointerUp={(e) => {
        pointerInteracting.current = null;
        e.currentTarget.style.cursor = "grab";
      }}
      onPointerOut={(e) => {
        pointerInteracting.current = null;
        e.currentTarget.style.cursor = "grab";
      }}
      onMouseMove={(e) => {
        if (pointerInteracting.current !== null) {
          const delta = e.clientX - pointerInteracting.current;
          pointerInteractionMovement.current = delta;
          // Use the ref to update rotation without triggering re-render
          r.current = delta / 200;
        }
      }}
      onTouchMove={(e) => {
        if (pointerInteracting.current !== null && e.touches[0]) {
          const delta = e.touches[0].clientX - pointerInteracting.current;
          pointerInteractionMovement.current = delta;
          r.current = delta / 200;
        }
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          maxWidth: "100%",
          aspectRatio: "1",
        }}
        className="size-full opacity-90 transition-opacity duration-500 [contain:layout_paint_size]"
      />
    </div>
  );
}
