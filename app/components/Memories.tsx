'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const memories = [
    { text: 'That random late night call', image: '/demo.png' },
    { text: 'Laughing at stupid things', image: '/demo.png' },
    { text: 'Just sitting together doing nothing', image: '/demo.png' }
];

export default function Memories() {
    return (
        <section className="max-w-5xl mx-auto text-center space-y-8 md:space-y-12 relative z-10 px-4 md:px-6">
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-pink-500 to-pink-400 bg-clip-text text-transparent"
            >
                Memories 📸
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {memories.map((m, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 50, rotate: -5 }}
                        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2, duration: 0.6 }}
                        whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 3 : -3 }}
                        className="bg-white rounded-lg p-4 md:p-6 pb-10 md:pb-12 shadow-xl transform hover:shadow-2xl transition-all duration-300"
                        style={{
                            boxShadow: '0 10px 30px rgba(255, 107, 157, 0.2)',
                        }}
                    >
                        {/* Polaroid Style with Image */}
                        <div className="bg-gradient-to-br from-pink-100 to-pink-50 rounded-lg aspect-square overflow-hidden mb-4 relative">
                            <Image
                                src={m.image}
                                alt={m.text}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <p className="text-base md:text-lg font-medium text-gray-700 text-center">{m.text}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
