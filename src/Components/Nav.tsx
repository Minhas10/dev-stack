
import { useState } from 'react';
import Logo from '../assets/logo-text.png'
import '../App.css'
const Nav = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const navLinks = [
        { label: 'Home', href: '#home' },
        { label: 'Technologies', href: '#technologies' },
        { label: 'Projects', href: '#projects' },
        { label: 'About', href: '#about' },
        { label: 'Contact', href: '#contact' },
    ];
    return (
        <nav className="sticky top-0 z-50  bg-white pt-5 pb-3">
            <div className="container mx-auto grid grid-cols-[auto_1fr_auto] items-center md:flex md:justify-between">
                {/* Mobile: hamburger (left) */}
                <button
                    className="btn btn-ghost md:hidden justify-self-start"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-label="Toggle menu"
                >
                    ☰
                </button>
                {/* Brand: center on mobile, left on desktop */}
                <img src={Logo} alt='Logo' className="justify-self-center md:justify-self-start" />
                {/* Desktop links */}
                <div className="hidden md:block">
                    <ul className="flex  items-center gap-8 p-3">
                        {navLinks.map((link) => (
                            <li key={link.label} className={link.label === 'Home' ? 'home' : undefined}>
                                <a href={link.href}>{link.label}</a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="flex gap-3 justify-self-end">
                    <button className="btn btn-ghost">Sign in</button>
                    <button className="btn brand-gradient text-white border-0 rounded-2xl">Sign up</button>
                </div>
            </div>
            {/* Mobile dropdown menu */}
            {menuOpen && (
                <ul className="container mx-auto flex flex-col gap-3 p-4 md:hidden">
                    {navLinks.map((link) => (
                        <li key={link.label}>
                            <a href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
                        </li>
                    ))}
                </ul>
            )}
        </nav>
    );
};

export default Nav;
