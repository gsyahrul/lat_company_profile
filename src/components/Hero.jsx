import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <div id="home" className="pt-20 pb-12 md:pt-32 md:pb-24 bg-gradient-to-br from-primary-50 via-white to-primary-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
                        Air Minum Murni untuk <span className="text-primary-600">Kesehatan Keluarga</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                        Diproses dengan teknologi Reverse Osmosis (RO) terkini, menjamin kesegaran dan kemurnian di setiap tetesnya. Higienis, praktis, dan terjangkau.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <a
                            href="#products"
                            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 md:text-lg transition-transform hover:scale-105"
                        >
                            Lihat Produk
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </a>
                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center px-8 py-3 border border-primary-600 text-base font-medium rounded-md text-primary-600 bg-white hover:bg-primary-50 md:text-lg transition-transform hover:scale-105"
                        >
                            Hubungi Kami
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
