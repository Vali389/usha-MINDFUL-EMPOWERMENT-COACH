import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { useRouter } from "../context/RouterContext";
import logoImg from "../assets/usha_logo.jpg";
import { WhatsAppIcon } from "./EnrollmentForm";

interface NavbarProps {
  onOpenModal: (course?: string) => void;
}

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Contact", path: "/contact" },
];

export function Navbar({ onOpenModal }: NavbarProps) {
  const { currentPath, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (path: string) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-border/80 bg-background/90 shadow-md backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 py-3">
          {/* LOGO & TITLE */}
          <button
            onClick={() => handleLinkClick("/")}
            className="flex min-w-0 items-center gap-3 text-left transition hover:opacity-90"
          >
            <div className="relative">
              <img
                src={logoImg}
                alt="Usha Patta"
                className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-primary/40 shadow-gold"
              />
              <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-primary-foreground">
                ✓
              </span>
            </div>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-lg font-bold text-gold">
                Usha Patta
              </span>
              <span className="block truncate text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Mindful Empowerment &amp; Art
              </span>
            </span>
          </button>

          {/* DESKTOP NAV LINKS */}
          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.path === "/"
                  ? currentPath === "/"
                  : currentPath === link.path || currentPath.startsWith(`${link.path}/`);
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.path);
                  }}
                  className={`relative cursor-pointer text-sm font-medium transition duration-200 ${
                    isActive
                      ? "text-gold font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-gold" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* ACTIONS */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenModal("General Enrollment")}
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-gold transition hover:scale-[1.03] hover:brightness-110"
            >
              Enroll Now <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <a
              href="https://wa.me/916300173482?text=Hello%20Usha%2C%20I%20would%20like%20to%20know%20more%20about%20your%20programs."
              target="_blank"
              rel="noreferrer"
              aria-label="Direct WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_2px_15px_rgba(37,211,102,0.4)] transition hover:scale-110"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <button
              aria-label="Open mobile menu"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-full border border-border p-2.5 text-foreground md:hidden hover:border-primary"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FULLSCREEN MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background/95 backdrop-blur-2xl md:hidden animate-fadeup">
          <div className="flex items-center justify-between p-5 border-b border-border/60">
            <button
              onClick={() => handleLinkClick("/")}
              className="flex items-center gap-2.5"
            >
              <img
                src={logoImg}
                alt="Usha Patta"
                className="h-9 w-9 rounded-full object-cover ring-1 ring-primary/40"
              />
              <span className="font-display font-bold text-gold text-lg">Usha Patta</span>
            </button>
            <button
              aria-label="Close mobile menu"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full border border-border p-2.5 text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center items-center gap-8 p-6 text-center">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.path === "/"
                  ? currentPath === "/"
                  : currentPath === link.path || currentPath.startsWith(`${link.path}/`);
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.path);
                  }}
                  className={`cursor-pointer text-2xl font-bold transition ${
                    isActive ? "text-gold" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal("General Enrollment");
              }}
              className="mt-4 w-full max-w-xs rounded-full bg-gold py-3.5 text-sm font-bold text-primary-foreground shadow-gold"
            >
              Enroll Now
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
