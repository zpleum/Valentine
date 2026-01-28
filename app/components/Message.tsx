'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Message() {
    return (
        <section className="max-w-3xl mx-auto text-center space-y-6 md:space-y-8 relative z-10 px-4 md:px-6 pb-16 md:pb-20">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative bg-white rounded-2xl md:rounded-3xl p-8 md:p-12 shadow-2xl border-2 md:border-4 border-pink-200"
                style={{
                    boxShadow: '0 20px 60px rgba(255, 107, 157, 0.3)',
                }}
            >
                {/* Decorative Rose */}
                <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute -top-10 md:-top-12 left-1/2 transform -translate-x-1/2"
                >
                    <Image
                        src="/rose.png"
                        alt="Rose"
                        width={60}
                        height={60}
                        className="object-contain"
                    />
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="text-lg md:text-2xl font-medium leading-relaxed text-gray-700"
                >
                    <span className="block text-2xl md:text-3xl font-bold bg-gradient-to-r from-pink-500 to-pink-400 bg-clip-text text-transparent mb-4">
                        To XXXXXXXX XXXXXXX,
                    </span>
                    I made this website for one simple reason.
                    <br />
                    <span className="bg-gradient-to-r from-pink-500 to-pink-400 bg-clip-text text-transparent font-bold">
                        Because loving you is something I never want to hide.
                    </span>
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-8 pt-8 border-t-2 border-pink-200"
                >
                    <p className="text-lg md:text-xl font-semibold text-pink-500">Happy Valentine's Day ❤️</p>
                </motion.div>

                {/* Corner Decorations */}
                <div className="absolute top-3 md:top-4 right-3 md:right-4 text-2xl md:text-3xl opacity-30">💕</div>
                <div className="absolute bottom-3 md:bottom-4 left-3 md:left-4 text-2xl md:text-3xl opacity-30">💖</div>
            </motion.div>
        </section>
    );
}
