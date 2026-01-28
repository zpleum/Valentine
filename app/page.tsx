import FloatingHearts from './components/FloatingHearts';
import HeroImage from './components/HeroImage';
import Journey from './components/Journey';
import WhyILoveYou from './components/WhyILoveYou';
import Memories from './components/Memories';
import Message from './components/Message';

export default function Home() {
    return (
        <>
            <FloatingHearts />
            <main className="space-y-20 md:space-y-32 lg:space-y-40 py-16 md:py-24 lg:py-32 relative">
                <HeroImage />
                <Journey />
                <WhyILoveYou />
                <Memories />
                <Message />
            </main>
        </>
    );
}
