import React, { useState } from 'react';
import { Menu, X, Droplets } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { name: 'Beranda', href: '#home' },
        { name: 'Tentang Kami', href: '#about' },
        { name: 'Produk', href: '#products' },
        { name: 'Kontak', href: '#contact' },
    ];

    return (
        <nav className="bg-white shadow-md fixed w-full z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Droplets className="h-8 w-8 text-primary-600" />
                        <span className="ml-2 text-xl font-bold text-gray-800">FreshWater</span>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className="text-gray-600 hover:text-primary-600 transition-colors duration-200"
                            >
                                {item.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors duration-200"
                        >
                            Pesan Sekarang
                        </a>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-primary-600 focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className="block px-3 py-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-md"
                                onClick={() => setIsOpen(false)}
                            >
                                {item.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            className="block px-3 py-2 text-primary-600 font-medium hover:bg-primary-50 rounded-md"
                            onClick={() => setIsOpen(false)}
                        >
                            Pesan Sekarang
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
