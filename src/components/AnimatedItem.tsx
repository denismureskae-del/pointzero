import { motion, useAnimation, type HTMLMotionProps, type TargetAndTransition } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

interface AnimatedItemProps extends Omit<HTMLMotionProps<"div">, "children" | "initial"> {
  children: ReactNode;
  className?: string;
  delay?: number;
  initial?: TargetAndTransition;
}

const AnimatedItem = ({ children, className = "", delay = 0, initial = { opacity: 0, y: 20, scale: 0.95 }, transition, whileInView: _whileInView, viewport: _viewport, ...props }: AnimatedItemProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  // SSR and the first hydrated render stay visible. Animate only offscreen content after mounting.
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.IntersectionObserver) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    controls.set(initial);
    const show = () => { void controls.start({ opacity: 1, x: 0, y: 0, scale: 1 }); };
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { show(); observer.disconnect(); }
    }, { threshold: 0, rootMargin: "0px 0px -50px 0px" });
    observer.observe(element);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onPreference = () => {
      if (preference.matches) { observer.disconnect(); controls.stop(); controls.set({ opacity: 1, x: 0, y: 0, scale: 1 }); }
    };
    preference.addEventListener("change", onPreference);
    return () => { observer.disconnect(); preference.removeEventListener("change", onPreference); };
  }, [controls]);
  return (
    <motion.div
      {...props}
      ref={ref}
      initial={false}
      animate={controls}
      transition={transition ?? {
        duration: 0.5,
        delay,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedItem;
