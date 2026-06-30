import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { FloatingNavbar } from './components/FloatingNavbar';
import { WaitlistModal } from './components/WaitlistModal';
import { LiveCounter } from './components/LiveCounter';
import { Hero } from './components/Hero';
import { PingoStory } from './components/PingoStory';
import { AppSection } from './components/AppSection';
import { EidiSection } from './components/EidiSection';
import { PenguinSection } from './components/PenguinSection';
import { Footer } from './components/Footer';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FBF9F4] text-black font-sans flex flex-col selection:bg-[#00FFCC]">
      <Navbar onJoinClick={() => setIsModalOpen(true)} />
      <FloatingNavbar onJoinClick={() => setIsModalOpen(true)} />
      <Hero onJoinClick={() => setIsModalOpen(true)} />
      <PingoStory />
      <LiveCounter />
      <WaitlistModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <AppSection />
      <EidiSection />
      <PenguinSection onJoinClick={() => setIsModalOpen(true)} />
      <Footer onOpenModal={() => setIsModalOpen(true)} />
    </div>
  );
}
