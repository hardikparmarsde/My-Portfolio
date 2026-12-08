import { Hero } from '@/components/sections/Hero';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { Writing } from '@/components/sections/Writing';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <div className="space-y-24 pb-20">
      <Hero />
      <SelectedWork />
      <Writing />
      <About />
      <Experience />
      <Contact />
    </div>
  );
}
