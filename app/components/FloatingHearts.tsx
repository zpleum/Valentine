'use client';

import { useEffect, useState } from 'react';

export default function FloatingHearts() {
    const [hearts, setHearts] = useState<Array<{ id: number; left: string; delay: number; duration: number }>>([]);

    useEffect(() => {
        const heartArray = Array.from({ length: 15 }, (_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            delay: Math.random() * 5,
            duration: 10 + Math.random() * 10,
        }));
        setHearts(heartArray);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    className="absolute text-pink-300 opacity-30"
                    style={{
                        left: heart.left,
                        animation: `floatHeart ${heart.duration}s linear infinite`,
                        animationDelay: `${heart.delay}s`,
                        fontSize: `${20 + Math.random() * 20}px`,
                    }}
                >
                    ❤
                </div>
            ))}
        </div>
    );
}
