import LandingPage from '@/components/Home/landingPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Expert AI Consultation",
  description: "Explore the future of autonomous documentation and skill engineering.",
};

export default function Home() {
  return (
    <main>
      <LandingPage />
    </main>
  );
}
