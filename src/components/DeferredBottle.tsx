import { Suspense, lazy, useEffect, useRef, useState } from "react";

const Bottle3D = lazy(() => import("./Bottle3D"));

export default function DeferredBottle() {
  const stage = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = stage.current;
    if (!element || visible) return;
    // Keep the WebGL bundle off the initial page load until the 3D feature is near view.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "160px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div className="bottle-stage" ref={stage}>
      {visible && <Suspense fallback={<div className="bottle-loading" />}><Bottle3D /></Suspense>}
      <span className="bottle-halo" />
    </div>
  );
}
