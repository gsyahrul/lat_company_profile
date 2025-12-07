import React from 'react';
import { Check } from 'lucide-react';

const products = [
    {
        name: 'Isi Ulang Galon',
        price: 'Rp 6.000',
        description: 'Air minum RO segar untuk kebutuhan harian.',
        features: [
            'Penyaringan 7 Tahap',
            'Tutup Galon Baru',
            'Tisu Pembersih',
            'Segel Higienis',
        ],
        highlight: false,
    },
    {
        name: 'Paket Member (10 Kupon)',
        price: 'Rp 50.000',
        description: 'Lebih hemat untuk pelanggan setia.',
        features: [
            'Hemat Rp 10.000',
            'Berlaku Selamanya',
            'Prioritas Pengantaran',
            'Bonus 1x Cuci Galon',
        ],
        highlight: true,
    },
    {
        name: 'Galon Baru + Isi',
        price: 'Rp 55.000',
        description: 'Galon PC berkualitas food grade.',
        features: [
            'Galon PC Food Grade',
            'Termasuk Isi Air',
            'Tahan Lama',
            'Bebas BPA',
        ],
        highlight: false,
    },
];

const Pricing = () => {
    return (
        <div id="products" className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Produk & Harga
                    </h2>
                    <p className="mt-4 text-xl text-gray-500">
                        Pilihan paket hemat untuk kebutuhan air minum Anda.
                    </p>
                </div>
                <div className="mt-12 space-y-4 sm:mt-16 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-6 lg:max-w-4xl lg:mx-auto xl:max-w-none xl:mx-0 xl:grid-cols-3">
                    {products.map((product) => (
                        <div key={product.name} className={`rounded-lg shadow-lg divide-y divide-gray-200 bg-white flex flex-col ${product.highlight ? 'border-2 border-primary-500 relative transform scale-105 z-10' : ''}`}>
                            {product.highlight && (
                                <div className="absolute top-0 right-0 -mr-1 -mt-1 w-20 h-20 overflow-hidden">
                                    <div className="absolute top-0 right-0 bg-primary-500 text-white text-xs font-bold px-2 py-1 transform rotate-45 translate-x-4 translate-y-2 w-24 text-center">
                                        POPULER
                                    </div>
                                </div>
                            )}
                            <div className="p-6 flex-1">
                                <h3 className="text-lg leading-6 font-medium text-gray-900">{product.name}</h3>
                                <p className="mt-4 text-sm text-gray-500">{product.description}</p>
                                <p className="mt-8">
                                    <span className="text-4xl font-extrabold text-gray-900">{product.price}</span>
                                    {product.name.includes('Kupon') ? '' : <span className="text-base font-medium text-gray-500">/galon</span>}
                                </p>
                                <a
                                    href="#contact"
                                    className={`mt-8 block w-full py-3 px-6 border border-transparent rounded-md text-center font-medium ${product.highlight ? 'bg-primary-600 text-white hover:bg-primary-700' : 'bg-primary-50 text-primary-700 hover:bg-primary-100'} transition-colors duration-200`}
                                >
                                    Pesan Sekarang
                                </a>
                            </div>
                            <div className="pt-6 pb-8 px-6">
                                <h4 className="text-sm font-medium text-gray-900 tracking-wide uppercase">Fitur</h4>
                                <ul className="mt-4 space-y-4">
                                    {product.features.map((feature) => (
                                        <li key={feature} className="flex items-start">
                                            <div className="flex-shrink-0">
                                                <Check className="h-6 w-6 text-green-500" aria-hidden="true" />
                                            </div>
                                            <p className="ml-3 text-base text-gray-500">{feature}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Pricing;
