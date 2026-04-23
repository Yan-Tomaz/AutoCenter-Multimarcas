import { useState } from 'react'
import { Link } from 'react-router-dom'
import { navLinks } from '../data/navLinks'

export default function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <nav className="absolute top-0 left-0 w-full z-20">
            <div className="flex items-center justify-between px-10 py-6">
                <Link to="/" className="text-orange-400 font-black text-xl tracking-widest uppercase">
                    AutoCenter
                </Link>

                {/* Desktop */}
                <div className="hidden md:flex gap-8 text-white/70 text-sm font-medium">
                    {navLinks.map((link) => (
                        <Link key={link.label} to={link.path} className="hover:text-white transition">
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Hamburguer */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden flex flex-col gap-1.5 z-30"
                >
                    <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
                    <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
                    <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
                </button>
            </div>

            {/* Menu mobile */}
            {open && (
                <div className="md:hidden bg-zinc-900/95 backdrop-blur-sm px-10 py-6 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.label}
                            to={link.path}
                            onClick={() => setOpen(false)}
                            className="text-white/70 text-sm font-medium hover:text-white transition"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    )
}