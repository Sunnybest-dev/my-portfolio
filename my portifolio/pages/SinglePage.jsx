import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ProjectsSection from './sections/ProjectsSection';
import TimelineSection from './sections/TimelineSection';
import TestimonialsSection from './sections/TestimonialsSection';
import GallerySection from './sections/GallerySection';
import ContactSection from './sections/ContactSection';

export default function SinglePage() {
  return (
    <main className="bg-[#050505] text-white overflow-x-hidden">
      <section id="home"><HeroSection /></section>
      <section id="about"><AboutSection /></section>
      <section id="projects"><ProjectsSection /></section>
      <section id="timeline"><TimelineSection /></section>
      <section id="testimonials"><TestimonialsSection /></section>
      <section id="gallery"><GallerySection /></section>
      <section id="contact"><ContactSection /></section>
    </main>
  );
}
