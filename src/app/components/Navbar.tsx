'use client';

import { Search, X, Menu, Hexagon, Zap } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
    { label: "Home",    href: "/" },
    { label: "Contact", href: "/contact" },
];

const Navbar = () => {
    const pathname    = usePathname();
    const [menuOpen,   setMenuOpen]   = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    return (
        <>
            <nav className="
                fixed top-0 left-0 right-0 z-50
                border-b border-white/8
                bg-slate-950/70 backdrop-blur-xl
            ">
                {/* Subtle top accent line */}
                <div className="h-px w-full bg-linear-to-r from-transparent via-purple-500/60 to-transparent" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="flex items-center justify-between h-16">

                        {/* ── Logo ── */}
                        <Link href="/" className="flex items-center gap-2.5 group">
                            <div className="relative w-8 h-8">
                                <div className="absolute inset-0 rounded-lg bg-linear-to-br from-purple-500 to-pink-500 opacity-80 group-hover:opacity-100 transition-opacity duration-300 blur-[2px]" />
                                <div className="relative w-8 h-8 rounded-lg bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                                    <Zap size={16} className="text-white fill-white" />
                                </div>
                            </div>
                            <span className="text-lg font-bold tracking-tight">
                                <span className="bg-linear-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
                                    Tool
                                </span>
                                <span className="text-white">Hive</span>
                            </span>
                        </Link>

                        {/* ── Desktop Nav ── */}
                        <div className="hidden md:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`
                                        relative px-4 py-2 rounded-lg text-sm font-medium
                                        transition-all duration-200
                                        ${pathname === link.href
                                            ? "text-white"
                                            : "text-secondary-400 hover:text-white hover:bg-white/5"
                                        }
                                    `}
                                >
                                    {pathname === link.href && (
                                        <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30" />
                                    )}
                                    <span className="relative">{link.label}</span>
                                </Link>
                            ))}
                        </div>

                        {/* ── Right: Search + Mobile toggle ── */}
                        <div className="flex items-center gap-2">

                            {/* Expandable search — desktop */}
                            <div className="hidden md:flex items-center">
                                <div className={`
                                    flex items-center gap-2 rounded-xl border transition-all duration-300 overflow-hidden
                                    ${searchOpen
                                        ? "w-52 border-purple-500/40 bg-purple-500/10 px-3 py-2"
                                        : "w-9 h-9 border-white/10 bg-white/5 justify-center cursor-pointer hover:bg-white/10"
                                    }
                                `}
                                    onClick={() => !searchOpen && setSearchOpen(true)}
                                >
                                    <Search size={16} className="text-secondary-400 shrink-0" />
                                    {searchOpen && (
                                        <>
                                            <input
                                                autoFocus
                                                placeholder="Search tools..."
                                                className="
                                                    bg-transparent text-sm text-white flex-1
                                                    outline-none placeholder:text-secondary-600
                                                    w-full
                                                "
                                            />
                                            <button onClick={(e) => { e.stopPropagation(); setSearchOpen(false) }}>
                                                <X size={14} className="text-secondary-400 hover:text-white transition-colors" />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Mobile search icon */}
                            <button
                                className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
                                onClick={() => setSearchOpen(!searchOpen)}
                            >
                                <Search size={16} className="text-secondary-400" />
                            </button>

                            {/* Mobile hamburger */}
                            <button
                                className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
                                onClick={() => setMenuOpen(!menuOpen)}
                                aria-label="Toggle menu"
                            >
                                {menuOpen
                                    ? <X size={16} className="text-white" />
                                    : <Menu size={16} className="text-secondary-400" />
                                }
                            </button>
                        </div>

                    </div>
                </div>

                {/* ── Mobile search bar ── */}
                {searchOpen && (
                    <div className="md:hidden px-4 pb-3">
                        <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-purple-500/30 bg-purple-500/10">
                            <Search size={15} className="text-secondary-400 shrink-0" />
                            <input
                                autoFocus
                                placeholder="Search tools..."
                                className="bg-transparent text-sm text-white flex-1 outline-none placeholder:text-secondary-600"
                            />
                        </div>
                    </div>
                )}

                {/* ── Mobile menu ── */}
                {menuOpen && (
                    <div className="md:hidden border-t border-white/8 bg-slate-950/95 backdrop-blur-xl">
                        <div className="px-4 py-4 flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    className={`
                                        flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                                        transition-all duration-200
                                        ${pathname === link.href
                                            ? "bg-linear-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-white"
                                            : "text-secondary-400 hover:text-white hover:bg-white/5"
                                        }
                                    `}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </nav>

            <div className="h-16" />
        </>
    );
};

export default Navbar;