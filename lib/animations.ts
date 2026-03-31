import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Fade in + slide up from below */
export function fadeInUp(
  elements: gsap.TweenTarget,
  trigger: Element,
  options: { delay?: number; stagger?: number; y?: number } = {}
) {
  const { delay = 0, stagger = 0.1, y = 60 } = options;

  gsap.from(elements, {
    y,
    opacity: 0,
    duration: 0.8,
    delay,
    stagger,
    ease: "power3.out",
    scrollTrigger: {
      trigger,
      start: "top 80%",
      toggleActions: "play none none none",
    },
  });
}

/** Fade in from left or right */
export function fadeInFromSide(
  elements: gsap.TweenTarget,
  trigger: Element,
  direction: "left" | "right",
  options: { delay?: number; distance?: number } = {}
) {
  const { delay = 0, distance = 100 } = options;
  const x = direction === "left" ? -distance : distance;

  gsap.from(elements, {
    x,
    opacity: 0,
    duration: 1,
    delay,
    ease: "power3.out",
    scrollTrigger: {
      trigger,
      start: "top 75%",
      toggleActions: "play none none none",
    },
  });
}

/** Character-by-character text reveal */
export function splitTextReveal(element: Element) {
  const text = element.textContent || "";
  element.textContent = "";

  const chars = text.split("").map((char) => {
    const span = document.createElement("span");
    span.className = "split-char";
    span.textContent = char === " " ? "\u00A0" : char;
    span.style.opacity = "0";
    span.style.transform = "translateY(20px)";
    element.appendChild(span);
    return span;
  });

  gsap.to(chars, {
    opacity: 1,
    y: 0,
    duration: 0.5,
    stagger: 0.02,
    ease: "power2.out",
    scrollTrigger: {
      trigger: element,
      start: "top 85%",
      toggleActions: "play none none none",
    },
  });
}

/** Word-by-word text reveal */
export function splitWordReveal(element: Element) {
  const text = element.textContent || "";
  element.textContent = "";

  const words = text.split(" ").map((word, i) => {
    const span = document.createElement("span");
    span.className = "split-word";
    span.textContent = word;
    span.style.opacity = "0";
    span.style.transform = "translateY(30px)";
    element.appendChild(span);
    if (i < text.split(" ").length - 1) {
      element.appendChild(document.createTextNode(" "));
    }
    return span;
  });

  gsap.to(words, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.05,
    ease: "power3.out",
    scrollTrigger: {
      trigger: element,
      start: "top 85%",
      toggleActions: "play none none none",
    },
  });
}

/** Pin an element while scrolling through content */
export function createPin(
  pinElement: Element,
  trigger: Element,
  options: { endOffset?: string; scrub?: boolean | number } = {}
) {
  const { endOffset = "bottom bottom", scrub = true } = options;

  return ScrollTrigger.create({
    trigger,
    pin: pinElement,
    start: "top top",
    end: endOffset,
    scrub,
    anticipatePin: 1,
  });
}

/** Horizontal scroll triggered by vertical scroll */
export function horizontalScroll(
  container: Element,
  scrollContent: Element
) {
  gsap.to(scrollContent, {
    xPercent: -100,
    x: () => window.innerWidth,
    ease: "none",
    scrollTrigger: {
      trigger: container,
      pin: true,
      scrub: 1,
      end: () =>
        `+=${(scrollContent as HTMLElement).scrollWidth - window.innerWidth}`,
      anticipatePin: 1,
    },
  });
}

/** Background color transition between sections */
export function bgColorTransition(
  trigger: Element,
  fromColor: string,
  toColor: string
) {
  gsap.fromTo(
    trigger,
    { backgroundColor: fromColor },
    {
      backgroundColor: toColor,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: "top bottom",
        end: "top top",
        scrub: true,
      },
    }
  );
}
