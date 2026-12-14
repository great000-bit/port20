import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

const PARSE = /^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/;

/** Counts a figure such as "1,177", "18.6K" or "+2,482.9%" up from zero when it scrolls into view. */
export default function CountUp({ value, duration = 1.5 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const match = PARSE.exec(value);
  const target = match ? parseFloat(match[2].replace(/,/g, "")) : 0;
  const decimals = match && match[2].includes(".") ? match[2].split(".")[1].length : 0;
  const reduced = typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [n, setN] = useState(reduced ? target : 0);

  useEffect(() => {
    if (!inView || !match || reduced) return;
    const controls = animate(0, target, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: setN });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target, duration, reduced]);

  if (!match) return <span ref={ref} className="cu">{value}</span>;
  const shown = n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span ref={ref} className="cu" aria-label={value}>
      {match[1]}
      {shown}
      {match[3]}
    </span>
  );
}
