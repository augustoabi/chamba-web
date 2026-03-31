"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface UseCountUpOptions {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

export function useCountUp({
  end,
  duration = 2,
  suffix = "",
  prefix = "",
  decimals = 0,
}: UseCountUpOptions) {
  const [value, setValue] = useState(`${prefix}0${suffix}`);
  const ref = useRef<HTMLElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    if (!ref.current) return;

    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: "top 80%",
      onEnter: () => {
        if (triggered.current) return;
        triggered.current = true;

        const obj = { val: 0 };
        gsap.to(obj, {
          val: end,
          duration,
          ease: "power2.out",
          onUpdate: () => {
            const formatted =
              decimals > 0
                ? obj.val.toFixed(decimals)
                : Math.floor(obj.val).toLocaleString("es-AR");
            setValue(`${prefix}${formatted}${suffix}`);
          },
        });
      },
    });

    return () => trigger.kill();
  }, [end, duration, suffix, prefix, decimals]);

  return { ref, value };
}
