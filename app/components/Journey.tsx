'use client';

import { motion } from 'framer-motion';

const events = [
    { date: 'Day 1', text: 'The first time we talked', icon: '💫' },
    { date: 'First Date', text: 'I knew something felt different', icon: '🌸' },
    { date: 'Today', text: 'Still choosing you', icon: '💝' }
];

export default function Journey() {
    return (
        <section className="max-w-6xl mx-auto text-center space-y-12 md:space-y-16 relative z-10 px-4 md:px-6">
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-pink-500 to-pink-400 bg-clip-text text-transparent"
            >
                Our Journey 💕
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative">
                {events.map((e, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.15 }}
                        className="relative group"
                    >
                        {/* Card */}
                        <motion.div
                            whileHover={{ y: -10, scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                            className="relative bg-gradient-to-br from-white to-pink-50 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-lg border border-pink-100 overflow-hidden h-full"
                        >
                            {/* Gradient overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-pink-100/50 to-pink-200/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            {/* Content */}
                            <div className="relative z-10 flex flex-col items-center space-y-3 md:space-y-4">
                                {/* Icon with background */}
                                <motion.div
                                    whileHover={{ rotate: 360, scale: 1.2 }}
                                    transition={{ duration: 0.6 }}
                                    className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-pink-200 to-pink-300 flex items-center justify-center text-3xl md:text-4xl shadow-md"
                                >
                                    {e.icon}
                                </motion.div>

                                {/* Date badge */}
                                <div className="px-3 md:px-4 py-1 bg-gradient-to-r from-pink-400 to-pink-500 rounded-full">
                                    <p className="text-xs md:text-sm font-bold text-white uppercase tracking-wider">{e.date}</p>
                                </div>

                                {/* Text */}
                                <p className="text-lg md:text-xl font-medium text-gray-700 leading-relaxed">{e.text}</p>
                            </div>

                            {/* Decorative corner heart */}
                            <div className="absolute -bottom-2 -right-2 text-5xl md:text-6xl opacity-5 group-hover:opacity-10 transition-opacity">
                                ❤️
                            </div>
                        </motion.div>

                        {/* Connecting line (only between cards on desktop) */}
                        {i < events.length - 1 && (
                            <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-pink-300 to-pink-400 transform -translate-y-1/2 z-0" />
                        )}
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
