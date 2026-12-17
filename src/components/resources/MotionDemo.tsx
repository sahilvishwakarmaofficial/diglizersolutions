import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
export function MotionDemo() {
  const [time, setTime] = useState(6),
    [playing, setPlaying] = useState(false),
    [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
    const update = () => {
      setReduced(m.matches);
      if (m.matches) {
        setPlaying(false);
        setTime(6);
      }
    };
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const start = performance.now() - time * 1000;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1000, 6);
      setTime(t);
      if (t < 6) frame = requestAnimationFrame(tick);
      else setPlaying(false);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);
  return (
    <figure>
      <div
        className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-muted"
        aria-label="Six-second fictional performance-card demonstration"
      >
        <div className="relative mx-auto flex w-3/5 flex-col items-center justify-center rounded-lg border border-primary/20 bg-background p-4 text-center shadow-sm sm:p-8">
          <p className="text-xs font-semibold text-primary">Fictional demonstration</p>
          <p className="my-2 font-display text-4xl font-bold sm:text-6xl">
            {Math.round((time / 6) * 100)}
          </p>
          <p className="text-[10px] font-semibold sm:text-sm">Built with Creative Direction</p>
          <span className="mt-3 h-2 w-2 rounded-full bg-brand-pink" aria-hidden="true" />
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-muted-foreground">
        1920×1080 composition · six seconds · fictional data, not a campaign result. This browser
        preview demonstrates the timing; it is not a rendered HyperFrames export.
      </figcaption>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button
          className="min-h-11"
          variant="outline"
          disabled={reduced}
          onClick={() => {
            if (time >= 6) setTime(0);
            setPlaying(!playing);
          }}
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          {playing ? "Pause" : "Play Preview"}
        </Button>
        <Button
          variant="outline"
          className="min-h-11"
          onClick={() => {
            setPlaying(false);
            setTime(6);
          }}
        >
          <RotateCcw aria-hidden="true" />
          Static Final Frame
        </Button>
        <p className="self-center text-xs text-muted-foreground" role="status">
          {reduced ? "Reduced motion: static final frame." : `${time.toFixed(1)} / 6.0 seconds`}
        </p>
      </div>
    </figure>
  );
}
