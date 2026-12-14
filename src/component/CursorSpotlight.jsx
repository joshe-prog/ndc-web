
import { useEffect, useRef } from "react";

const CursorSpotlight = () => {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;

        if (!el || window.matchMedia("(hover: none)").matches) return;

        const pos = { x: 0, y: 0 };
        const target = { x: 0, y: 0 };
        let raf = null;
        let first = true;

        const render = () => {
            pos.x += (target.x - pos.x) * 0.18;
            pos.y += (target.y - pos.y) * 0.18;

            el.style.setProperty("--x", `${pos.x}px`);
            el.style.setProperty("--y", `${pos.y}px`);

            const settled =
                Math.abs(target.x - pos.x) < 0.5 &&
                Math.abs(target.y - pos.y) < 0.5;

            raf = settled ? null : requestAnimationFrame(render);
        };

        const onMove = (e) => {
            target.x = e.clientX;
            target.y = e.clientY;

            if (first) {
                pos.x = e.clientX;
                pos.y = e.clientY;
                first = false;
            }

            el.classList.add("is-visible");

            if (raf === null) {
                raf = requestAnimationFrame(render);
            }
        };

        const onLeave = () => el.classList.remove("is-visible");

        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("mouseleave", onLeave);

        return () => {
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("mouseleave", onLeave);

            if (raf !== null) cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <div
            ref={ref}
            className="cursor-spotlight"
            aria-hidden="true"
        />
    );
};

export default CursorSpotlight;
