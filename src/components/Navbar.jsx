import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["HOME", "home"],
  ["WORK", "work"],
  ["ABOUT", "about"],
  ["SERVICES", "services"],
  ["CONTACT", "contact"],
];

export default function Navbar({ brand, initials }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const sections = links.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0.05, 0.2, 0.45] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={"nav-shell" + (scrolled ? " nav-shell--scrolled" : "")}>
      <nav className="nav-bar page-gutter" aria-label="Main navigation">
        <a href="#home" className="brand" onClick={closeMenu} aria-label={brand + " home"}>
          <span className="brand__mark">{initials}</span>
          <span className="brand__name">{brand}</span>
        </a>
        <div className="nav-links">
          {links.map(([label, id]) => (
            <a key={id} href={"#" + id} className={active === id ? "nav-link is-active" : "nav-link"}>
              {label}
            </a>
          ))}
        </div>
        <a className="nav-cta" href="#contact">
          <span>LET’S TALK</span>
          <ArrowUpRight size={15} strokeWidth={1.8} />
        </a>
        <button
          className="nav-menu-button"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu__inner">
              {links.map(([label, id], index) => (
                <motion.a
                  key={id}
                  href={"#" + id}
                  className={active === id ? "mobile-menu__link is-active" : "mobile-menu__link"}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.035 }}
                >
                  <span className="mono">0{index + 1}</span>
                  {label}
                </motion.a>
              ))}
              <a href="#contact" onClick={closeMenu} className="mobile-menu__cta">START A PROJECT <ArrowUpRight size={16} /></a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
