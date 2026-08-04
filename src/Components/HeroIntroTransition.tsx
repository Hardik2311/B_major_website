import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "./HeroSection/HeroSection";
import Intro from "./Intro/Intro";

gsap.registerPlugin(ScrollTrigger);

const isMobile = window.matchMedia("(max-width: 640px)").matches;
const PORTAL_X = isMobile ? "52%" : "43%";
const PORTAL_Y = isMobile ? "33%" : "30%";

const HeroIntroTransition: React.FC = () => {
    const pinRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const zoomTarget = pinRef.current?.querySelector<HTMLElement>(".hero-zoom-layer");
            if (!zoomTarget || !overlayRef.current) return;

            gsap.set(zoomTarget, {
                transformOrigin: `${PORTAL_X} ${PORTAL_Y}`,
            });
            gsap.set(overlayRef.current, {
                clipPath: `circle(0% at ${PORTAL_X} ${PORTAL_Y})`,
            });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: pinRef.current,
                    start: "top top",
                    end: "+=70%",
                    scrub: 1,
                    pin: true,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            });

            tl.to(zoomTarget, { scale: 5.5, ease: "none" }, 0)
                .to(
                    overlayRef.current,
                    { clipPath: `circle(100% at ${PORTAL_X} ${PORTAL_Y})`, ease: "none" },
                    0
                );
        }, pinRef);

        let resizeTimeout: ReturnType<typeof setTimeout>;
        const resizeObserver = new ResizeObserver(() => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => ScrollTrigger.refresh(), 100);
        });

        if (pinRef.current) resizeObserver.observe(pinRef.current);

        return () => {
            ctx.revert();
            resizeObserver.disconnect();
            clearTimeout(resizeTimeout);
        };
    }, []);

    return (
        <div className="relative w-full bg-[#050505]">
            {/* Pinned stage: Hero zooms in, Intro reveals through the portal mask */}
            <div ref={pinRef} className="relative w-full overflow-visible">
                <div className="absolute inset-0 z-0 h-screen">
                    <Hero />
                </div>

                <div
                    ref={overlayRef}
                    className="relative z-10 w-full bg-[#050505]"
                    style={{ willChange: "clip-path" }}
                >
                    <Intro />
                </div>
            </div>
        </div>
    );
};

export default HeroIntroTransition;