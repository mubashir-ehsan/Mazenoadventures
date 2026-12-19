import { useEffect, useRef, useState, type ComponentType } from "react";

export interface StatItem {
  value: number;
  label: string;
  suffix?: string;
  icon?: ComponentType<{ className?: string }>;
}

interface StatsBarProps {
  items: StatItem[];
  variant?: "surface" | "dark" | "light";
}

const StatsBar = ({ items, variant = "surface" }: StatsBarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const tone =
    variant === "dark"
      ? "bg-mountain-rock text-white"
      : variant === "light"
        ? "bg-background text-foreground border-y border-border"
        : "bg-muted/50 text-foreground";

  return (
    <section className={`section-sm ${tone}`}>
      <div className="container mx-auto px-4 max-w-7xl">
        <div ref={ref} className="grid grid-cols-2 gap-y-10 gap-x-4 md:grid-cols-4">
          {items.map((item, index) => (
            <CountStat key={item.label} item={item} started={started} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const CountStat = ({
  item,
  started,
  index,
}: {
  item: StatItem;
  started: boolean;
  index: number;
}) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!started) return;
    const duration = 1400;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * item.value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, item.value]);

  const Icon = item.icon;
  return (
    <div
      className="flex flex-col items-center text-center px-2"
      style={{ animation: `fadeUp 0.6s ease-out ${index * 90}ms both` }}
    >
      {Icon && <Icon className="mb-3 h-6 w-6 text-primary opacity-90" />}
      <div className="stat-value text-gradient">
        {display}
        {item.suffix}
      </div>
      <div className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] opacity-70">
        {item.label}
      </div>
    </div>
  );
};

export default StatsBar;
