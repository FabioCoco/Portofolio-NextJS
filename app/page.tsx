import IntroSection from './components/IntroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectSection'; 

export default function Home() {
  return (
    <main>
      <IntroSection />
      <AboutSection />
      <ProjectsSection />
    </main>
  );
}