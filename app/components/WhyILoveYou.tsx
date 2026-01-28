'use client';

import { motion } from 'framer-motion';

const reasons = [
    { text: 'You make ordinary days feel special', icon: '✨' },
    { text: 'You listen, even when I talk too much', icon: '👂' },
    { text: 'You are kind without trying', icon: '🌟' },
    { text: 'You feel like home', icon: '🏡' }
];

export default function WhyILoveYou() {
    return (
        <section className="max-w-5xl mx-auto text-center space-y-8 md:space-y-12 relative z-10 px-4 md:px-6">
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-pink-500 to-pink-400 bg-clip-text text-transparent"
            >
                Why I Love You 💖
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {reasons.map((r, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        className="group relative bg-white rounded-2xl p-6 md:p-8 text-left shadow-lg border-2 border-pink-200 hover:border-pink-400 transition-all duration-300 cursor-pointer overflow-hidden"
                    >
                        {/* Gradient Glow on Hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        <div className="relative z-10">
                            <div className="text-3xl md:text-4xl mb-3 md:mb-4">{r.icon}</div>
                            <p className="text-base md:text-lg font-medium text-gray-700 leading-relaxed">{r.text}</p>
                        </div>

                        {/* Decorative Heart */}
                        <div className="absolute -bottom-2 -right-2 text-6xl opacity-10 group-hover:opacity-20 transition-opacity">
                            ❤️
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
