"use client";

import { useEffect, useRef } from "react";

/** Static film grain painted once per resize. Decorative only. */
export default function Grain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const paint = () => {
      const w = Math.max(1, Math.floor(window.innerWidth / 2));
      const h = Math.max(1, Math.floor(window.innerHeight / 2));
      cv.width = w;
      cv.height = h;
      const img = ctx.createImageData(w, h);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = Math.random() * 255;
        d[i] = v;
        d[i + 1] = v;
        d[i + 2] = v;
        d[i + 3] = Math.random() < 0.5 ? 255 : 0;
      }
      ctx.putImageData(img, 0, 0);
    };

    paint();
    let t: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(paint, 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="grain" aria-hidden="true" />;
}
