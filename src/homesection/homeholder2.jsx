import { useLayoutEffect, useRef } from "react";
import churchImg from "../images/NewDimensionchurch6.jpg";
import churchImg1 from "../images/NewDimensionchurch4.jpg";
import churchImg2 from "../images/NewDimensionchurch5.jpg";

const MAX_TILT = 9; // degrees a card leans toward the mouse

// Put your photos in public/images/ (or change the paths).
// If a photo is missing, the gradient in `fallback` shows instead.
const CARDS = [
    {
        eyebrow: "Who we are",
      title: "About us",
        cta: "Learn more",
        href: "/about",
        image: churchImg,
        fallback: "linear-gradient(135deg, #d9822b, #6b2f12 55%, #1b0c0a)",
    },
    {
        eyebrow: "Join our community",
        title: "Connect with us",
        cta: "Sign up",
        href: "/connect",
        image: churchImg1,
        fallback: "linear-gradient(135deg, #6f9a5a, #35523a 55%, #101c14)",
    },
    {
        eyebrow: "Endless celebration",
        title: "Celebrations",
        cta: "Learn more",
        href: "/celebrations",
        image: churchImg2,
        fallback: "linear-gradient(135deg, #2b57b8, #1c1f66 55%, #0a0a24)",
    },
];

const Arrow = () => (
    <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M2 8h12M9 3l5 5-5 5" />
    </svg>
);

// Reveals every [data-reveal] group once it scrolls into view.
// Children with .reveal-item stagger in using their --i index.
function useScrollReveal() {
    const root = useRef(null);

    useLayoutEffect(() => {
        const el = root.current;
        if (!el || !("IntersectionObserver" in window)) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;

        el.classList.add("is-ready"); // content is only hidden once JS is running
        const io = new IntersectionObserver(
            (entries) =>
                entries.forEach((en) => {
                    if (!en.isIntersecting) return;
                    en.target.classList.add("is-revealed");
                    io.unobserve(en.target);
                }),
            { rootMargin: "0px 0px -10% 0px" },
        );
        el.querySelectorAll("[data-reveal]").forEach((t) => io.observe(t));
        return () => io.disconnect();
    }, []);

    return root;
}

function CardItem({ card, index }) {
    const raf = useRef(0);

    // Pointer is measured on the <li> (it never tilts), so the hit area stays
    // stable and the card doesn't jitter or flicker at its edges.
    const onMove = (e) => {
        if (e.pointerType !== "mouse") return; // touch = scrolling, no tilt
        const item = e.currentTarget;
        const { left, top, width, height } = item.getBoundingClientRect();
        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;

        cancelAnimationFrame(raf.current);
        raf.current = requestAnimationFrame(() => {
            const c = item.firstElementChild;
            c.dataset.tilting = "true";
            c.style.setProperty("--rx", `${(0.5 - y) * 2 * MAX_TILT}deg`);
            c.style.setProperty("--ry", `${(x - 0.5) * 2 * MAX_TILT}deg`);
        });
    };

    const onLeave = (e) => {
        cancelAnimationFrame(raf.current);
        const c = e.currentTarget.firstElementChild;
        delete c.dataset.tilting;
        c.style.setProperty("--rx", "0deg");
        c.style.setProperty("--ry", "0deg");
    };

    return (
        <li
            className="welcome__item reveal-item"
            style={{ "--i": index }}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
        >
            {/* Using React Router? Swap this <a href> for <Link to> */}
            <a
                className="welcome-card"
                href={card.href}
                style={{ "--fallback": card.fallback }}
            >
                <img
                    className="welcome-card__img"
                    src={card.image}
                    alt=""
                    loading="lazy"
                    onError={(e) => {
                        e.currentTarget.style.display = "none";
                    }}
                />
                <div>
                    <span className="welcome-card__eyebrow">
                        {card.eyebrow}
                    </span>
                    <h2 className="welcome-card__title">{card.title}</h2>
                </div>
                <span className="welcome-card__cta">
                    <span className="welcome-card__cta-text">{card.cta}</span>{" "}
                    <Arrow />
                </span>
            </a>
        </li>
    );
}

export default function WelcomeSection({
    churchName = "New Dimension Church",
    ctaHref = "/building-project",
    cards = CARDS,
}) {
    const root = useScrollReveal();

    return (
        <section className="welcome" ref={root}>
            <div className="welcome__inner">
                <div data-reveal>
                    <div
                        className="welcome__cta-wrap reveal-item"
                        style={{ "--i": 0 }}
                    >
                        <a className="welcome__cta" href={ctaHref}>
                            Building Project
                        </a>
                    </div>

                    <span
                        className="welcome__badge reveal-item"
                        style={{ "--i": 1 }}
                    >
                        <span role="img" aria-label="praying hands">
                            🙏
                        </span>{" "}
                        Welcome to {churchName}
                    </span>
                    <h1
                        className="welcome__title reveal-item"
                        style={{ "--i": 2 }}
                    >
                        Welcome Home!
                    </h1>
                    <p
                        className="welcome__lead reveal-item"
                        style={{ "--i": 3 }}
                    >
                        <span>
                            Dive into our teachings, events and community.
                        </span>{" "}
                        <span>Your journey of faith begins here.</span>
                    </p>
                </div>

                <ul className="welcome__cards" data-reveal>
                    {cards.map((c, i) => (
                        <CardItem key={c.href} card={c} index={i} />
                    ))}
                </ul>
            </div>
        </section>
    );
}
