"use client"
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { usePathname } from 'next/navigation'
import Link from "next/link";
import { User,Minus,Menu } from "lucide-react";

export function Header() {
  const pathname = usePathname()
  
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  
  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 48);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);
  const overHero = pathname === "/" && !scrolled;
  const links: { label: string; view: string }[] = [
    { label: "Home", view: "/" },
    { label: "Our Story", view: "about" },
    { label: "Menu", view: "menu" },
  ];
  return (
    <header
      className={`${pathname === "/" ? "fixed inset-x-0 top-0" : "sticky top-0"} z-50 border-b transition-[background-color,border-color,color] duration-300 ${overHero ? "border-transparent bg-transparent text-white" : "border-[#b9c0ba] bg-[#f0f2f0] text-[#1e3327]"}`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo dark={overHero} />
        <nav
          className={`absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border p-1 backdrop-blur-md transition duration-300 md:flex ${overHero ? "border-white/15 bg-white/10" : "border-transparent bg-[#1e3327]/[.045]"}`}
        >
          {links.map((link) => (
            
            <Link href={link.view}
              key={link.view}
              
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                overHero
                  ? pathname === link.view
                    ? "bg-white/18 text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                  : pathname === link.view
                    ? "bg-[#f7f8f6] text-[#1e3327]"
                    : "text-[#667068] hover:text-[#1e3327]"
              }`}
            >
              {link.label}
            </Link >
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            
            aria-label="My account"
            className={`hidden h-10 w-10 place-items-center rounded-full border transition sm:grid ${overHero ? "border-white/25 text-white hover:bg-white/10" : "border-[#b9c0ba] text-[#1e3327] hover:bg-[#f7f8f6]"}`}
          >
            <User />
          </button>
          
          <button
            onClick={()=> setReservationOpen(true)}
            className={`hidden rounded-full px-5 py-2.5 text-sm font-semibold transition sm:block ${overHero ? "bg-white text-[#1e3327] hover:bg-[#efbd78]" : "bg-[#1e3327] text-white hover:bg-[#b85e35]"}`}
          >
            Reserve
          </button>
          <button
            className={`grid h-10 w-10 place-items-center rounded-full border md:hidden ${overHero ? "border-white/25 text-white" : "border-[#b9c0ba]"}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
          >
            {open ? <Minus className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          className={`grid gap-1 border-t px-5 py-4 md:hidden ${overHero ? "border-white/10 bg-[#102018]/95 text-white backdrop-blur-xl" : "border-[#b9c0ba] bg-[#f0f2f0]"}`}
        >
          {[
            ...links,
            { label: "My account", view: "/" as string },
            { label: "Admin demo", view: "/" as string },
          ].map((link) => (
            <Link href={link.view}
              key={link.label}
              className={`rounded-lg px-3 py-3 text-left font-medium ${overHero ? "hover:bg-white/10" : "hover:bg-[#f7f8f6]"}`}
              onClick={() => {
                
                setOpen(false);
              }}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => {
              setReservationOpen(true);
              setOpen(false);
            }}
            className={`mt-2 rounded-xl px-4 py-3 text-left text-sm font-semibold ${overHero ? "bg-white text-[#1e3327]" : "bg-[#1e3327] text-white"}`}
          >
            Reserve a table
          </button>
        </nav>
      )}
    </header>
  );
}