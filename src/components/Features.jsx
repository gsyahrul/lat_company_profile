import React from 'react';
import { ShieldCheck, Truck, Droplet, Award } from 'lucide-react';

const features = [
    {
        name: 'Teknologi RO Modern',
        description: 'Menggunakan sistem penyaringan Reverse Osmosis 7 tahap untuk hasil air yang 99.9% murni.',
        icon: Droplet,
    },
    {
        name: 'Jaminan Higienis',
        description: 'Proses pencucian dan pengisian galon dilakukan secara otomatis dan tertutup untuk menjaga kebersihan.',
        icon: ShieldCheck,
    },
    {
        name: 'Layanan Antar Cepat',
        description: 'Pesan sekarang, kami antar langsung ke depan pintu rumah Anda dalam waktu singkat.',
        icon: Truck,
    },
    {
        name: 'Kualitas Teruji',
        description: 'Rutin melakukan uji laboratorium Dinas Kesehatan untuk memastikan standar kualitas air minum.',
        icon: Award,
    },
];

const Features = () => {
    return (
        <div id="about" className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-base text-primary-600 font-semibold tracking-wide uppercase">Kenapa Memilih Kami?</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        Kualitas Terbaik untuk Anda
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        Kami berkomitmen memberikan air minum yang sehat, aman, dan segar untuk kebutuhan harian Anda.
                    </p>
                </div>

                <div className="mt-12">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((feature) => (
                            <div key={feature.name} className="pt-6">
                                <div className="flow-root bg-primary-50 rounded-lg px-6 pb-8 h-full hover:shadow-lg transition-shadow duration-300">
                                    <div className="-mt-6">
                                        <div>
                                            <span className="inline-flex items-center justify-center p-3 bg-primary-600 rounded-md shadow-lg">
                                                <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                                            </span>
                                        </div>
                                        <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">{feature.name}</h3>
                                        <p className="mt-5 text-base text-gray-500">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Features;
