'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function HeroImage() {
    return (
        <section className="flex flex-col items-center relative z-10 px-4 space-y-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="relative group w-full max-w-md md:max-w-lg"
            >
                {/* Pink Glow Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-pink-400 via-pink-300 to-pink-400 blur-3xl opacity-40 group-hover:opacity-70 transition-opacity duration-700" />

                {/* Decorative Hearts */}
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-6 -right-6 md:-top-8 md:-right-8 text-3xl md:text-5xl z-20"
                >
                    💕
                </motion.div>
                <motion.div
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                    className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 text-2xl md:text-4xl z-20"
                >
                    💖
                </motion.div>

                <motion.div
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="relative z-10 rounded-3xl overflow-hidden w-full aspect-square"
                >
                    <Image
                        src="/lover.png"
                        alt="Her"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 620px"
                        priority
                    />
                </motion.div>
            </motion.div>

            {/* Girlfriend's Name */}
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-pink-500 to-pink-400 bg-clip-text text-transparent text-center"
            >
                XXXXXXXX XXXXXXX
            </motion.h1>
        </section>
    );
}
