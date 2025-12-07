import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
    {
        name: 'Budi Santoso',
        role: 'Pelanggan Rumahan',
        content: 'Airnya segar dan tidak berbau. Pengirimannya juga sangat cepat, pesan pagi siang sudah sampai. Sangat recommended!',
        rating: 5,
    },
    {
        name: 'Siti Aminah',
        role: 'Pemilik Warung Makan',
        content: 'Sudah berlangganan 2 tahun untuk usaha warung saya. Kualitas selalu terjaga dan harganya sangat bersahabat.',
        rating: 5,
    },
    {
        name: 'Ahmad Rizki',
        role: 'Anak Kos',
        content: 'Praktis banget buat anak kos. Adminnya ramah dan responsif kalau di chat WA. Sukses terus FreshWater!',
        rating: 4,
    },
];

const Testimonials = () => {
    return (
        <div className="py-16 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Apa Kata Mereka?
                    </h2>
                </div>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-primary-50 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                            <div className="flex items-center mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                                    />
                                ))}
                            </div>
                            <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                            <div className="flex items-center">
                                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary-200 flex items-center justify-center text-primary-700 font-bold text-xl">
                                    {testimonial.name.charAt(0)}
                                </div>
                                <div className="ml-4">
                                    <div className="text-base font-medium text-gray-900">{testimonial.name}</div>
                                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Testimonials;
