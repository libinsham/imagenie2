"use client";

import { Sun, Moon, Search, ChevronUp } from "lucide-react";
import { useTheme } from "@/components/shared/ThemeProvider";
import { useLenis } from "@/components/shared/SmoothScroll";

export default function SideRails() {
  const { dark, toggle } = useTheme();
  const { scrollToTop } = useLenis();

  return (
    <>
      {/* Left rail — fixed to viewport, persists across the whole page */}
      <div className="hidden lg:flex flex-col items-center gap-5 fixed left-6 top-1/2 -translate-y-1/2 z-40">
        <span className="font-headline text-[11px] font-bold tracking-widest text-stone">LIGHT</span>
        <button
          onClick={toggle}
          className="w-9 h-16 rounded-full border border-line bg-surface flex flex-col items-center justify-between py-2"
          aria-label="Toggle theme"
        >
          <Sun size={13} className={dark ? "text-stone" : "text-orange"} />
          <Moon size={13} className={dark ? "text-orange" : "text-stone"} />
        </button>
        <span className="font-headline text-[11px] font-bold tracking-widest text-stone">DARK</span>

        <span className="w-px h-14 bg-line my-1" />


      
      </div>

    {/* Right rail */}
  
    </>
  );
}
