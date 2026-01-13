
import React, { useState } from 'react';
import { MenuIcon, CloseIcon } from './icons/MenuIcons';
import { Page } from '../App';

const navLinks: { name: Page }[] = [
    { name: 'Inicio' },
    { name: 'Dashboard' },
    { name: 'Analytics' },
    { name: 'Customers' },
    { name: 'Settings' },
];

interface NavbarProps {
    currentPage: Page;
    setCurrentPage: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleNavClick = (page: Page) => {
        setCurrentPage(page);
        setIsMenuOpen(false);
    };

    return (
        <nav className="bg-gray-900/60 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo/Title */}
                    <div className="flex-shrink-0 cursor-pointer" onClick={() => handleNavClick('Inicio')}>
                        <h1 className="text-xl sm:text-2xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-teal-500">
                            CRM Dashboard Pro
                        </h1>
                    </div>

                    {/* Desktop Nav Links */}
                    <div className="hidden md:flex md:items-center md:space-x-2">
                        {navLinks.map(link => (
                            <button
                                key={link.name}
                                onClick={() => handleNavClick(link.name)}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    currentPage === link.name
                                        ? 'bg-gray-700 text-white'
                                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                                }`}
                            >
                                {link.name}
                            </button>
                        ))}
                    </div>

                    {/* Right side: Profile & Mobile Menu Button */}
                    <div className="flex items-center">
                        <div className="flex items-center ml-4 md:ml-6">
                            <span className="text-sm text-gray-400 hidden sm:block mr-4">Welcome, Luis Angel!</span>
                            <img src="https://picsum.photos/40/40" alt="User Avatar" className="w-10 h-10 rounded-full border-2 border-gray-700 hover:border-cyan-400 transition-colors" />
                        </div>
                        <div className="ml-2 -mr-2 flex md:hidden">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                type="button"
                                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                                aria-controls="mobile-menu"
                                aria-expanded={isMenuOpen}
                            >
                                <span className="sr-only">Open main menu</span>
                                {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden border-t border-gray-800`} id="mobile-menu">
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    {navLinks.map(link => (
                        <button
                            key={link.name}
                            onClick={() => handleNavClick(link.name)}
                            className={`w-full text-left block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                                currentPage === link.name
                                    ? 'bg-gray-700 text-white'
                                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                            }`}
                        >
                            {link.name}
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
