import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-primary-400">Hubungi Kami</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <MapPin className="h-6 w-6 text-primary-400 mr-3 mt-1" />
                                <span>
                                    Jl. Merdeka No. 123, Kel. Sukamaju,<br />
                                    Kec. Air Bersih, Kota Sejahtera 12345
                                </span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="h-6 w-6 text-primary-400 mr-3" />
                                <span>+62 812-3456-7890</span>
                            </li>
                            <li className="flex items-center">
                                <Mail className="h-6 w-6 text-primary-400 mr-3" />
                                <span>info@freshwater.com</span>
                            </li>
                        </ul>
                        <div className="mt-6 flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Instagram className="h-6 w-6" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Facebook className="h-6 w-6" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-primary-400">Navigasi</h3>
                        <ul className="space-y-2">
                            <li><a href="#home" className="text-gray-300 hover:text-white transition-colors">Beranda</a></li>
                            <li><a href="#about" className="text-gray-300 hover:text-white transition-colors">Tentang Kami</a></li>
                            <li><a href="#products" className="text-gray-300 hover:text-white transition-colors">Produk & Harga</a></li>
                            <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors">Kontak</a></li>
                        </ul>
                    </div>

                    {/* Map Placeholder */}
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-primary-400">Lokasi</h3>
                        <div className="bg-gray-800 h-48 rounded-lg flex items-center justify-center border border-gray-700">
                            <div className="text-center">
                                <MapPin className="h-10 w-10 text-gray-600 mx-auto mb-2" />
                                <span className="text-gray-500">Peta Google Maps</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
                    &copy; {new Date().getFullYear()} FreshWater Depot Air Minum. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
