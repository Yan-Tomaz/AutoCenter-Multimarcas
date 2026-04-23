import { FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { navLinks } from '../data/navLinks'

const socials = [
    { icon: FaInstagram, label: 'Instagram', href: '#' },
    { icon: FaFacebook, label: 'Facebook', href: '#' },
    { icon: FaYoutube, label: 'YouTube', href: '#' },
]

export default function Footer() {
    return (
        <footer className="bg-zinc-900 border-t border-white/10 py-12 px-10">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start justify-between gap-8 mb-8">

                {/* Logo e frase */}
                <div>
                    <Link to="/" className="text-orange-400 font-black text-xl tracking-widest uppercase">
                        AutoCenter
                    </Link>
                    <p className="text-white/40 text-sm mt-1 max-w-xs">
                        Qualidade e confiança em cada negócio.
                    </p>
                    <p className="text-white/30 text-xs mt-2">
                        Rua das Flores, 123 — São Paulo, SP
                    </p>
                </div>

                {/* Links */}
                <div className="flex flex-col gap-3 text-white/50 text-sm">
                    {navLinks.map((link) => (
                        <Link key={link.label} to={link.path} className="hover:text-white transition">
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Redes sociais */}
                <div className="flex flex-col gap-3">
                    {socials.map(({ icon: Icon, label, href }) => (
                        <a key={label} href={href} className="flex items-center gap-2 text-white/50 text-sm hover:text-orange-400 transition">
                            <Icon size="16" />
                            {label}
                        </a>
                    ))}
                </div>

            </div>

            {/* Copyright centralizado */}
            <p className="text-center text-white/20 text-xs border-t border-white/10 pt-6">
                © 2025 AutoCenter Multimarcas
            </p>

        </footer>
    )
}