const kasImage1 = "./images/kas-1.jpg";
const kasImage2 = "./images/kas-2.jpg";
const kasImage3 = "./images/kas-3.jpg";
const kasImage4 = "./images/kas-4.jpg";
const kasImage5 = "./images/kas-5.jpg";
const coastalImage1 = "./images/coastal-1.jpg";
const urbanImage2 = "./images/urban-2.jpg";
const urbanImage3 = "./images/urban-3.jpg";
const studioBairesImage = "./images/studio-baires.jpg";
const quietWeightImage1 = "./images/quiet-weight-1.jpg";
const quietWeightCorridor = "./images/quiet-weight-corridor.jpg";
const quietWeightBedroom = "./images/quiet-weight-bedroom.jpg";
const quietWeightLaundry = "./images/quiet-weight-laundry.jpg";
const officeImage4 = "./images/office-4.jpg";
const officeImage5 = "./images/office-5.jpg";
const officeImage6 = "./images/office-6.jpg";
const officeImage7 = "./images/office-7.jpg";
const laoLeeImage1 = "./images/lao-lee-1.jpg";
import { CoverPage } from './components/CoverPage';
import { AboutSection } from './components/AboutSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ProjectCard } from './components/ProjectCard';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const featuredProject = {
    title: "Reverie Residence",
    description: "A historic city center apartment where the spirit of a past era meets the warmth of contemporary living — thoughtfully preserved architecture layered with simple modern choices creates a space that feels lived‑in, personal, and quietly timeless for a family that values both roots and comfort.",
    images: [
      coastalImage1,
      urbanImage2,
      urbanImage3,
    ],
    driveUrl: "https://heyzine.com/flip-book/f8c1a959e4.html",
    year: "2025 — 2026",
  };

  const projects = [
    {
      title: "Studio Baires",
      location: "Manhattan, New York",
      year: "2024",
      category: "Residential",
      images: [
        studioBairesImage,
      ],
      layout: "asymmetric" as const,
      technicalProjectUrl: "https://heyzine.com/flip-book/65c38f6e7d.html",
      description: "A compact studio built around one idea — when you strip away everything unnecessary, a small space gives you more room to breathe. Neutral tones and clear geometry were chosen so the layout does the work quietly, creating a sanctuary to recharge from the noise of the city.",
    },
    {
      title: "The KAS Boutique",
      location: "Design District",
      year: "2025",
      category: "Retail",
      images: [
        kasImage1,
        kasImage2,
        kasImage3,
        kasImage4,
        kasImage5,
      ],
      layout: "magazine" as const,
      instagramUrl: "https://www.instagram.com/reel/DRwXB4ijX30/?igsh=OTl0ejVzaGZ0amYx",
      websiteUrl: "https://thekas.ru/store/",
      technicalProjectUrl: "https://heyzine.com/flip-book/b8a297da07.html",
      description: "Warm materials, soft lighting and a gentle colour palette turn shopping into something like a short experience — a place to pause, slow down and feel like you are on a quiet break. Every detail follows the brand's idea of relaxed femininity, the feeling of sun on your skin, and a light, easy summer vibe, like a soft retro film that never rushes.",
    },
    {
      title: "Quiet Weight",
      location: "San Francisco, California",
      year: "2025",
      category: "Residential",
      images: [
        quietWeightImage1,
        quietWeightLaundry,
        quietWeightCorridor,
        quietWeightBedroom,
      ],
      layout: "staggered" as const,
      technicalProjectUrl: "https://heyzine.com/flip-book/98668b36f1.html",
      description: "Classic without nostalgia. Every line, proportion and texture was chosen with care — nothing extra, nothing loud. This is a space that does not follow trends because it does not need to. It feels grounded, unhurried, and ready to adapt to whatever life brings.",
    },
    {
      title: "Lao Lee",
      location: "Los Angeles, California",
      year: "2024 — 2025",
      category: "Commercial",
      images: [
        laoLeeImage1,
      ],
      layout: "magazine" as const,
      technicalProjectUrl: "https://heyzine.com/flip-book/bed482c3af.html",
      description: "An Asian‑Vietnamese fusion café where four classical elements — fire, water, earth and air — shape the design. Bold neon details meet natural textures, creating a dialogue between something ancient and something modern. The space is meant to awaken the senses while staying close to tradition.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Cover Page */}
      <CoverPage />

      {/* About Section */}
      <AboutSection />

      {/* Featured Project Showcase */}
      <ProjectShowcase
        title={featuredProject.title}
        description={featuredProject.description}
        images={featuredProject.images}
        driveUrl={featuredProject.driveUrl}
        year={featuredProject.year}
      />

      {/* Additional Projects */}
      {projects.map((project, index) => (
        <ProjectCard
          key={index}
          title={project.title}
          location={project.location}
          year={project.year}
          category={project.category}
          images={project.images}
          layout={project.layout}
          instagramUrl={project.instagramUrl}
          websiteUrl={project.websiteUrl}
          technicalProjectUrl={project.technicalProjectUrl}
          description={project.description}
        />
      ))}

      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}
