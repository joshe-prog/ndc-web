import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import img1 from "../images/NewDimensionchurchlogo.PNG";

// Adjust the `to` paths so they match your existing routes.
const NAV_ITEMS = [
    { label: "Home", to: "/", end: true },
    {
        label: "About",
        to: "/about",
        children: [
            { label: "Our Story", to: "/about/our-story" },
            { label: "Our Vision & Mission", to: "/about/vision-mission" },
            { label: "Leadership", to: "/about/leadership" },
            { label: "Our Beliefs", to: "/about/beliefs" },
        ],
    },
    { label: "Event", to: "/event" },
    { label: "Give", to: "/give" },
    { label: "Gallery", to: "/gallery" },
];

const DONATE_PATH = "/give";

const linkClass = ({ isActive }) =>
    `navbar__link${isActive ? " is-active" : ""}`;

function Chevron() {
    return (
        <svg
            className="navbar__chevron"
            viewBox="0 0 12 12"
            width="12"
            height="12"
            aria-hidden="true"
            focusable="false"
        >
            <path
                d="M2 4.25 6 8l4-3.75"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function NavDropdownItem({ item }) {
    const [open, setOpen] = useState(false);
    const itemRef = useRef(null);
    const toggleRef = useRef(null);
    const { pathname } = useLocation();
    const menuId = `submenu-${item.label.toLowerCase()}`;

    // Close after navigating
    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    // Mouse hover only; touch and keyboard use the toggle button
    const handlePointerEnter = (e) => {
        if (e.pointerType === "mouse") setOpen(true);
    };
    const handlePointerLeave = (e) => {
        if (e.pointerType === "mouse") setOpen(false);
    };

    const handleBlur = (e) => {
        if (!itemRef.current.contains(e.relatedTarget)) setOpen(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Escape" && open) {
            setOpen(false);
            toggleRef.current?.focus();
        }
    };

    return (
        <li
            ref={itemRef}
            className={`navbar__item navbar__item--dropdown${open ? " is-open" : ""}`}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
        >
            <NavLink to={item.to} className={linkClass}>
                {item.label}
            </NavLink>

            <button
                ref={toggleRef}
                type="button"
                className="navbar__toggle"
                aria-expanded={open}
                aria-controls={menuId}
                aria-label={`${item.label} submenu`}
                onClick={() => setOpen((o) => !o)}
            >
                <Chevron />
            </button>

            <div className="navbar__dropdown">
                <ul id={menuId} className="navbar__dropdown-list">
                    {item.children.map((child) => (
                        <li key={child.to}>
                            <NavLink to={child.to} className="navbar__sublink">
                                <span className="navbar__sublink-text">
                                    {child.label}
                                </span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </li>
    );
}

export default function Navbar({
    logoSrc = "/logo.png",
    churchName = "Church",
}) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    // Show the dark background once the page has been scrolled a little
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll(); // in case the page loads already scrolled
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!menuOpen) return undefined;
        const onKeyDown = (e) => {
            if (e.key === "Escape") setMenuOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [menuOpen]);

    return (
        <header className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
            <div className="navbar__inner">
                <Link
                    to="/"
                    className="navbar__logo"
                    aria-label={`${churchName} home`}
                >
                    <img src={img1} alt="" className="navbar__logo1" />
                </Link>

                <nav
                    id="primary-nav"
                    className={`navbar__nav${menuOpen ? " is-open" : ""}`}
                    aria-label="Primary"
                >
                    <ul className="navbar__list">
                        {NAV_ITEMS.map((item) =>
                            item.children ? (
                                <NavDropdownItem key={item.to} item={item} />
                            ) : (
                                <li key={item.to} className="navbar__item">
                                    <NavLink
                                        to={item.to}
                                        end={item.end}
                                        className={linkClass}
                                    >
                                        {item.label}
                                    </NavLink>
                                </li>
                            ),
                        )}
                    </ul>
                </nav>

                <Link to={DONATE_PATH} className="navbar__donate mb-1">
                    Donate Now
                </Link>

                <button
                    type="button"
                    className={`navbar__burger${menuOpen ? " is-open" : ""}`}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="primary-nav"
                    onClick={() => setMenuOpen((o) => !o)}
                >
                    <span />
                    <span />
                    <span />
                </button>
            </div>
        </header>
    );
}