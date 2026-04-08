import kasImage1 from "figma:asset/18819bf9ef3347d3c85fd1f670ea5f675a17d613.png";
import kasImage2 from "figma:asset/f541ec114a4492186e784f6931a4e0f356586583.png";
import kasImage3 from "figma:asset/668366454de6f3ca72e315430a563d4b3eef08f0.png";
import kasImage4 from "figma:asset/d1bddc69144c4224e031c27c38dc4c4c6291864e.png";
import kasImage5 from "figma:asset/6437c3f552cdcdf377570f3cb7e1aff4c884c1cc.png";
import coastalImage1 from "figma:asset/118f5f1ea8c872f21d1d0e85e15dcf7a999e901e.png";
import urbanImage2 from "figma:asset/aaebadc1df3189e2062efa64f1faa896e5b71035.png";
import urbanImage3 from "figma:asset/4c1cc8757e851d7e8ea98912ff6bafd5321c54c6.png";
import studioBairesImage from "figma:asset/5aea7ff7046b7f8ee95c0420741677ed036b10bb.png";
import quietWeightImage1 from "figma:asset/fcf858616c99b63e468375ae16015a649ab0bb13.png";
import quietWeightCorridor from "../imports/23.jpg";
import quietWeightBedroom from "../imports/1.1.jpg";
import quietWeightLaundry from "../imports/19.jpg";
import officeImage4 from "figma:asset/b648c3a4566ed2a1e5ac9ca104175b389531d3ce.png";
import officeImage5 from "figma:asset/ecae02e35ae64db99b7948133040f4de1f8d593f.png";
import officeImage6 from "figma:asset/de99f7adc6684c5042561849409bac47d3626f54.png";
import officeImage7 from "figma:asset/fd6e10eb71389b6b64d07e049008e4be16ee1400.png";
import laoLeeImage1 from "figma:asset/88a78148dce67af61aab90ed212eb085af5a4280.png";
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
        quietWeightBedroom,
        quietWeightCorridor,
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
