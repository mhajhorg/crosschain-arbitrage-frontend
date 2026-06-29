"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { label: "Dashboard", href: "/" },
  { label: "Trades", href: "/trades" },
  { label: "Settings", href: "/settings" },
] as const;

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 glass border-b border-purple-500/20">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-btn">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold gradient-text">
            CrossChainArbitrage
          </span>
        </Link>

        <nav className="hidden gap-1 rounded-xl glass p-1 md:flex">
          {TABS.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "rounded-lg px-4 py-1.5 text-sm font-medium transition-colors",
                pathname === tab.href
                  ? "gradient-btn text-white"
                  : "text-gray-400 hover:text-white"
              )}
            >
              {tab.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 sm:flex">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-pulse-slow rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            <span className="text-sm text-gray-400">Live</span>
          </div>
          <Link
            href="/settings"
            className="rounded-lg glass p-2 text-gray-400 hover:text-white"
          >
            <Settings className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
