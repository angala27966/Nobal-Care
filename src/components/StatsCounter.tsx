import { useEffect, useState, useRef } from "react";
import { Home, Heart, Stethoscope, Award } from "lucide-react";
import { StatItem } from "../types";

interface StatsCounterProps {
  stats: StatItem[];
}

export default function StatsCounter({ stats }: StatsCounterProps) {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="bg-brand-teal-dark text-white py-16 px-4 md:px-8 border-b border-brand-gold bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-teal-dark/60 via-brand-teal-dark to-brand-teal-dark"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center">
              <div className="mb-4 p-3.5 bg-white/10 rounded-2xl text-brand-gold shadow-inner">
                {stat.iconName === "Home" && <Home className="w-8 h-8" />}
                {stat.iconName === "Heart" && <Heart className="w-8 h-8 fill-brand-gold" />}
                {stat.iconName === "Stethoscope" && <Stethoscope className="w-8 h-8" />}
                {stat.iconName === "Award" && <Award className="w-8 h-8" />}
              </div>
              <div className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight mb-2 text-white">
                <CountUp target={stat.targetValue} startTrigger={isVisible} />
                <span className="text-brand-gold">{stat.suffix}</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-300 font-medium max-w-[120px] sm:max-w-none leading-snug uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CountUp({ target, startTrigger }: { target: number; startTrigger: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startTrigger) return;

    let startTime: number | null = null;
    const duration = 1500; // ms

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      // Easing function: easeOutExpo
      const easeValue = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);
      
      setCount(Math.floor(easeValue * target));

      if (progress < duration) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [target, startTrigger]);

  return <>{count}</>;
}
